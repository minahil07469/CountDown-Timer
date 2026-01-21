let userInput_date;
let current_date;

function start() {
    const userInput = document.querySelector(".get-input").value;

    if (userInput === "") {
        alert("Enter date please");
        return;
    }

    userInput_date = new Date(userInput);
    current_date = new Date();

    console.log(userInput_date);
    console.log(current_date);

    clock();

    setInterval(() => {
        clock();
    }, 1000);
}
function reset() {
    userInput_date = null;
     current_date=null;
    document.querySelector(".days-input").value = 0;
    document.querySelector(".hours-input").value = 0;
    document.querySelector(".min-input").value = 0;
    document.querySelector(".sec-input").value = 0;
}

// Countdown function
const clock = () => {
    // update current time every second
    current_date = new Date();

    // difference in seconds
    const diff = (userInput_date - current_date) / 1000;

    if (diff < 0) {
        return;
    }

    // Days
    const daysLeft = Math.floor(diff / (60 * 60 * 24));
    document.querySelector(".days-input").value = daysLeft;

    // Hours
    const hoursLeft = Math.floor(
        (diff % (60 * 60 * 24)) / 3600
    );
    document.querySelector(".hours-input").value = hoursLeft;

    // Minutes
    const minutesLeft = Math.floor(
        (diff % 3600) / 60
    );
    document.querySelector(".min-input").value = minutesLeft;

    // Seconds
    const secondsLeft = Math.floor(diff % 60);
    document.querySelector(".sec-input").value = secondsLeft;
};

/* ---------------- Notes ----------------
1 day = 24 hours
1 hour = 60 minutes
1 minute = 60 seconds
1 hour = 3600 seconds
----------------------------------------- */
