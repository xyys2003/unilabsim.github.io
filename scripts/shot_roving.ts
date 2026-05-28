import { chromium } from "playwright";
import * as fs from "node:fs/promises";

async function main(): Promise<void> {
    const browser = await chromium.launch({ headless: false });
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const page = await ctx.newPage();
    await page.goto("http://127.0.0.1:8001/", { waitUntil: "load" });
    await page
        .locator('div.iframe-slot[data-motrix-key="unilab/g1_sac_wbt_dance"]')
        .scrollIntoViewIfNeeded();
    await page.waitForTimeout(20000);
    const cdp = await page.context().newCDPSession(page);
    const r = await cdp.send("Page.captureScreenshot", { format: "png" });
    await fs.writeFile("/tmp/claude-1000/roving_view.png", Buffer.from(r.data, "base64"));
    console.log("shot saved");
    await browser.close();
}

main().catch((e) => {
    console.error(e);
    process.exit(1);
});
