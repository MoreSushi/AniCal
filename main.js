/* ============================
   SETTINGS
   ============================ */

const USER = "YOUR_USERNAME";  // Your aniList username
// const TOKEN = ""
const LANGUAGE = "romaji"; // Title language: romaji / native / english
const CALENDAR_ID = "YOUR_CALENDAR_ID";

// Some more advanced settings for more customization (may break depending on the values set)
const FORESIGHT = 3; // How many month in the futur do you want to see your schedule (Default: 3) (Reduce this value if you have too much anime and the script doesn't have enough time to run)
const ALL_DAY_EVENT = true // Do you want your calendar event to be displayed as an all day event?
// const PRIVATE_LIST = false

/* ============================
   ANILIST METHODS
   ============================ */
   
// regex to clean anilist description
function buildDescription(resume, link) {
  const cleaned = resume
    .replaceAll("<br>", "\n")
    .replace(/(\r\n|\r|\n){2}/g, "$1")
    .replace(/(\r\n|\r|\n){3,}/g, "$1\n");
  return `${cleaned}\n\n${link}`;
}

// Checks if the anime endDate is a month old and if startDate is a month later
// Variable initialization for the function isSchedulable
let oneMonthAgo = new Date();
oneMonthAgo.setMonth(oneMonthAgo.getMonth()-1);
let monthsLater = new Date();
monthsLater.setMonth(monthsLater.getMonth() + FORESIGHT);

function isSchedulable(title, startDate, endDate) {
  // Check if start date is null, if so that means the anime will release in a long time from now on or is too old to have its startDate registered in the Database 
  if (startDate.day == null || startDate.month == null || startDate.year== null) {
    console.warn(`${title} has no or incomplete startDate data`);
    return false;
  }
  // Check if end date is null, if so that means the anime hasn't ended and has no planned endDate or the anime hasn't released yet and schedule is not clear 
  if (endDate.day == null || endDate.month == null || endDate.year== null) {
    console.warn(`${title} has no or incomplete endDate data`);
    return new Date(startDate.year, startDate.month - 1, startDate.day) < monthsLater;
  }
  else {
    return ((new Date(endDate.year, endDate.month - 1, endDate.day)>oneMonthAgo) && (new Date(startDate.year, startDate.month - 1, startDate.day)<monthsLater));
  }
}

// Extracts {episode, airingAt} pairs from airingSchedule.nodes in a single pass
function buildAiringInfo(nodes) {
  const episodes = [];
  const schedule = [];
  for (const node of nodes) {
    episodes.push(node.episode);
    schedule.push(node.airingAt);
  }
  return { episodes, schedule };
}

/* ============================
   CALENDAR METHODS
   ============================ */

// Wipes every event on the target calendar
function clearCalendar() {
  console.time("deletionTime");
  console.warn("Deleting all event in calendar")
  const calendar = CalendarApp.getCalendarById(CALENDAR_ID);
  const events = calendar.getEvents(new Date(1970, 0, 1), new Date(2100, 0, 1));
  events.forEach(event => event.deleteEvent());
  Logger.log(`Deleted ${events.length} events`);
  console.timeEnd("deletionTime");  
}

// Creates one calendar event for an anime episode / movie
function createEpisodeEvent(title, airingAt, durationMin, episodeNumber, description, format) {
  const start = new Date(airingAt * 1000);
  const end = new Date((airingAt + durationMin * 60) * 1000);
  const eventName = format === "MOVIE" ? title : `${title} | episode ${episodeNumber}`;
  if (!ALL_DAY_EVENT) {
    CalendarApp.getCalendarById(CALENDAR_ID).createEvent(eventName, start, end, { description });
  } else {
    CalendarApp.getCalendarById(CALENDAR_ID).createAllDayEvent(eventName, start, { description: description })
  }
}
/* ============================
   ANILIST QUERY
   ============================ */

const QUERY = `
query ($username: String) {
  MediaListCollection(userName: $username, type: ANIME, status_in: [CURRENT, PLANNING]) {
    lists {
      entries {
        media {
          id
          siteUrl
          description
          format
          duration
          title { romaji native english }
          seasonYear
          season
          airingSchedule {
            nodes { episode airingAt }
          }
          startDate {
            day
            month
            year
          }
          endDate {
            day
            month
            year
          }
        }
      }
    }
  }
}
`;

// Fetches the user's anime list from AniList's GraphQL API
function fetchAnimeList() {
  const options = {
    method: "post",
    contentType: "application/json",
    headers: { Accept: "application/json" },
    payload: JSON.stringify({ query: QUERY, variables: { username: USER } }),
    muteHttpExceptions: true // lets us inspect error responses instead of throwing
  };

  try {
    const response = UrlFetchApp.fetch("https://graphql.anilist.co", options);
    const data = JSON.parse(response.getContentText());
    return data.data.MediaListCollection.lists;
  } catch (error) {
    console.error(error);
    return [];
  }
}

/* ============================
   MAIN
   ============================ */

//Timer to see how much time the script takes to run (can't be more than 6 minutes for normal google account)
console.time("runTime"); // 

function main() {
  //Declaring constants
  const lists = fetchAnimeList();
  const animeSchedule = {};

  // Keep only entries airing a month after the current date
  for (const list of lists) {
    for (const entry of list.entries) {
      const anime = entry.media;
      if (isSchedulable(anime.title[LANGUAGE], anime.startDate, anime.endDate)) {
        const { episodes, schedule } = buildAiringInfo(anime.airingSchedule.nodes);

        animeSchedule[anime.id] = {
          title: anime.title[LANGUAGE],
          episodes,
          schedule,
          description: anime.description,
          duration: Number.isInteger(anime.duration) ? anime.duration : 24, // if duration is set for the entry
          url: anime.siteUrl,
          format: anime.format
        };
        console.log(`added ${anime.title[LANGUAGE]} to schedule`)
      }
      else {console.log("skipping " + anime.title[LANGUAGE])}
    }
  }

  // Clearing current calendar to replace events
  clearCalendar();
  console.log("Creating calendar events");

  // Create one calendar event per episode
  for (const key in animeSchedule) {
    const anime = animeSchedule[key];
    const description = buildDescription(anime.description, anime.url);

    anime.episodes.forEach((episodeNumber, i) => {
      let scheduledDate = new Date(anime.schedule[i] * 1000);
      if (!(scheduledDate<oneMonthAgo || scheduledDate>monthsLater )) {
        createEpisodeEvent(
          anime.title, 
          anime.schedule[i], 
          anime.duration, 
          episodeNumber, 
          ALL_DAY_EVENT ? `Aring at : ${scheduledDate.toLocaleTimeString()}\n\n${description}` : description, 
          anime.format
        );
        console.log("Created event for " + anime.title + " (" + i + ")" )
      } else {console.log("Skipping " + anime.title + " (" + i + ")")}
    });
  }

  console.log(`Calendar for ${USER} has been generated`);
  console.timeEnd("deletionTime");  
  console.timeEnd("runTime");  


}
