// Get DOM elements
const paragraphEl = document.getElementById("paragraph");
const generateBtn = document.getElementById("generateBtn");
const segmentBtn = document.getElementById("segmentBtn");
const clearBtn = document.getElementById("clearBtn");
const tableContainer = document.getElementById("tableContainer");

// --- Sentence Segmentation ---
function sentenceSegmentation(text) {
    text = text.replace(/\s+/g, ' ').trim();

    const abbreviations = ["mr.", "mrs.", "dr.", "prof.", "inc.", "ltd.", "jr.", "sr.", "vs.", "etc.", "e.g.", "i.e.", "a.m.", "p.m.", "u.s.", "u.k."];
    const placeholderMap = {};

    abbreviations.forEach((abbr, i) => {
        const placeholder = `@@ABBR${i}@@`;
        placeholderMap[placeholder] = abbr;
        text = text.replace(new RegExp(abbr, 'gi'), placeholder);
    });

    let rawSentences = text.split(/(?<=[.!?])\s+/);

    let sentences = rawSentences.map(s => {
        for (const [placeholder, abbr] of Object.entries(placeholderMap)) {
            s = s.replace(new RegExp(placeholder, 'g'), abbr);
        }
        return s.trim();
    });

    return sentences.filter(s => s.length > 0);
}

// --- Tokenize ---
function tokenize(sentence) {
    return sentence.toLowerCase().match(/\b\w+(?:'\w+)?\b/g) || [];
}

// --- Build Bigram Table ---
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
        uniqueWords.forEach(colWord => table[rowWord][colWord] = 0);
    });

    for (let i = 0; i < words.length - 1; i++) {
        table[words[i]][words[i + 1]]++;
    }

    return { table, uniqueWords };
}

// --- Render Table in HTML ---
function renderTable(uniqueWords, table) {
    let html = "<table><thead><tr><th></th>";
    uniqueWords.forEach(word => html += `<th>${word}</th>`);
    html += "</tr></thead><tbody>";

    uniqueWords.forEach(rowWord => {
        html += `<tr><td>${rowWord}</td>`;
        uniqueWords.forEach(colWord => html += `<td>${table[rowWord][colWord]}</td>`);
        html += "</tr>";
    });

    html += "</tbody></table>";
    return html;
}

// --- Save Table ---
function saveTable(name, html) {
    const savedTables = JSON.parse(localStorage.getItem("savedTables") || "[]");
    const now = new Date();
    savedTables.push({
        name: name || `Table ${savedTables.length + 1}`,
        time: now.toLocaleString(),
        html: html
    });
    localStorage.setItem("savedTables", JSON.stringify(savedTables));
}

// --- Save Sentence Segment ---
function saveSegment(title, sentences) {
    const savedSegments = JSON.parse(localStorage.getItem("sentenceSegments") || "[]");
    const now = new Date();
    savedSegments.push({
        title: title || `Segmentation ${savedSegments.length + 1}`,
        date: now.toLocaleString(),
        content: sentences
    });
    localStorage.setItem("sentenceSegments", JSON.stringify(savedSegments));
}

// --- Event: Generate Table (also saves sentences) ---
generateBtn.addEventListener("click", () => {
    const paragraph = paragraphEl.value.trim();
    if (!paragraph) return showNotification("Please enter a paragraph.", "error");

    const sentences = sentenceSegmentation(paragraph);
    const { table, uniqueWords } = buildBigramTable(sentences);
    const tableHTML = renderTable(uniqueWords, table);

    tableContainer.innerHTML = tableHTML;

    saveTable(null, tableHTML);      // Save table

    showNotification("Table and sentence segmentation saved successfully!");
});

// --- Event: Sentence Segmentation Only ---
segmentBtn.addEventListener("click", () => {
    const paragraph = paragraphEl.value.trim();
    if (!paragraph) return showNotification("Please enter a paragraph.", "error");

    const sentences = sentenceSegmentation(paragraph);

    let html = "<h3>Sentence Segmentation</h3><ul>";
    sentences.forEach(s => html += `<li>${s}</li>`);
    html += "</ul>";

    tableContainer.innerHTML = html;

    saveSegment(null, sentences);     // Save sentences

    showNotification("Sentence segmentation saved successfully!");
});

// --- Event: Clear ---
clearBtn.addEventListener("click", () => {
    paragraphEl.value = "";
    tableContainer.innerHTML = "";
});


// --- Show Notification ---
window.showNotification = function(message, type = "info", duration = 3000) {
    const notif = document.getElementById("notification");
    if (!notif) return console.warn("Notification container not found");

    notif.innerText = message;
    notif.className = `notification show ${type}`;

    setTimeout(() => {
        notif.classList.remove("show");
    }, duration);
};

// --- Show Confirmation Dialog ---
window.showConfirmation = function(message) {
    return new Promise((resolve) => {
        const confirmBox = document.getElementById("confirmation");
        const confirmMessage = document.getElementById("confirmMessage");
        const yesBtn = document.getElementById("confirmYes");
        const noBtn = document.getElementById("confirmNo");

        if (!confirmBox || !confirmMessage || !yesBtn || !noBtn) {
            console.warn("Confirmation elements not found");
            resolve(false);
            return;
        }

        confirmMessage.innerText = message;
        confirmBox.classList.add("show");

        yesBtn.onclick = () => {
            confirmBox.classList.remove("show");
            resolve(true);
        };

        noBtn.onclick = () => {
            confirmBox.classList.remove("show");
            resolve(false);
        };
    });
};
