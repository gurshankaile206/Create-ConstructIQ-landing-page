const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");

const storagePath = path.join(__dirname, "..", ".playwright", "squarespace-storage.json");
const cssPath = path.join(__dirname, "..", "kyverra-squarespace-custom.css");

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

  const css = fs.readFileSync(cssPath, "utf8");

  await page.goto("https://account.squarespace.com/", { waitUntil: "domcontentloaded" });
  await page.locator('[data-test="product-row"]').getByRole("link", { name: "Website" }).click();
  await page.getByRole("button", { name: "Edit Pages" }).click();
  await page.getByText("Custom Code").click();
  await page.getByText("Code Injection").click();

  console.log("Custom Code -> Code Injection is open.");
  console.log("Your Squarespace custom CSS file has been loaded into memory for manual paste if needed.");
  console.log(`CSS file: ${cssPath}`);
  console.log(`CSS length: ${css.length} characters`);
  console.log("");

  await waitForEnter("Press Enter after you inspect the page. The browser will then close.");
  await browser.close();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
