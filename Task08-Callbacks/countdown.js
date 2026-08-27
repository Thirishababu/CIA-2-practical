function checkTimeLeftCallback(seconds, callback) {
    setTimeout(() => {
        callback(null, seconds);
    }, 1000);
}

checkTimeLeftCallback(5, (error, result) => {
    if (error) {
        console.log("Error:", error.message);
        return;
    }

    console.log("Time remaining:", result);
});