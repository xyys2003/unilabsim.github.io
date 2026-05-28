/**
 * Verify the pause/resume contract: when an iframe is offscreen, its
 * renderLoop pauses (FPS → 0); when scrolled into view, it resumes.
 *
 * Usage:
 *   DISPLAY=:1 npx tsx scripts/probe_pause.ts
 */
import { chromium } from "playwright";

const HOST = "http://127.0.0.1:8001";

async function fpsOf(page: import("playwright").Page, selector: string): Promise<number> {
    const txt = await page.frameLocator(selector).locator("#perf-stats").evaluate((el) => el.textContent ?? "");
    const m = /FPS\s*([\d.]+)/.exec(txt);
    return m === null ? NaN : Number(m[1]);
}

async function main(): Promise<void> {
    const browser = await chromium.launch({ headless: false });
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const page = await ctx.newPage();
    await page.goto(`${HOST}/`, { waitUntil: "load", timeout: 60000 });

    // Trigger the first iframe to load + render
    const sel = 'iframe[data-iframe-id="sim-motrix-g1-sac-wbt-dance"]';
    await page.locator(sel).scrollIntoViewIfNeeded();
    await page.frameLocator(sel).locator("#perf-stats").waitFor({ state: "attached", timeout: 60000 });
    await page.waitForTimeout(20000); // give renderLoop time to ramp

    const fpsVisible = await fpsOf(page, sel);
    console.log(`visible FPS: ${fpsVisible.toFixed(1)}`);

    // Scroll up past it so it's far above the viewport (should trigger pause)
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(5000);
    const fpsHidden = await fpsOf(page, sel);
    console.log(`offscreen FPS: ${fpsHidden.toFixed(1)}`);

    // Scroll back to bring it in view (should resume)
    await page.locator(sel).scrollIntoViewIfNeeded();
    await page.waitForTimeout(5000);
    const fpsResumed = await fpsOf(page, sel);
    console.log(`resumed FPS: ${fpsResumed.toFixed(1)}`);

    await browser.close();

    const pass = fpsVisible > 5 && fpsHidden < 2 && fpsResumed > 5;
    console.log(pass ? "PASS" : "FAIL");
    process.exit(pass ? 0 : 1);
}

main().catch((e) => {
    console.error(e);
    process.exit(1);
});
