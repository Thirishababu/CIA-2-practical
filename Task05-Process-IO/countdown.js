const seconds = Number(process.argv[2]);

if (isNaN(seconds) || seconds <= 0) {
    console.log("Please provide a valid positive number.");
    process.exit(1);
}

let remaining = seconds;

console.log(`Countdown started for ${seconds} seconds.`);
console.log('Type "cancel" to stop the countdown.');

const timer = setInterval(() => {
    console.log(`Time remaining: ${remaining}`);

    if (remaining === 0) {
        clearInterval(timer);
        console.log("Time's up!");
        process.exit(0);
    }

    remaining--;
}, 1000);

process.stdin.setEncoding("utf8");

process.stdin.on("data", (input) => {
    if (input.trim().toLowerCase() === "cancel") {
        clearInterval(timer);
        console.log("Countdown cancelled.");
        process.exit(0);
    }
});