const { chromium } = require("playwright");
const path = require("path");

const storagePath = path.join(__dirname, "..", ".playwright", "squarespace-storage.json");

async function waitForEnter(message) {
  process.stdout.write(`${message}\n`);

  await new Promise((resolve) => {
    process.stdin.resume();
    process.stdin.once("data", () => resolve());
  });
}

async function main() {
  const browser = await chromium.launch({ channel: "chromium", headless: false });
  const context = await browser.newContext({
    storageState: storagePath,
    viewport: { width: 1440, height: 960 }
  });

  const page = await context.newPage();

  await page.goto("https://account.squarespace.com/", { waitUntil: "domcontentloaded" });
  await page.locator('[data-test="product-row"]').getByRole("link", { name: "Website" }).click();
  await page.getByRole("button", { name: "Edit Pages" }).click();
  await page.getByText("Custom Code").click();
  await page.getByText("Code Injection").click();

  console.log("Navigation complete: Squarespace Custom Code -> Code Injection is open.");
  console.log("This area is site-wide and not the same as editing homepage content blocks.");
  console.log("Use it only for scripts, styling hooks, tracking, or truly global embeds.");
  console.log("");

  await waitForEnter("Press Enter after you inspect the page, then the browser will close.");
  await browser.close();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
