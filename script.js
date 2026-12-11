// Final project submission
// Initialize each page feature only when its matching markup is present.
const dateElement = document.getElementById("current-date");
const timeElement = document.getElementById("current-time");

// Rotate the locally stored daily facts without requiring a network service.
const dailyFactElement = document.getElementById("daily-fact");
if (dailyFactElement) {
    const dailyFacts = [
        "Saint Mary-of-the-Woods College was an all-women's college until 2015, when its Board of Trustees voted unanimously to admit men.",
        "Le Fer Hall heads-up: If you live in or plan to live in Le Fer Hall, be ready for the possibility of broken laundry machines, messy kitchens, slow internet, occasional middle-of-the-night fire alarms, temperamental heating and air conditioning, and feeling like you're in the middle of nowhere!"
    ];
    const firstFactDate = Date.UTC(2026, 11, 10);

    function updateDailyFact() {
        const now = new Date();
        const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
        const daysSinceFirstFact = Math.floor((today - firstFactDate) / 86_400_000);
        const factIndex = ((daysSinceFirstFact % dailyFacts.length) + dailyFacts.length) % dailyFacts.length;

        dailyFactElement.textContent = dailyFacts[factIndex];
    }

    updateDailyFact();
    setInterval(updateDailyFact, 60_000);
}

// Show a local confirmation; survey choices are not persisted or sent to an API.
const surveyForm = document.getElementById("survey-form");
if (surveyForm) {
    const surveyMessage = document.getElementById("survey-message");

    surveyForm.addEventListener("submit", event => {
        event.preventDefault();
        const choice = new FormData(surveyForm).get("survey-response");
        if (choice !== "yes" && choice !== "no") {
            surveyMessage.textContent = "Choose Yes or No before voting.";
            return;
        }

        surveyMessage.textContent = `You selected ${choice === "yes" ? "Yes" : "No"}. Thank you for voting!`;
    });
}

// Keep the clock in the visitor's local time zone.
if (dateElement && timeElement) {
    function updateDateTime() {
        const now = new Date();
        const isoDateTime = now.toISOString();

        dateElement.dateTime = isoDateTime;
        dateElement.textContent = new Intl.DateTimeFormat(undefined, {
            dateStyle: "full"
        }).format(now);

        timeElement.dateTime = isoDateTime;
        timeElement.textContent = new Intl.DateTimeFormat(undefined, {
            hour: "numeric",
            minute: "2-digit",
            second: "2-digit"
        }).format(now);
    }

    updateDateTime();
    setInterval(updateDateTime, 1000);
}

// Request current conditions for the campus area from Open-Meteo; no API key is required.
const campusWeatherElement = document.getElementById("campus-weather");
if (campusWeatherElement) {
    const campusWeatherUrl = new URL("https://api.open-meteo.com/v1/forecast");
    campusWeatherUrl.search = new URLSearchParams({
        latitude: "39.509411",
        longitude: "-87.459795",
        current: "temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m",
        temperature_unit: "fahrenheit",
        wind_speed_unit: "mph",
        timezone: "America/Indiana/Indianapolis"
    }).toString();

    const weatherDescriptions = {
        0: "Clear sky",
        1: "Mainly clear",
        2: "Partly cloudy",
        3: "Overcast",
        45: "Fog",
        48: "Rime fog",
        51: "Light drizzle",
        53: "Moderate drizzle",
        55: "Dense drizzle",
        56: "Light freezing drizzle",
        57: "Dense freezing drizzle",
        61: "Light rain",
        63: "Moderate rain",
        65: "Heavy rain",
        66: "Light freezing rain",
        67: "Heavy freezing rain",
        71: "Light snow",
        73: "Moderate snow",
        75: "Heavy snow",
        77: "Snow grains",
        80: "Light rain showers",
        81: "Moderate rain showers",
        82: "Heavy rain showers",
        85: "Light snow showers",
        86: "Heavy snow showers",
        95: "Thunderstorm",
        96: "Thunderstorm with light hail",
        99: "Thunderstorm with heavy hail"
    };

    async function updateCampusWeather() {
        try {
            const response = await fetch(campusWeatherUrl);
            if (!response.ok) {
                throw new Error(`Open-Meteo request failed with status ${response.status}.`);
            }

            const result = await response.json();
            const current = result.current;
            if (!current ||
                !Number.isFinite(current.temperature_2m) ||
                !Number.isFinite(current.apparent_temperature) ||
                !Number.isFinite(current.relative_humidity_2m) ||
                !Number.isFinite(current.wind_speed_10m) ||
                !Number.isInteger(current.weather_code)) {
                throw new Error("Open-Meteo returned incomplete current conditions.");
            }

            const description = weatherDescriptions[current.weather_code];
            if (!description) {
                throw new Error(`Open-Meteo returned unsupported weather code ${current.weather_code}.`);
            }

            campusWeatherElement.textContent =
                `${description}. ${Math.round(current.temperature_2m)}°F, feels like ` +
                `${Math.round(current.apparent_temperature)}°F. Humidity ` +
                `${Math.round(current.relative_humidity_2m)}%, wind ` +
                `${Math.round(current.wind_speed_10m)} mph.`;
        } catch (error) {
            console.error("Unable to load current campus weather.", error);
            campusWeatherElement.textContent = "Current weather is unavailable. Try again later.";
        }
    }

    updateCampusWeather();
    setInterval(updateCampusWeather, 15 * 60_000);
}

