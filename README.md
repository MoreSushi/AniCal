# AniCal
An appscript solution to automatically track the seasonal anime you're watching from your Anilist profile.

### Requirement :
- A Google account
- An Anilist account set to **public**

## Get started :
### Step 1: Set up a new calendar
- On your computer, open [Google Calendar](https://calendar.google.com/calendar).
- On the left, next to "Other calendars," click Add other calendars Plus and then Create new calendar.
- Add a name and description for your calendar.
- Click Create calendar.
- Go to your calendar settings
- Scroll to the bottom to find your calendarID
> [!Important]
> You can only create new calendars from a browser. After you create a calendar, you can find it on your browser and in the Calendar app.

---

### Step 2: Install the Script
1. Go to [script.google.com](https://script.google.com/).
2. Click **+ New Project**.
3. Delete any code currently in the editor (e.g., `function myFunction...`).
4. **Paste** the provided script code into the editor.
5. At the top of the script, find the configuration section:
   ```javascript
    const USER = "YOUR_ANILIST_USERNAME";
    const LANGUAGE = "romaji"; // Title language: romaji / native / english
    const CALENDAR_ID = "YOUR_CALENDAR_ID";
   ```  
7. Input your username and your calendar ID in the correct field.
> [!Warning]
> Do not ever use your default calendar. All your scheduled event will be deleted and replaced

---

### Step 3: Activate automatic update

1. Save the script (Floppy disk icon or Ctrl+S). Give the project a name (e.g., "Anical").
2. In the toolbar dropdown menu (next to "Debug"), select **`setupDailyTrigger`**.
3. Click **Run**.
4. **Authorization:**
   - Google will ask for permission to run. Click **Review Permissions**.
   - Select your Google Account.
   - You will likely see a screen saying "Google hasn’t verified this app" (because it's a custom script you just made).
   - Click **Advanced** (bottom left) -> **Go to [Project Name] (unsafe)**.
   - Click **Allow**.

## Uninstall
1. Go to [script.google.com](https://script.google.com/).
2. Delete the project
