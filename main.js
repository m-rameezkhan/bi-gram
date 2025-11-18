// <========================= only for bi-gram ============================>

// // Example paragraph
// let paragraph = "hello world";

// // Remove punctuation and convert to lowercase for consistency
// let cleanParagraph = paragraph.replace(/[.,!?]/g, "").toLowerCase();

// // Split paragraph into words
// let words = cleanParagraph.split(/\s+/);

// // Get unique words
// let uniqueWords = [...new Set(words)];

// // Initialize co-occurrence table
// let table = {};
// uniqueWords.forEach(rowWord => {
//     table[rowWord] = {};
//     uniqueWords.forEach(colWord => {
//         table[rowWord][colWord] = 0;
//     });
// });

// // Count occurrences
// for (let i = 0; i < words.length - 1; i++) {
//     let currentWord = words[i];
//     let nextWord = words[i + 1];
//     table[currentWord][nextWord]++;
// }

// // Print table
// console.log("Co-occurrence table:");
// console.log("\t" + uniqueWords.join("\t"));
// uniqueWords.forEach(rowWord => {
//     let row = [rowWord];
//     uniqueWords.forEach(colWord => {
//         row.push(table[rowWord][colWord]);
//     });
//     console.log(row.join("\t"));
// });


// <========================= for bi-gram and sentence segmentation ============================>

    // Example paragraph
let paragraph = "Hello world! This is an example. Dr. Smith went to the U.S. today.";

// Function for sentence segmentation
function sentenceSegmentation(text) {
    // Handle multiple spaces
    text = text.replace(/\s+/g, ' ').trim();

    // Common abbreviations to avoid splitting
    const abbreviations = [
        "mr.", "mrs.", "dr.", "prof.", "inc.", "ltd.",
        "jr.", "sr.", "vs.", "etc.", "e.g.", "i.e.",
        "a.m.", "p.m.", "u.s.", "u.k."
    ];

    // Replace abbreviations with placeholders
    const placeholderMap = {};
    abbreviations.forEach((abbr, i) => {
        const placeholder = `@@ABBR${i}@@`;
        placeholderMap[placeholder] = abbr;
        text = text.replace(new RegExp(abbr, 'gi'), placeholder);
    });

    // Split sentences
    let rawSentences = text.split(/(?<=[.!?])\s+/);

    // Restore abbreviations
    let sentences = rawSentences.map(s => {
        for (const [placeholder, abbr] of Object.entries(placeholderMap)) {
            s = s.replace(new RegExp(placeholder, 'g'), abbr);
        }
        return s.trim();
    });

    return sentences.filter(s => s.length > 0);
}

// Function to tokenize a sentence
function tokenize(sentence) {
    return sentence.toLowerCase().match(/\b\w+(?:'\w+)?\b/g) || [];
}

// Build bigram co-occurrence table
function buildBigramTable(sentences) {
    let words = [];

    sentences.forEach(sentence => {
        const tokens = ['<s>', ...tokenize(sentence), '</s>'];
        words.push(...tokens);
    });

    const uniqueWords = [...new Set(words)];

    const table = {};
    uniqueWords.forEach(rowWord => {
        table[rowWord] = {};
        uniqueWords.forEach(colWord => {
            table[rowWord][colWord] = 0;
        });
    });

    for (let i = 0; i < words.length - 1; i++) {
        let currentWord = words[i];
        let nextWord = words[i + 1];
        table[currentWord][nextWord]++;
    }

    return { table, uniqueWords };
}

// --- Main ---
const sentences = sentenceSegmentation(paragraph);
console.log("Segmented Sentences:");
sentences.forEach((s, i) => console.log(`${i + 1}. ${s}`));

const { table, uniqueWords } = buildBigramTable(sentences);

// Print bigram co-occurrence table
console.log("\nCo-occurrence table:");
console.log("\t" + uniqueWords.join("\t"));
uniqueWords.forEach(rowWord => {
    let row = [rowWord];
    uniqueWords.forEach(colWord => row.push(table[rowWord][colWord]));
    console.log(row.join("\t"));
});
