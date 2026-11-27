# AniCal
An appscript solution to track automatically and the seasonal anime you're watching from your Anilist profile.
### Requirement :
- A Google account
- An Anilist account set to **public**
## Get Started :
### Import
- Download or copy the appscript file from the 
- Go to https://script.google.com/home
- Create a new project
- Add the script file or paste the code in Code.gs 
### Use 
For the script to work, you need to edit the variables set in the "Setting" section :
 - USER : Your anilist username (String)
 - LANGUAGE : Title format : English, Romaji or Native (String : "english" | "native" | "romaji") 
 - CALENDAR_ID : Your Google Calendar ID. DO NOT USE YOUR DEFAULT CALENDAR (String)
 - FORESIGHT : How many month later you want to see entry in your calendar (int : Default : 3)
 - ALL_DAY_EVENT : Whether or not you want to see the calendar event as an "all day event". (boolean : Default : false)
 > Commented out variables are to be implemented in future update, they don't do anything
### Set automatic update
- In your script page, in the sidebar, go to "Trigger"
- create a new Trigger
- Set the function to `main`
- Set the event source to "Time-driven"
- Set it to timer (no less than Day Timer)
