"use strict";

const userInput = "     Hello World!     ";
console.log("Original input:");
console.log(userInput);

const cleanedInput = userInput.trim();
console.log("Result of trimming whitespace from both ends:");
console.log(cleanedInput);

const trimmedStart = userInput.trimStart();
console.log("After using the trimStart() methdod, leading spaces removed:");
console.log(trimmedStart);

const trimmedEnd = userInput.trimEnd();
console.log("After using the trimEnd() method, trailing spaces removed:");
console.log(trimmedEnd);

const upperCaseInput = cleanedInput.toUpperCase();
console.log("Result of using toUpperCase() method:");
console.log(upperCaseInput);

const lowerCaseInput = cleanedInput.toLowerCase();
console.log("Result of using toLowerCase() method:");
console.log(lowerCaseInput);

let lowercaseWord = "camelcase";
let camelCasedVersion = " ";
console.log("Camel case version");
console.log(camelCasedVersion);

camelCasedVersion = lowercaseWord.slice(0, 5);
console.log(camelCasedVersion);

lowercaseWord[5].toUpperCase();

camelCasedVersion = camelCasedVersion + lowercaseWord[5].toUpperCase();
console.log(camelCasedVersion);

camelCasedVersion = camelCasedVersion + lowercaseWord.slice(-3)
console.log(camelCasedVersion);




