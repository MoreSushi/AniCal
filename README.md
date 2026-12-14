# AniCal
An appscript solution to automatically track the seasonal anime you're watching from your Anilist profile.

### Requirement :
- A Google account
- An Anilist account set to **public**

## Get started :
### Step 1: Set up a new calendar
- On your computer, open [Google Calendar](https://calendar.google.com/calendar).
- On the left, next to "Other calendars," click **Add other calendars +** and then **Create new calendar**.
- Add a name and description for your calendar and then press Create.
- In settings, scroll to the bottom to find your calendarID
> [!Important]
> You can only create new calendars from a browser. After you create a calendar, you can find it on your browser and in the Calendar app.

---

### Step 2: Install the Script
1. Go to [script.google.com](https://script.google.com/).
2. Click **+ New Project**.
3. Delete any code currently in the editor (e.g., `function, myFunction...`).
4. **Paste** the [main script](main.js) code into the editor.
5. Find, at the top of the script, the configuration section:
   ```javascript
    const USER = "YOUR_ANILIST_USERNAME";
    const LANGUAGE = "romaji"; // Title language: romaji / native / english
    const CALENDAR_ID = "YOUR_CALENDAR_ID";
   ```  
6. Input your username and your calendar ID in the correct field.
7. At the top, next to debug, set the function to run to `main`
8. Press **Run** and check for errors. If none, you're all set :D
> [!Warning]
> Do not ever use your default calendar. All your scheduled event will be deleted and replaced

---

### Step 3: Activate automatic update

1. Save the script (Disk icon or Ctrl+S). Give the project a name (e.g., "Anical").
2. In the menu on the left select **`Trigger`**.
3. Add **Trigger**
4. Set "function to run" to `main`
5. Set "type of time-based trigger" to **Day Timer** and Save
6. **Authorization:**
   - Google will ask for permission to run. Click **Review Permissions**.
   - Select your Google Account.
   - You will likely see a screen saying "Google hasn’t verified this app" (because it's a custom script you just made).
   - Click **Advanced** (bottom left) -> **Go to [Project Name] (unsafe)**.
   - Click **Allow**.
> [!Important]
> Do not set time based trigger to anything below once a day to avoid spamming anilist API.

## Uninstall
1. Go to [script.google.com](https://script.google.com/).
2. Delete the project
