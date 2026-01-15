// Google Apps Script for receiving form submissions
// Deploy this as a Web App in Google Apps Script

// This function handles POST requests from the web form
function doPost(e) {
  try {
    // Parse the incoming JSON data
    const data = JSON.parse(e.postData.contents);

    // Get the active spreadsheet (or specify by ID)
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    // If this is the first entry, add headers
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'Timestamp',
        'Name',
        'Email',
        'Phone',
        'Location',
        'Skill Level',
        'Date',
        'Preferred Times'
      ]);
    }

    // Add a row for each availability entry
    data.availability.forEach(avail => {
      sheet.appendRow([
        data.timestamp,
        data.name,
        data.email,
        data.phone,
        data.location,
        data.skillLevel,
        avail.date,
        avail.times
      ]);
    });

    // Return success response
    return ContentService.createTextOutput(JSON.stringify({
      'status': 'success',
      'message': 'Data saved successfully'
    })).setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    // Return error response
    return ContentService.createTextOutput(JSON.stringify({
      'status': 'error',
      'message': error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

// Optional: Handle GET requests for testing
function doGet(e) {
  return ContentService.createTextOutput('Golf Matchmaking API is running!');
}
