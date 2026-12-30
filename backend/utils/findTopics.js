const { learningPaths, topicKeywords } = require('../data/learningPaths');

// Makes the text easy to compare: lowercase, and only letters and numbers.
// Example: "I want to learn Node.js!" becomes " i want to learn nodejs "
// The spaces at both ends let us match whole words only.
function cleanText(text) {
    // Join names like "node.js", so that "js" alone can mean JavaScript
    const joinedNames = text.toLowerCase().replaceAll('.js', 'js');
    // "+" and "#" are removed below, so "c++" and "c#" would both become just "c"
    const languageNames = joinedNames
        .replaceAll('c++', 'cpp')
        .replaceAll('c#', 'csharp')
        .replaceAll('c sharp', 'csharp');
    const onlyWords = languageNames.replace(/[^a-z0-9]+/g, ' ').trim();
    // Also join names written with a space: "react js" becomes "reactjs"
    const finalText = onlyWords.replace(/\b(node|react|express|next|vue) js\b/g, '$1js');
    return ' ' + finalText + ' ';
}

// Returns the position of the first keyword found in the text, or -1 if none is found
function findPosition(text, keywords) {
    let firstPosition = -1;

    for (const keyword of keywords) {
        const position = text.indexOf(' ' + keyword + ' ');

        if (position !== -1 && (firstPosition === -1 || position < firstPosition)) {
            firstPosition = position;
        }
    }

    return firstPosition;
}

// Finds which topics the user wants to learn.
// "learn MongoDB"    -> ['MongoDB']
// "learn MERN stack" -> ['HTML', 'CSS', 'JavaScript', ...]
// "learn cooking"    -> []
function findTopics(query) {
    const text = cleanText(query);

    // Step 1: look for big learning paths, like MERN Stack
    const pathTopics = [];
    let pathPosition = -1;

    for (const path of learningPaths) {
        const position = findPosition(text, path.keywords);

        if (position !== -1) {
            pathTopics.push(...path.topics);
            if (pathPosition === -1 || position < pathPosition) {
                pathPosition = position;
            }
        }
    }

    // Step 2: look for single topics, like MongoDB
    const singleTopics = [];
    let topicPosition = -1;

    for (const topic in topicKeywords) {
        const position = findPosition(text, topicKeywords[topic]);

        if (position !== -1) {
            singleTopics.push(topic);
            if (topicPosition === -1 || position < topicPosition) {
                topicPosition = position;
            }
        }
    }

    // Step 3: if both are found, the one written first is the main goal.
    // "Python for data science" -> only Python
    // "Data science with Python" -> the full Data Science path
    const isPathMainGoal =
        pathPosition !== -1 && (topicPosition === -1 || pathPosition < topicPosition);

    if (isPathMainGoal) {
        // Set removes repeated topics when two paths share a topic
        return [...new Set(pathTopics)];
    }
    return singleTopics;
}

module.exports = findTopics;
