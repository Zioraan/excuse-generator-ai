// Excuse Generator Script
// This script generates a random excuse using predefined arrays of words.

// Arrays for sentence components
const who = ["my dog", "the cat", "my roommate", "the neighbor"];
const action = ["ate", "broke", "hid", "stole"];
const what = ["my homework", "the car keys", "my phone", "the remote"];
const when = ["yesterday", "last night", "this morning", "an hour ago"];

// Function to get a random index from an array
function getRandomIndex(array) {
    return Math.floor(Math.random() * array.length);
}

// Generate the excuse
const randomWho = who[getRandomIndex(who)];
const randomAction = action[getRandomIndex(action)];
const randomWhat = what[getRandomIndex(what)];
const randomWhen = when[getRandomIndex(when)];

const generatedExcuse = `${randomWho} ${randomAction} ${randomWhat} ${randomWhen}.`;

// Print to console
console.log(generatedExcuse);