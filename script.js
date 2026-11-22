// Find the clock placeholders on Time.html.
const dateElement = document.getElementById("current-date");
const timeElement = document.getElementById("current-time");

// Format the visitor's local date and time for display.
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