import forge from 'node-forge';
import { generateKeyPairSync, randomBytes, X509Certificate } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { atomicJson } from '../storage/store.js';

function keyPair() {
  return generateKeyPairSync('rsa', { modulusLength: 2048,
    publicKeyEncoding: { type: 'spki', format: 'pem' },
    privateKeyEncoding: { type: 'pkcs8', format: 'pem' } });
}
function certificate(publicKey: string, name: string, days: number) {
  const cert = forge.pki.createCertificate();
  cert.publicKey = forge.pki.publicKeyFromPem(publicKey);
  cert.serialNumber = '01' + randomBytes(15).toString('hex');
  cert.validity.notBefore = new Date(Date.now() - 300_000);
  cert.validity.notAfter = new Date(Date.now() + days * 86400_000);
  cert.setSubject([{ name: 'commonName', value: name }]);
  return cert;
}
export async function credentials(root: string, ips: string[]) {
  const file = path.join(root, 'certs', 'phone-ca.json');
  let ca: { cert: string; key: string };
  try { ca = JSON.parse(await readFile(file, 'utf8')); }
  catch (e) {
    if ((e as NodeJS.ErrnoException).code !== 'ENOENT') throw e;
    const keys = keyPair();
    const cert = certificate(keys.publicKey, 'Office Photo Booth ' + randomBytes(4).toString('hex'), 3650);
    cert.setIssuer(cert.subject.attributes);
    cert.setExtensions([{ name:'basicConstraints', cA:true, critical:true, pathLenConstraint:0 },
      { name:'keyUsage', keyCertSign:true, cRLSign:true, critical:true }, {name:'subjectKeyIdentifier'}]);
    cert.sign(forge.pki.privateKeyFromPem(keys.privateKey), forge.md.sha256.create());
    ca = { cert:forge.pki.certificateToPem(cert), key:keys.privateKey };
    await atomicJson(file, ca);
  }
  const issuer = forge.pki.certificateFromPem(ca.cert);
  const keys = keyPair();
  const leaf = certificate(keys.publicKey, 'Office Photo Booth Camera', 180);
  leaf.setIssuer(issuer.subject.attributes);
  leaf.setExtensions([{name:'basicConstraints',cA:false,critical:true},
    {name:'keyUsage',digitalSignature:true,keyEncipherment:true,critical:true},
    {name:'extKeyUsage',serverAuth:true},
    {name:'subjectAltName',altNames:ips.map(ip => ({type:7,ip}))}]);
  leaf.sign(forge.pki.privateKeyFromPem(ca.key), forge.md.sha256.create());
  const publicCA = new X509Certificate(ca.cert);
  return { key:keys.privateKey, cert:forge.pki.certificateToPem(leaf),
    caDer:publicCA.raw, fingerprint:publicCA.fingerprint256 };
}
