function lowerCaseWords(mixedArray) {
    return new Promise((resolve, reject) => {
        if (!Array.isArray(mixedArray)) {
            reject("Input must be an array");
        } else {
            const filtered = mixedArray
                .filter(item => typeof item === "string")
                .map(word => word.toLowerCase());
            resolve(filtered);
        }
    });
}

// Example usage
const mixedArray = ["PIZZA", 10, true, "JavaScript", "NoDeJS", 20];
lowerCaseWords(mixedArray)
    .then(result => console.log("Lowercased words:", result))
    .catch(error => console.error(error));