// 零依賴區域網絡伺服器：將個人電視儀表板推播到屋企 Wi-Fi（Chromecast 直接打開即可）
// 同時直接抓取香港電台 RTHK 即時新聞 RSS，免除 CORS 及第三方次數限制

const http = require("http");
const https = require("https");
const fs = require("fs");
const path = require("path");
const os = require("os");

const PORT = Number(process.env.PORT) || 8787;
const ROOT = __dirname;

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg"
};

const RSS_MAP = {
  local: "https://rthk.hk/rthk/news/rss/c_expressnews_clocal.xml",
  international: "https://rthk.hk/rthk/news/rss/c_expressnews_cinternational.xml",
  finance: "https://rthk.hk/rthk/news/rss/c_expressnews_cfinance.xml"
};

const newsCache = new Map();
const CACHE_TTL_MS = 3 * 60 * 1000;

function fetchUrl(url, hops = 0) {
  if (hops > 5) return Promise.reject(new Error("Too many redirects"));
  const client = url.startsWith("https:") ? https : http;
  return new Promise((resolve, reject) => {
    client
      .get(url, { headers: { "User-Agent": "HK-TV-Dashboard/1.0" }, timeout: 10000 }, (res) => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          const nextUrl = new URL(res.headers.location, url).toString();
          return fetchUrl(nextUrl, hops + 1).then(resolve, reject);
        }
        const chunks = [];
        res.on("data", (c) => chunks.push(c));
        res.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
      })
      .on("error", reject)
      .on("timeout", function () {
        this.destroy(new Error("Request timeout"));
      });
  });
}

function decodeXml(str) {
  return String(str || "")
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}

function parseRss(xml) {
  const items = [];
  const itemRe = /<item>([\s\S]*?)<\/item>/gi;
  let match;
  while ((match = itemRe.exec(xml)) !== null && items.length < 12) {
    const block = match[1];
    const getTag = (tag) => {
      const m = block.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, "i"));
      return m ? decodeXml(m[1]) : "";
    };
    const title = getTag("title");
    if (title) {
      items.push({
        title,
        description: getTag("description"),
        pubDate: getTag("pubDate"),
        link: getTag("link")
      });
    }
  }
  return items;
}

async function handleNewsApi(cat, res) {
  const url = RSS_MAP[cat] || RSS_MAP.local;
  const cached = newsCache.get(cat);
  if (cached && Date.now() - cached.ts < CACHE_TTL_MS) {
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8", "Access-Control-Allow-Origin": "*" });
    res.end(JSON.stringify({ cat, items: cached.items, cached: true }));
    return;
  }

  try {
    const xml = await fetchUrl(url);
    const items = parseRss(xml);
    newsCache.set(cat, { ts: Date.now(), items });
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8", "Access-Control-Allow-Origin": "*" });
    res.end(JSON.stringify({ cat, items, cached: false }));
  } catch (err) {
    res.writeHead(502, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify({ error: err.message, items: [] }));
  }
}

function getLanIps() {
  const ips = [];
  const nets = os.networkInterfaces();
  for (const name of Object.keys(nets)) {
    for (const net of nets[name]) {
      if (net.family === "IPv4" && !net.internal) {
        ips.push({ name, address: net.address });
      }
    }
  }
  return ips;
}

const server = http.createServer((req, res) => {
  const parsed = new URL(req.url, `http://${req.headers.host || "localhost"}`);

  if (parsed.pathname === "/api/news") {
    const cat = parsed.searchParams.get("cat") || "local";
    return handleNewsApi(cat, res);
  }

  let relPath = parsed.pathname === "/" ? "/index.html" : parsed.pathname;
  const safePath = path.normalize(relPath).replace(/^(\.\.[/\\])+/, "");
  const fullPath = path.join(ROOT, safePath);

  if (!fullPath.startsWith(ROOT)) {
    res.writeHead(403);
    return res.end("Forbidden");
  }

  fs.readFile(fullPath, (err, data) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      return res.end("Not Found");
    }
    const ext = path.extname(fullPath).toLowerCase();
    res.writeHead(200, {
      "Content-Type": MIME[ext] || "application/octet-stream",
      "Cache-Control": "no-cache"
    });
    res.end(data);
  });
});

server.listen(PORT, "0.0.0.0", () => {
  console.log("\n========================================================");
  console.log("  香港個人電視資訊台（Apple TV 深色玻璃風）已啟動！");
  console.log("========================================================");
  console.log(`  本機預覽： http://localhost:${PORT}`);
  const ips = getLanIps();
  if (ips.length) {
    console.log("\n  喺 Chromecast 瀏覽器（例如 TV Bro）輸入以下網址即可全螢幕觀看：");
    for (const item of ips) {
      console.log(`  ▶ http://${item.address}:${PORT}   (${item.name})`);
    }
  }
  console.log("\n  按 Ctrl + C 即可停止伺服器\n");
});
