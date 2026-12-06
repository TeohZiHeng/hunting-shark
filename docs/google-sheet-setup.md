# Optional: collect design briefs in a Google Sheet

By default, clients send their design brief to you on WhatsApp. If you also want every brief saved as a row in a Google Sheet, follow these steps once. It's free and takes about 10 minutes.

## 1. Create the Sheet

1. Go to [sheets.google.com](https://sheets.google.com) and create a blank spreadsheet. Name it something like **Hunting Shark Briefs**.
2. In the menu, click **Extensions → Apps Script**.

## 2. Paste this script

Delete everything in the editor and paste:

```javascript
function doPost(e) {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = book.getSheetByName("Briefs") || book.insertSheet("Briefs");
  const data = JSON.parse(e.postData.contents);

  // add a column for any new question, then append the answers as a row
  let headers = sheet.getLastRow() ? sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0] : [];
  Object.keys(data).forEach(key => {
    if (!headers.includes(key)) {
      headers.push(key);
      sheet.getRange(1, headers.length).setValue(key);
    }
  });
  sheet.appendRow(headers.map(h => data[h] ?? ""));
  return ContentService.createTextOutput("ok");
}
```

Click the 💾 save icon.

## 3. Publish it as a web app

1. Click **Deploy → New deployment**.
2. Click the ⚙️ gear next to "Select type" and choose **Web app**.
3. Set **Execute as: Me** and **Who has access: Anyone**.
4. Click **Deploy**. Google asks you to authorize the script with your account; allow it.
5. Copy the **Web app URL**. It looks like `https://script.google.com/macros/s/…/exec`.

## 4. Connect it to the website

Open `website/pricing.js` and paste the URL:

```javascript
const BRIEF_SHEET_URL = "https://script.google.com/macros/s/…/exec";
```

The review step of the brief now shows a **📨 Submit to Hunting Shark** button next to the WhatsApp one. Each submission becomes a new row in the **Briefs** tab.

## Good to know

- **Anyone with the URL can add rows**, because the web app has to accept visitors who aren't logged in. If you ever get spam rows, create a new deployment and paste the new URL.
- **Photos and resumes are not uploaded.** Clients still send files on WhatsApp.
- **You hold personal data** (names, phone numbers). Keep the Sheet private and delete old rows you no longer need. Under Malaysia's PDPA you should only use them to build and deliver the website.
- **After editing the script** you must publish again: **Deploy → Manage deployments → ✏️ Edit → Version: New version → Deploy**. The URL stays the same.
