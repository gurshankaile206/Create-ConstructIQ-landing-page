# Squarespace Browser Automation Setup

This sets up a local Playwright browser session that can open Squarespace, let you log in manually, and preserve the session so future edits can be automated.

## What this gives you

- A Chromium browser window you control
- Manual login to Squarespace without hardcoding credentials
- A saved local browser session for later automation
- A safe starting point before automating page edits and publishing

## Files

- `package.json`
- `scripts/squarespace-login.js`

## One-time install

Run these commands in `C:\Users\user\Documents\Playground`:

```powershell
npm.cmd install
npm.cmd run sq:install
```

## Start the browser

```powershell
npm.cmd run sq:open
```

What happens:

1. A Chromium window opens.
2. The script goes to Squarespace login.
3. You log in manually.
4. Come back to the terminal and press Enter.
5. The script saves your session locally at `.playwright/squarespace-storage.json`.
6. Future runs can reuse that session.

## Record a test-page editing flow

After login is working, create or duplicate a safe test page in Squarespace and run:

```powershell
npm.cmd run sq:record
```

What this does:

1. Opens Playwright's recorder with your saved Squarespace session
2. Opens the Squarespace websites dashboard
3. Watches the clicks you make as you navigate to a test page
4. Generates automation steps in the recorder panel

Use it for this exact exercise:

1. Open the Kyverra site
2. Go to the Pages area
3. Open a duplicate or test homepage, not the live one
4. Click into the code block or page section you want changed
5. Open `Design -> Custom CSS` if you want CSS automation too
6. Stop there

Then send me:

- The generated Playwright code from the recorder panel, or
- A screenshot of the recorder panel, or
- The visible URLs and page names you ended up on

This is the easiest way for me to build a reliable edit script without you needing to describe Squarespace's UI in technical terms.

## Re-run the recorded path directly

If you want to replay the exact navigation you recorded, run:

```powershell
npm.cmd run sq:code-injection
```

That script will:

1. Open Squarespace with your saved session
2. Open the website dashboard
3. Click `Edit Pages`
4. Click `Custom Code`
5. Click `Code Injection`

Important:

`Code Injection` is global site code. It is not where your new homepage HTML should go. It is usually for site-wide scripts, tracking, or code that should load across the site.

## Open the homepage Code block editor

To open the homepage editor, add a Code block, and preload the homepage HTML from disk:

```powershell
npm.cmd run sq:open-home-code
```

This script uses:

- `kyverra-squarespace-homepage.html`
- your saved Squarespace session

It will place the homepage HTML into the Code block textbox, then stop so you can review and save manually.

## Open the site-wide custom code area

To reopen the global custom code area:

```powershell
npm.cmd run sq:open-custom-css
```

Important:

That path currently goes to `Custom Code -> Code Injection`, which is not the same as the dedicated Squarespace `Custom CSS` editor. If you want me to automate the true CSS editor too, we should record that exact path next.

## Why this is safer

- Your password is not stored in the script.
- You stay in control of authentication.
- We can scope automation to a few approved actions before letting it click around freely.

## Recommended next step

Once this works, I can add a second script for a very specific task, like:

- Open the Kyverra homepage in the Squarespace editor
- Navigate to the correct code block
- Paste updated homepage HTML
- Open Custom CSS
- Paste updated CSS

That second step should only be written after we confirm the exact Squarespace editor path on your account, because the UI can vary by template and account setup.

## Important caution

Use a duplicate page or test page first. Squarespace editing is UI-driven, so selectors and button labels can change. We should validate the click path on a non-critical page before automating live publishing.
