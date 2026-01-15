// Configuration - Replace with your Google Apps Script Web App URL
const GOOGLE_SCRIPT_URL = 'YOUR_GOOGLE_SCRIPT_URL_HERE';

let dateCounter = 0;

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    // Add the first date entry by default
    addDateEntry();

    // Set up event listeners
    document.getElementById('addDateBtn').addEventListener('click', addDateEntry);
    document.getElementById('golfForm').addEventListener('submit', handleSubmit);
});

// Add a new date entry
function addDateEntry() {
    dateCounter++;
    const datesList = document.getElementById('datesList');

    const dateEntry = document.createElement('div');
    dateEntry.className = 'date-entry';
    dateEntry.dataset.id = dateCounter;

    dateEntry.innerHTML = `
        <div class="date-entry-header">
            <h3>Date ${dateCounter}</h3>
            <button type="button" class="remove-date-btn" onclick="removeDateEntry(${dateCounter})">Remove</button>
        </div>
        <div class="form-group">
            <label for="date-${dateCounter}">Select Date *</label>
            <input type="date" id="date-${dateCounter}" name="date-${dateCounter}" required>
        </div>
        <div class="form-group">
            <label>Preferred Time *</label>
            <div class="time-options">
                <div class="time-option">
                    <input type="checkbox" id="morning-${dateCounter}" name="time-${dateCounter}" value="morning">
                    <label for="morning-${dateCounter}">Morning (Before 12 PM)</label>
                </div>
                <div class="time-option">
                    <input type="checkbox" id="afternoon-${dateCounter}" name="time-${dateCounter}" value="afternoon">
                    <label for="afternoon-${dateCounter}">Afternoon (12 PM - 5 PM)</label>
                </div>
                <div class="time-option">
                    <input type="checkbox" id="evening-${dateCounter}" name="time-${dateCounter}" value="evening">
                    <label for="evening-${dateCounter}">Evening (After 5 PM)</label>
                </div>
            </div>
        </div>
    `;

    datesList.appendChild(dateEntry);

    // Set minimum date to today
    const dateInput = document.getElementById(`date-${dateCounter}`);
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
}

// Remove a date entry
function removeDateEntry(id) {
    const dateEntry = document.querySelector(`[data-id="${id}"]`);
    if (dateEntry) {
        // Don't allow removing the last date entry
        const totalEntries = document.querySelectorAll('.date-entry').length;
        if (totalEntries > 1) {
            dateEntry.remove();
        } else {
            alert('You must have at least one date selected.');
        }
    }
}

// Handle form submission
async function handleSubmit(e) {
    e.preventDefault();

    // Validate form
    if (!validateForm()) {
        return;
    }

    // Collect form data
    const formData = collectFormData();

    // Show loading state
    const submitBtn = document.querySelector('.btn-primary');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Submitting...';
    submitBtn.disabled = true;

    try {
        // Submit to Google Sheets
        await submitToGoogleSheets(formData);

        // Show success message
        document.getElementById('golfForm').style.display = 'none';
        document.getElementById('successMessage').classList.remove('hidden');

        // Reset form after 3 seconds
        setTimeout(() => {
            location.reload();
        }, 3000);

    } catch (error) {
        console.error('Submission error:', error);
        alert('There was an error submitting your availability. Please try again.');
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }
}

// Validate the form
function validateForm() {
    // Check if at least one time is selected for each date
    const dateEntries = document.querySelectorAll('.date-entry');

    for (let entry of dateEntries) {
        const id = entry.dataset.id;
        const timeCheckboxes = entry.querySelectorAll(`input[name="time-${id}"]:checked`);

        if (timeCheckboxes.length === 0) {
            alert('Please select at least one time preference for each date.');
            return false;
        }
    }

    return true;
}

// Collect form data
function collectFormData() {
    const data = {
        timestamp: new Date().toISOString(),
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value || 'N/A',
        location: document.getElementById('location').value,
        skillLevel: document.getElementById('skillLevel').value || 'Not specified',
        availability: []
    };

    // Collect all date entries
    const dateEntries = document.querySelectorAll('.date-entry');

    dateEntries.forEach(entry => {
        const id = entry.dataset.id;
        const date = document.getElementById(`date-${id}`).value;
        const timeCheckboxes = entry.querySelectorAll(`input[name="time-${id}"]:checked`);

        const times = Array.from(timeCheckboxes).map(cb => cb.value);

        if (date && times.length > 0) {
            data.availability.push({
                date: date,
                times: times.join(', ')
            });
        }
    });

    return data;
}

// Submit data to Google Sheets
async function submitToGoogleSheets(data) {
    // If Google Script URL is not configured, log to console instead
    if (GOOGLE_SCRIPT_URL === 'YOUR_GOOGLE_SCRIPT_URL_HERE') {
        console.log('Google Script URL not configured. Form data:', data);
        console.log('Please set up Google Apps Script and update GOOGLE_SCRIPT_URL in script.js');

        // Show the data in a more readable format
        console.log('===== Submission Data =====');
        console.log('Timestamp:', data.timestamp);
        console.log('Name:', data.name);
        console.log('Email:', data.email);
        console.log('Phone:', data.phone);
        console.log('Location:', data.location);
        console.log('Skill Level:', data.skillLevel);
        console.log('Availability:');
        data.availability.forEach((avail, index) => {
            console.log(`  ${index + 1}. Date: ${avail.date}, Times: ${avail.times}`);
        });
        console.log('========================');

        // Simulate successful submission
        return Promise.resolve();
    }

    // Submit to Google Apps Script
    const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
    });

    // Note: With no-cors mode, we can't read the response, but we assume success
    return Promise.resolve();
}
