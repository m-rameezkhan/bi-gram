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


const savedContainer = document.getElementById("savedTablesContainer");
const openedContainer = document.getElementById("openedTableContainer");

// --- Display saved tables and sentence segments ---
function displaySavedItems() {
    const savedTables = JSON.parse(localStorage.getItem("savedTables") || "[]");
    const savedSegments = JSON.parse(localStorage.getItem("sentenceSegments") || "[]");

    if (!savedTables.length && !savedSegments.length) {
        savedContainer.innerHTML = "<p>No saved tables or segments found.</p>";
        return;
    }

    let html = "<ul class='table-list'>";

    // --- Saved Tables ---
    savedTables.forEach((table, index) => {
        html += `<li>
            <span class="table-name" contenteditable="true" data-type="table" data-index="${index}">${table.name}</span>
            <span class="table-date">${table.time}</span>
            <div class="table-actions">
                <button class="open-item" data-type="table" data-index="${index}">Open</button>
                <button class="delete-item" data-type="table" data-index="${index}">Delete</button>
            </div>
        </li>`;
    });

    // --- Saved Sentence Segments ---
    savedSegments.forEach((segment, index) => {
        html += `<li>
            <span class="table-name" contenteditable="true" data-type="segment" data-index="${index}">${segment.title}</span>
            <span class="table-date">${segment.date}</span>
            <div class="table-actions">
                <button class="open-item" data-type="segment" data-index="${index}">Open</button>
                <button class="delete-item" data-type="segment" data-index="${index}">Delete</button>
            </div>
        </li>`;
    });

    html += "</ul>";
    savedContainer.innerHTML = html;

    // --- Open items ---
    document.querySelectorAll(".open-item").forEach(btn => {
        btn.addEventListener("click", function () {
            const type = this.dataset.type;
            const idx = this.dataset.index;

            if (type === "table") {
                const table = savedTables[idx];
                openedContainer.innerHTML = "<h3>" + table.name + "</h3>" + table.html;
            } else if (type === "segment") {
                const segment = savedSegments[idx];
                let html = "<h3>" + segment.title + "</h3><ul>";
                segment.content.forEach(sentence => html += `<li>${sentence}</li>`);
                html += "</ul>";
                openedContainer.innerHTML = html;
            }

            openedContainer.scrollIntoView({ behavior: "smooth" });
        });
    });

    // --- Delete items ---
    // --- Delete item with modern confirmation ---
    document.querySelectorAll(".delete-item").forEach(btn => {
        btn.addEventListener("click", async function () {
            const type = this.getAttribute("data-type");
            const idx = this.getAttribute("data-index");

            // Show modern confirmation
            const confirmed = await window.showConfirmation("Are you sure you want to delete this item?");
            if (!confirmed) return; // user cancelled

            // Delete the item
            if (type === "table") {
                savedTables.splice(idx, 1);
                localStorage.setItem("savedTables", JSON.stringify(savedTables));
                window.showNotification("Table deleted successfully!", "success");
            } else if (type === "segment") {
                savedSegments.splice(idx, 1);
                localStorage.setItem("sentenceSegments", JSON.stringify(savedSegments));
                window.showNotification("Sentence segment deleted successfully!", "success");
            }

            displaySavedItems();
            openedContainer.innerHTML = "";
        });
    });


    // --- Update name/title on blur ---
    document.querySelectorAll(".table-name").forEach(span => {
        span.addEventListener("blur", function () {
            const type = this.dataset.type;
            const idx = this.dataset.index;
            const newName = this.innerText.trim();

            if (type === "table") {
                savedTables[idx].name = newName || "Table " + (parseInt(idx) + 1);
                localStorage.setItem("savedTables", JSON.stringify(savedTables));
            } else if (type === "segment") {
                savedSegments[idx].title = newName || "Segmentation " + (parseInt(idx) + 1);
                localStorage.setItem("sentenceSegments", JSON.stringify(savedSegments));
            }
        });
    });
}

document.addEventListener("DOMContentLoaded", displaySavedItems);

// --- Save a new table ---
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

// --- Save a new sentence segmentation ---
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


