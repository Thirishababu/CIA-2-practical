let remaining = 5;

const timer = setInterval(() => {
    console.log(`Remaining: ${remaining}`);

    if (remaining === 0) {
        clearInterval(timer);
        console.log("Time's up!");
        return;
    }

    remaining--;
});

// Bug found using the VS Code debugger.
// The condition remaining > 0 was stopping the countdown immediately.
// I changed it to remaining === 0 so the timer stops only when it reaches zero.