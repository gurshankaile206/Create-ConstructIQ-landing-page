const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");

const storagePath = path.join(__dirname, "..", ".playwright", "squarespace-storage.json");
const htmlPath = path.join(__dirname, "..", "kyverra-squarespace-homepage.html");
const siteConfigUrl = "https://goldfish-carnation-82ee.squarespace.com/config/";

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

  const html = fs.readFileSync(htmlPath, "utf8");

  await page.goto(siteConfigUrl, { waitUntil: "domcontentloaded" });
  await page.locator('[data-test="menuItem-home"]').click();
  await page.getByRole("button", { name: "Edit site" }).click();
  await page.locator('[data-test="frameToolbarEdit"]').click();
  await page.getByRole("button", { name: "Add Block" }).click();

  const siteFrame = page.locator('[data-testid="sqs-site-frame"]').contentFrame();
  await siteFrame.getByRole("button", { name: "Code" }).click();
  await siteFrame.locator(".sqs-editing-overlay").first().click();

  const editButton = page.locator('[data-test="block-toolbar"] button[aria-label="Edit"]').first();
  await editButton.waitFor({ state: "visible" });
  await editButton.click();

  const textbox = page.getByRole("textbox");
  await textbox.waitFor({ state: "visible" });
  await textbox.click();
  await textbox.fill(html);

  console.log("Homepage HTML has been placed into the Code block editor.");
  console.log("Review the content in the browser, then save/apply it manually in Squarespace.");
  console.log("");

  await waitForEnter("Press Enter after you finish reviewing or saving. The browser will then close.");
  await browser.close();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
