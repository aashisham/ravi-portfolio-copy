/**
 * Google Apps Script — Contact Form Handler (with security)
 * 
 * Receives form data as GET query parameters and writes to Google Sheet.
 * 
 * ═══════════════════════════════════════════
 *  SETUP INSTRUCTIONS
 * ═══════════════════════════════════════════
 * 
 * 1. Go to https://sheets.google.com and create a new spreadsheet
 * 
 * 2. The first sheet tab can be named anything.
 *    Update SHEET_NAME below to match your tab name.
 * 
 * 3. Add these headers in Row 1:
 *    A1: Timestamp | B1: Name | C1: Email | D1: Phone
 *    E1: Subject | F1: Message | G1: Source
 * 
 * 4. Go to Extensions → Apps Script
 * 
 * 5. Delete any existing code and paste this entire file
 * 
 * 6. Run doGet() once manually:
 *    - Select "doGet" from the function dropdown
 *    - Click ▶ Run → grant permissions when prompted
 * 
 * 7. Deploy → New deployment
 *    - Type: Web app
 *    - Execute as: Me
 *    - Who has access: Anyone (NOT "Anyone with Google account")
 * 
 * 8. Copy the Web App URL → set VITE_GOOGLE_SCRIPT_URL in .env
 * 
 * 9. Restart the dev server
 * 
 * ═══════════════════════════════════════════
 *  CONFIGURATION
 * ═══════════════════════════════════════════
 */

var SHEET_NAME = "Submissions";

var ALLOWED_ORIGINS = [
  "http://localhost:5173",
  "http://localhost:4173",
  "https://layout-v1.ravi-portfolio.pages.dev",
  "https://ravi.pashish.com.np"
];

var RATE_LIMIT_SECONDS = 300;

/**
 * ═══════════════════════════════════════════
 *  HANDLERS — DO NOT EDIT BELOW
 * ═══════════════════════════════════════════
 */

function doGet(e) {
  var p = e.parameter || {};
  
  // If no form params, return health check
  if (!p.name && !p.email) {
    return ContentService
      .createTextOutput("Contact form handler is running. Sheet: " + SHEET_NAME)
      .setMimeType(ContentService.MimeType.TEXT);
  }
  
  // Otherwise, process form submission
  return _processSubmission(p);
}

function doPost(e) {
  var p = e.parameter || {};
  return _processSubmission(p);
}

function _processSubmission(p) {
  try {
    var name = p.name || "";
    var email = p.email || "";
    var phone = p.phone || "";
    var subject = p.subject || "";
    var message = p.message || "";
    var source = p.source || "";
    var timestamp = p.timestamp || new Date().toISOString();
    var honeypot = p._hp || "";
    
    Logger.log("📨 Submission received: " + JSON.stringify(p));

    // ─── Honeypot check ───
    if (honeypot.length > 0) {
      Logger.log("🍯 Bot detected, rejecting silently.");
      return ContentService.createTextOutput("OK");
    }

    // ─── Origin check ───
    if (source) {
      var allowed = false;
      for (var i = 0; i < ALLOWED_ORIGINS.length; i++) {
        if (source.indexOf(ALLOWED_ORIGINS[i]) === 0) {
          allowed = true;
          break;
        }
      }
      if (!allowed) {
        Logger.log("🚫 Blocked origin: " + source);
        return ContentService.createTextOutput("Blocked");
      }
    }

    // ─── Required fields ───
    if (!name || !email || !message) {
      Logger.log("❌ Missing fields — name:" + !!name + " email:" + !!email + " msg:" + !!message);
      return ContentService.createTextOutput("Missing fields");
    }

    // ─── Get sheet ───
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = ss.getActiveSheet();
      Logger.log("⚠️ '" + SHEET_NAME + "' not found, using: " + sheet.getName());
    }

    // ─── Rate limiting ───
    var emailLower = email.toLowerCase().trim();
    if (emailLower && RATE_LIMIT_SECONDS > 0) {
      var lastRow = sheet.getLastRow();
      if (lastRow > 1) {
        var checkRows = Math.min(10, lastRow - 1);
        var range = sheet.getRange(lastRow - checkRows + 1, 1, checkRows, 3);
        var values = range.getValues();
        var now = new Date();
        for (var j = values.length - 1; j >= 0; j--) {
          var rowEmail = (values[j][2] || "").toString().toLowerCase().trim();
          var rowTime = values[j][0];
          if (rowEmail === emailLower && rowTime) {
            var diff = (now.getTime() - new Date(rowTime).getTime()) / 1000;
            if (diff < RATE_LIMIT_SECONDS) {
              Logger.log("⏱️ Rate limited: " + emailLower);
              return ContentService.createTextOutput("Rate limited");
            }
          }
        }
      }
    }

    // ─── Write to sheet ───
    sheet.appendRow([timestamp, name, email, phone, subject, message, source]);
    Logger.log("✅ Saved: " + name + " (" + email + ")");
    
    return ContentService.createTextOutput("Success");
    
  } catch (error) {
    Logger.log("❌ Error: " + error.toString());
    return ContentService.createTextOutput("Error");
  }
}