// Campus opening hours are stored locally as minutes after midnight.
const campusSchedules = [
    {
        statusId: "farm-store-status",
        days: {
            1: [{ start: 12 * 60, end: 17 * 60 }],
            2: [{ start: 12 * 60, end: 17 * 60 }],
            3: [{ start: 12 * 60, end: 17 * 60 }],
            4: [{ start: 12 * 60, end: 17 * 60 }],
            5: [{ start: 12 * 60, end: 17 * 60 }],
            6: [{ start: 10 * 60, end: 15 * 60 }]
        }
    },
    {
        statusId: "dining-hall-status",
        days: {
            0: [
                { start: 11 * 60, end: 13 * 60, name: "brunch" },
                { start: 17 * 60, end: 19 * 60, name: "dinner" }
            ],
            1: [
                { start: 7 * 60, end: 9 * 60, name: "breakfast" },
                { start: 11 * 60, end: 13 * 60, name: "lunch" },
                { start: 17 * 60, end: 19 * 60 + 30, name: "dinner" }
            ],
            2: [
                { start: 7 * 60, end: 9 * 60, name: "breakfast" },
                { start: 11 * 60, end: 13 * 60, name: "lunch" },
                { start: 17 * 60, end: 19 * 60 + 30, name: "dinner" }
            ],
            3: [
                { start: 7 * 60, end: 9 * 60, name: "breakfast" },
                { start: 11 * 60, end: 13 * 60, name: "lunch" },
                { start: 17 * 60, end: 19 * 60 + 30, name: "dinner" }
            ],
            4: [
                { start: 7 * 60, end: 9 * 60, name: "breakfast" },
                { start: 11 * 60, end: 13 * 60, name: "lunch" },
                { start: 17 * 60, end: 19 * 60 + 30, name: "dinner" }
            ],
            5: [
                { start: 7 * 60, end: 9 * 60, name: "breakfast" },
                { start: 11 * 60, end: 13 * 60, name: "lunch" },
                { start: 17 * 60, end: 19 * 60 + 30, name: "dinner" }
            ],
            6: [
                { start: 11 * 60, end: 13 * 60, name: "brunch" },
                { start: 17 * 60, end: 19 * 60, name: "dinner" }
            ]
        }
    },
    {
        statusId: "gym-status",
        days: {
            0: [{ start: 18 * 60, end: 21 * 60 }],
            1: [{ start: 8 * 60, end: 22 * 60 }],
            2: [{ start: 8 * 60, end: 22 * 60 }],
            3: [{ start: 8 * 60, end: 22 * 60 }],
            4: [{ start: 8 * 60, end: 22 * 60 }],
            5: [{ start: 8 * 60, end: 19 * 60 }],
            6: [{ start: 9 * 60, end: 12 * 60 }]
        }
    }
];

