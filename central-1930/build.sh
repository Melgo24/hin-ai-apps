#!/bin/sh
set -eu
./node_modules/.bin/esbuild main.js --bundle --minify --outfile=dist/app.js --legal-comments=inline
cp node_modules/three/LICENSE dist/three-LICENSE.txt
