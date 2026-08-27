// Node.js timer methods used:
// setTimeout(), setInterval(), clearInterval()

let seconds = 5;

const timer = setInterval(() => {
    console.log(seconds);

    seconds--;

    if (seconds < 0) {
        clearInterval(timer);
        console.log("Time's up!");
    }
}, 1000);
// Node.js timer methods used:
// setTimeout(), setInterval(), clearInterval()