const campusTimeFormatter = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Indiana/Indianapolis",
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
});
const weekdayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

// Convert a schedule's minute count to a readable campus-time label.
function formatCampusTime(minutes) {
    const hour = Math.floor(minutes / 60);
    const minute = String(minutes % 60).padStart(2, "0");
    const period = hour < 12 ? "a.m." : "p.m.";
    const displayHour = hour % 12 || 12;

    return `${displayHour}:${minute} ${period} ET`;
}

// Determine whether a location is open and, if not, when it opens next.
function getScheduleStatus(schedule, weekday, currentMinutes) {
    const todaysIntervals = schedule.days[weekday] || [];
    const openInterval = todaysIntervals.find(interval =>
        currentMinutes >= interval.start && currentMinutes < interval.end
    );

    if (openInterval) {
        const activity = openInterval.name ? ` for ${openInterval.name}` : "";
        return {
            state: "open",
            message: `Open${activity} - closes at ${formatCampusTime(openInterval.end)}`
        };
    }

    const nextToday = todaysIntervals.find(interval => interval.start > currentMinutes);
    if (nextToday) {
        const activity = nextToday.name ? ` for ${nextToday.name}` : "";
        return {
            state: "closed",
            message: `Closed - opens${activity} at ${formatCampusTime(nextToday.start)}`
        };
    }

    for (let daysAhead = 1; daysAhead <= 7; daysAhead += 1) {
        const nextWeekday = (weekday + daysAhead) % 7;
        const nextInterval = (schedule.days[nextWeekday] || [])[0];
        if (nextInterval) {
            const openingDay = daysAhead === 1 ? "tomorrow" : weekdayNames[nextWeekday];
            const activity = nextInterval.name ? ` for ${nextInterval.name}` : "";
            return {
                state: "closed",
                message: `Closed - next opens ${openingDay}${activity} at ${formatCampusTime(nextInterval.start)}`
            };
        }
    }

    return { state: "closed", message: "Closed - no upcoming hours listed." };
}

// Refresh all venue status messages using the current campus time.
function updateCampusStatuses() {
    const parts = campusTimeFormatter.formatToParts(new Date());
    const campusTime = {};
    for (const part of parts) {
        if (part.type !== "literal") {
            campusTime[part.type] = part.value;
        }
    }

    const weekday = weekdayNames.indexOf(campusTime.weekday);
    const currentMinutes = Number(campusTime.hour) * 60 + Number(campusTime.minute);

    for (const schedule of campusSchedules) {
        const statusElement = document.getElementById(schedule.statusId);
        if (!statusElement) {
            continue;
        }

        const status = getScheduleStatus(schedule, weekday, currentMinutes);
        statusElement.dataset.state = status.state;
        statusElement.textContent = status.message;
    }
}

if (document.getElementById("farm-store-status")) {
    updateCampusStatuses();
    setInterval(updateCampusStatuses, 60_000);
}

// Cycle the tree artwork and announce the selected color to assistive technology.
const treeImage = document.querySelector(".tree-image");
const treeColorButton = document.getElementById("tree-color-button");
const treeColorStatus = document.getElementById("tree-color-status");

if (treeImage && treeColorButton) {
    const treeColors = [
        { src: "image/Tree 1.png", name: "Green" },
        { src: "image/tree-cherry-blossom.png", name: "Cherry blossom" },
        { src: "image/tree-fall.png", name: "Fall" },
        { src: "image/tree-blue.png", name: "Blue" },
        { src: "image/tree-red.png", name: "Red" }
    ];
    let currentColorIndex = 0;

    treeColorButton.addEventListener("click", () => {
        currentColorIndex = (currentColorIndex + 1) % treeColors.length;
        const color = treeColors[currentColorIndex];
        treeImage.src = color.src;
        treeImage.alt = `${color.name} pixel art tree`;
        if (treeColorStatus) {
            treeColorStatus.textContent = `${color.name} tree selected.`;
        }
    });
}