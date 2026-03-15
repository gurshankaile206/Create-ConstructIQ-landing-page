const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");

const storagePath = path.join(__dirname, "..", ".playwright", "squarespace-storage.json");

async function ensureDirectory(filePath) {
  await fs.promises.mkdir(path.dirname(filePath), { recursive: true });
}

async function waitForEnter(message) {
  process.stdout.write(`${message}\n`);

  await new Promise((resolve) => {
    process.stdin.resume();
    process.stdin.once("data", () => resolve());
  });
}

async function saveStorage(context) {
  await ensureDirectory(storagePath);
  await context.storageState({ path: storagePath });
  console.log(`Saved browser session to ${storagePath}`);
}

async function launchWithFreshSession() {
  return chromium.launchPersistentContext("", {
    channel: "chromium",
    headless: false,
    viewport: { width: 1440, height: 960 }
  });
}

async function launchWithSavedSession() {
  if (!fs.existsSync(storagePath)) {
    return launchWithFreshSession();
  }

  const browser = await chromium.launch({ channel: "chromium", headless: false });
  return browser.newContext({
    storageState: storagePath,
    viewport: { width: 1440, height: 960 }
  });
}

async function main() {
  const context = await launchWithSavedSession();
  const page = await context.newPage();

  console.log("Opening Squarespace.");
  await page.goto("https://account.squarespace.com/", { waitUntil: "domcontentloaded" });

  if (!fs.existsSync(storagePath)) {
    await waitForEnter("Log in to Squarespace in the browser window, then press Enter here.");
    await saveStorage(context);
  } else {
    console.log("Using saved browser session.");
  }

  await page.goto("https://account.squarespace.com/websites", { waitUntil: "domcontentloaded" });

  console.log("");
  console.log("Next steps:");
  console.log("1. Open the site you want to edit.");
  console.log("2. Navigate to the page editor you want to automate.");
  console.log("3. Leave this browser window open.");
  console.log("4. We can add targeted automation once you confirm the exact editor flow.");
  console.log("");
  console.log("Press Ctrl+C when you are done.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
