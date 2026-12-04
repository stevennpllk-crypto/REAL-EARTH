import { chromium } from "playwright";
import fs from "node:fs/promises";

const publicKey = process.env.APPETIZE_PUBLIC_KEY || "j6bhqfsfv7bupa3e36x7vmkvcq";
const timeoutMs = Number(process.env.SESSION_TIMEOUT_MS || 150000);
const browser = await chromium.launch({ headless: true, args: ["--no-sandbox"] });
let session;
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  page.on("console", msg => console.log("[browser]", msg.type(), msg.text()));
  page.on("pageerror", err => console.log("[pageerror]", err.message));
  await page.setContent(`<!doctype html><html><head><meta charset="utf-8">
  <script>
  (function () {
    const n=window,i=document,o=i.getElementsByTagName("script")[0],t=i.createElement("script");
    t.src="https://js.appetize.io/embed.js";t.async=1;
    const s=new Promise(function(resolve,reject){t.onload=resolve;t.onerror=()=>reject(new Error("SDK load failed"));});
    n.appetize={getClient:(...args)=>s.then(()=>n.appetize.getClient(...args))};
    o.parentNode.insertBefore(t,o);
  })();
  </script></head><body>
  <iframe id="appetize" src="https://appetize.io/embed/${publicKey}?scale=auto"
    width="1000" height="850" frameborder="0" allow="camera;microphone;clipboard-read;clipboard-write"></iframe>
  </body></html>`);
  await page.waitForFunction(() => !!window.appetize?.getClient, null, { timeout: 30000 });
  const result = await page.evaluate(async ({ timeoutMs }) => {
    const client = await window.appetize.getClient("#appetize");
    const session = await client.startSession();
    window.__appetizeSession = session;
    await Promise.race([
      session.waitForEvent("firstFrameReceived", { timeout: timeoutMs }),
      new Promise((_, reject) => setTimeout(() => reject(new Error("Timed out waiting for first emulator frame")), timeoutMs))
    ]);
    await session.waitForTimeout(6000);
    const shot = await session.screenshot("base64");
    return { data: shot.data, mimeType: shot.mimeType || "image/png" };
  }, { timeoutMs });
  const base64 = result.data.includes(",") ? result.data.split(",").pop() : result.data;
  await fs.mkdir("capture", { recursive: true });
  const ext = result.mimeType.includes("jpeg") ? "jpg" : "png";
  await fs.writeFile(`capture/mahdia-life-appetize.${ext}`, Buffer.from(base64, "base64"));
  console.log("SCREENSHOT_SAVED=capture/mahdia-life-appetize." + ext);
  await page.evaluate(async () => { await window.__appetizeSession?.end(); });
} catch (error) {
  console.error("CAPTURE_FAILED:", error?.stack || error);
  process.exitCode = 1;
} finally {
  await browser.close();
}
