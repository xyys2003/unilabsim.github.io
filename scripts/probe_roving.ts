// Verify the roving iframe: scroll through the DEMOS, confirm the iframe
// follows the leader and the FPS readout in its perfStats stays high (i.e.
// only one wasm context is active at a time).
import { chromium } from "playwright";

const HOST = "http://127.0.0.1:8001";

async function main(): Promise<void> {
    const browser = await chromium.launch({ headless: false });
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const page = await ctx.newPage();

    page.on("console", (m) => {
        const t = m.text();
        if (t.includes("motrix-roving") || t.includes("motrixsim-")) console.log("[host]   " + t);
    });
    ctx.on("page", (p) => {
        p.on("console", (m) => {
            const t = m.text();
            if (t.includes("motrix")) console.log("[iframe] " + t);
        });
    });

    await page.goto(`${HOST}/`, { waitUntil: "load", timeout: 60000 });
    console.log("=== page loaded ===");
    await page.waitForTimeout(2000);

    // Scroll into the demos section. With a roving iframe, the first
    // visible slot becomes leader.
    const firstSlot = page.locator('div.iframe-slot[data-motrix-key="unilab/go1_joystick_flat_ppo"]');
    await firstSlot.scrollIntoViewIfNeeded();
    console.log("=== scrolled to first slot ===");
    await page.waitForTimeout(20000);

    // The roving iframe overlays the slot. Read its FPS.
    const iframe = page.frameLocator("#motrix-roving");
    const perf1 = await iframe.locator("#perf-stats").evaluate((el) => el.textContent ?? "");
    console.log("at first slot perf:", perf1);

    // Scroll down to a far slot.
    const farSlot = page.locator('div.iframe-slot[data-motrix-key="unilab/g1_motion_tracking_shuttle"]');
    await farSlot.scrollIntoViewIfNeeded();
    console.log("=== scrolled to shuttle slot ===");
    await page.waitForTimeout(15000);
    const perf2 = await iframe.locator("#perf-stats").evaluate((el) => el.textContent ?? "");
    console.log("at shuttle slot perf:", perf2);

    // Scroll to top (off DEMOS section).
    await page.evaluate(() => window.scrollTo(0, 0));
    console.log("=== scrolled to top (off demos) ===");
    await page.waitForTimeout(5000);

    await browser.close();
}

main().catch((e) => {
    console.error(e);
    process.exit(1);
});
