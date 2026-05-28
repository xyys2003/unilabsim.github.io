/**
 * Take a screenshot of a paused motrixsim iframe — what the user sees when
 * the renderLoop is paused via postMessage. The canvas holds its last
 * rendered frame (no fade-out, no overlay), so a paused demo looks identical
 * to a running demo paused at a single frame.
 *
 * Output: /home/zhaoxiang/unilabsim.github.io/.probe/paused-<example>.png
 */
import { chromium } from "playwright";
import * as fs from "node:fs/promises";
import * as path from "node:path";

const HOST = "http://127.0.0.1:8001";
const EXAMPLE = process.argv[2] ?? "unilab/g1_sac_wbt_dance";
const OUT = `/home/zhaoxiang/unilabsim.github.io/.probe/paused-${EXAMPLE.replace(/\//g, "__")}.png`;

async function main(): Promise<void> {
    const browser = await chromium.launch({ headless: false });
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const page = await ctx.newPage();
    // ?embed=1 hides the picker / status bar; the canvas + bottom-left FPS
    // overlay are what you'd see inside an iframe.
    await page.goto(`${HOST}/examples/?embed=1#${EXAMPLE}`, { waitUntil: "load" });
    // Wait for the renderLoop to ramp; 20 s is enough for ONNX warm-up +
    // physics to settle into a moving pose (T-pose is the keyframe; the
    // motion-tracked scenes diverge from it within ~1-2 s).
    await page.waitForTimeout(20000);
    // Send the pause message to the iframe's window. In our deploy the iframe
    // is the page itself (?embed=1), so we hit it via the same window —
    // a no-op for an iframe context, but works for a top-level test page
    // because we registered the listener unconditionally.
    await page.evaluate(() => {
        window.postMessage({ type: "motrixsim:visibility", visible: false }, "*");
    });
    // Give the next rAF tick time to bail out.
    await page.waitForTimeout(500);
    // Capture via CDP so the screenshot grabs the compositor buffer without
    // waiting on paint-stability heuristics (Playwright's `page.screenshot`
    // can hang while an rAF loop is alive).
    const cdp = await page.context().newCDPSession(page);
    const { data } = await cdp.send("Page.captureScreenshot", { format: "png" });
    await fs.mkdir(path.dirname(OUT), { recursive: true });
    await fs.writeFile(OUT, Buffer.from(data, "base64"));
    console.log(`paused screenshot: ${OUT}`);
    await browser.close();
}

main().catch((e) => {
    console.error(e);
    process.exit(1);
});
