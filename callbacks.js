function resolvedPromise() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Resolved: Promise resolved successfully after 500ms");
        }, 500);
    });
}

function rejectedPromise() {
    return new Promise((_, reject) => {
        setTimeout(() => {
            reject("Rejected: Promise rejected with error after 500ms");
        }, 500);
    });
}

// Example usage
resolvedPromise()
    .then(message => console.log(message))
    .catch(err => console.error(err));

rejectedPromise()
    .then(message => console.log(message))
    .catch(err => console.error(err));