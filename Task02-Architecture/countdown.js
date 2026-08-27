console.log("Countdown App Ready");

// V8 executes JavaScript code.
// libuv handles asynchronous operations such as timers.
// While the timer is waiting, Node.js can continue executing other code.

setTimeout(() => {
    console.log("Timer finished!");
}, 3000);

console.log("This message appears immediately.");