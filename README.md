# Golf Matchmaking Date Selector

A simple, standalone web application for collecting golf availability from users for matchmaking purposes.

## Features

- Clean, responsive interface
- Multiple date selection with morning/afternoon/evening preferences
- User information collection (name, email, phone, location, skill level)
- Google Sheets integration for easy data management
- No backend required - works as a static webpage
- Can be embedded as a plugin on other websites

## Quick Start

### Option 1: Use Locally

1. Open `index.html` in your web browser
2. Fill out the form and submit
3. Data will be logged to the browser console (until Google Sheets is configured)

### Option 2: Deploy Online

You can host this on any static hosting service:
- GitHub Pages
- Netlify
- Vercel
- Google Cloud Storage
- Amazon S3
- Any web hosting service

Simply upload all files to your hosting service.

## Setting Up Google Sheets Integration

### Step 1: Create a Google Sheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet
3. Name it "Golf Matchmaking Availability" (or any name you prefer)

### Step 2: Set Up Google Apps Script

1. In your Google Sheet, click **Extensions** > **Apps Script**
2. Delete any code in the script editor
3. Copy the entire contents of `google-apps-script.gs` and paste it into the script editor
4. Click **Save** (💾 icon)
5. Name your project (e.g., "Golf Form Handler")

### Step 3: Deploy the Script

1. Click **Deploy** > **New deployment**
2. Click the gear icon (⚙️) next to "Select type"
3. Choose **Web app**
4. Configure the deployment:
   - **Description**: "Golf Form API"
   - **Execute as**: Me
   - **Who has access**: Anyone
5. Click **Deploy**
6. Click **Authorize access** and grant permissions
7. Copy the **Web app URL** (it will look like: `https://script.google.com/macros/s/xxxxx/exec`)

### Step 4: Update the Web App

1. Open `script.js` in a text editor
2. Find the line: `const GOOGLE_SCRIPT_URL = 'YOUR_GOOGLE_SCRIPT_URL_HERE';`
3. Replace `'YOUR_GOOGLE_SCRIPT_URL_HERE'` with your Web app URL in quotes
4. Save the file

Example:
```javascript
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxxx.../exec';
```

### Step 5: Test It Out

1. Open `index.html` in your browser
2. Fill out the form with test data
3. Submit the form
4. Check your Google Sheet - the data should appear!

## Data Structure

The Google Sheet will contain the following columns:

| Timestamp | Name | Email | Phone | Location | Skill Level | Date | Preferred Times |
|-----------|------|-------|-------|----------|-------------|------|-----------------|
| 2026-01-15T10:30:00Z | John Doe | john@example.com | 555-1234 | Miami, FL | Intermediate | 2026-01-20 | morning, afternoon |

Each row represents one date/time preference. If a user selects 3 dates, 3 rows will be created.

## Embedding as a Plugin

To embed this on another website, you have two options:

### Option 1: IFrame (Simplest)

```html
<iframe src="https://your-domain.com/index.html" width="100%" height="800px" frameborder="0"></iframe>
```

### Option 2: Inline Integration

Copy the contents of the form section from `index.html` and the relevant CSS/JS into your existing webpage.

## Customization

### Colors and Styling

Edit `styles.css` to change:
- Primary color: Search for `#2d5016` and `#3d7216` (green)
- Secondary color: Search for `#667eea` (purple)
- Background gradient: Modify `body` background property

### Form Fields

To add or remove fields:
1. Edit the HTML in `index.html`
2. Update the `collectFormData()` function in `script.js`
3. Update the Google Apps Script to include new columns

### Time Options

Currently includes Morning, Afternoon, and Evening. To change:
1. Edit the time options in the `addDateEntry()` function in `script.js`
2. Update labels and values as needed

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## Troubleshooting

### Form submits but data doesn't appear in Google Sheets

1. Check that you've updated `GOOGLE_SCRIPT_URL` in `script.js`
2. Verify the Google Apps Script is deployed as a Web App
3. Ensure "Who has access" is set to "Anyone"
4. Check the browser console for errors

### "Authorization required" error

1. Re-deploy the Google Apps Script
2. Make sure you authorized the script to access your Google Sheet

### Data appears in console but not in Google Sheets

This is normal if `GOOGLE_SCRIPT_URL` is not configured. Follow the Google Sheets setup instructions above.

## Privacy & Data

- User data is stored in your Google Sheet
- No third-party services collect the data
- You have full control over the data
- Consider adding a privacy policy if collecting personal information

## Future Enhancements

Potential features to add:
- Email confirmation to users
- Admin dashboard for viewing matches
- Automatic matching algorithm
- Calendar integration
- SMS notifications
- Location-based filtering with maps

## License

Free to use and modify for your golf matchmaking service.

## Support

For issues or questions, check the browser console for error messages and verify all setup steps have been completed.
