/**
 * Verify the deployed motrixsim examples behave as expected when:
 *   (a) hosted at /examples/ standalone — full chrome should show
 *   (b) embedded as an iframe in the unilab landing page — chrome hidden,
 *       only canvas + #perf-stats visible
 *
 * Run a local static server (python -m http.server 8001) first, then:
 *
 *     DISPLAY=:1 npx tsx scripts/probe_embed.ts
 */
import { chromium } from "playwright";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.join(SCRIPT_DIR, "..", ".probe");
const HOST = "http://127.0.0.1:8001";

async function shot(p: import("playwright").Page, name: string): Promise<void> {
    const ts = Date.now();
    const buf = await p.context().newCDPSession(p).then((s) =>
        s.send("Page.captureScreenshot", { format: "png" }).then((r) => Buffer.from(r.data, "base64")),
    );
    const fs = await import("node:fs/promises");
    await fs.mkdir(OUT_DIR, { recursive: true });
    const filePath = path.join(OUT_DIR, `${name}.png`);
    await fs.writeFile(filePath, buf);
    console.log(`  shot @ ${ts} -> ${filePath}`);
}

async function checkVisible(p: import("playwright").Page, sel: string): Promise<boolean> {
    return await p.evaluate((s) => {
        const el = document.querySelector(s);
        if (el === null) return false;
        const cs = window.getComputedStyle(el);
        return cs.display !== "none" && cs.visibility !== "hidden";
    }, sel);
}

async function main(): Promise<void> {
    const browser = await chromium.launch({ headless: false });
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const page = await ctx.newPage();

    // Case (a): standalone landing page — picker + perf-stats should both appear after load.
    console.log("=== (a) standalone /examples/ ===");
    await page.goto(`${HOST}/examples/#unilab/g1_sac_wbt_dance`, { waitUntil: "load" });
    await page.waitForTimeout(15000);
    const aPicker = await checkVisible(page, "#example-picker");
    const aPerf = await checkVisible(page, "#perf-stats");
    console.log(`  picker visible: ${aPicker} (expected true)`);
    console.log(`  perf-stats visible: ${aPerf} (expected true)`);
    await shot(page, "a-standalone");

    // Case (b): embedded via iframe.
    console.log("=== (b) iframed via index.html ===");
    await page.goto(`${HOST}/`, { waitUntil: "load" });
    // Iframes have `loading="lazy"`, so scroll the target one into view
    // to trigger its load. Then wait for the iframe element to gain a
    // contentDocument with the picker mounted.
    await page.locator('iframe[data-iframe-id="sim-motrix-g1-sac-wbt-dance"]').scrollIntoViewIfNeeded();
    const iframe = page.frameLocator('iframe[data-iframe-id="sim-motrix-g1-sac-wbt-dance"]');
    await iframe.locator("#example-picker").waitFor({ state: "attached", timeout: 60000 });
    await page.waitForTimeout(15000);
    const bPicker = await iframe.locator("#example-picker").evaluate((el) => {
        const cs = window.getComputedStyle(el);
        return cs.display !== "none" && cs.visibility !== "hidden";
    });
    const bPerf = await iframe.locator("#perf-stats").evaluate((el) => {
        const cs = window.getComputedStyle(el);
        return cs.display !== "none" && cs.visibility !== "hidden";
    });
    console.log(`  picker visible: ${bPicker} (expected false)`);
    console.log(`  perf-stats visible: ${bPerf} (expected true)`);
    await shot(page, "b-embedded");

    await browser.close();
    if (!aPicker || !aPerf || bPicker || !bPerf) {
        console.error("FAIL");
        process.exit(1);
    }
    console.log("PASS");
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
