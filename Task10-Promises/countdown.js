function checkTimeLeftPromise(seconds) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (seconds < 0) {
                reject(new Error("Invalid duration"));
            } else {
                resolve(seconds);
            }
        }, 1000);
    });
}

checkTimeLeftPromise(5)
    .then((result) => {
        console.log("Time remaining:", result);
    })
    .catch((error) => {
        console.log("Error:", error.message);
    });