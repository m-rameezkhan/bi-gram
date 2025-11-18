# Word Co-occurrence and Sentence Segmentation Web App

## Overview
This project is a web application that allows users to generate **word co-occurrence tables (bigram tables)** and perform **sentence segmentation** on any input paragraph. It also provides features to **save and view generated tables and sentence segments** for future reference.

The interface is designed to be modern, responsive, and user-friendly, with clear notifications for success, warning, and errors.

---

## Features
- **Generate Bigram Table:** Automatically builds a word co-occurrence table from the input paragraph.
- **Sentence Segmentation:** Splits a paragraph into sentences while intelligently handling common abbreviations like "Dr.", "U.S.", "etc.".
- **Save Results:** Saves tables and sentence segments in `localStorage`.
- **View Saved Items:** Separate page to view all saved tables and segments.
- **Editable Names:** Users can rename saved items.
- **Modern Notifications:** Replaces old JavaScript `alert()` with animated success, warning, error, and info notifications.
- **Delete Confirmation Dialog:** Custom modal for confirming delete actions.
- **Responsive Layout:** Works across desktop and mobile.

---

## Project Structure

project-folder/
│
├── index.html            # Main app page for generating table & segmentation  
├── saved.html            # View saved sentence segments and tables  
├── style.css             # UI design & responsive layout  
├── script.js             # Main logic: segmentation, table generation, saving, notifications  
├── saved.js              # Logic for displaying, opening, editing and deleting saved items  
├── main.js               # Separate demo file explaining core logic (NOT used in web app)  
└── README.md             # Project documentation  
  

---

## How It Works

### 1. Input Paragraph  
User enters any paragraph in the textarea of index.html.

### 2. Sentence Segmentation  
The app splits text into sentences, handling abbreviations like:  
`Dr., Mr., U.S., etc.`  
This prevents incorrect splits such as “Dr. Smith”.

### 3. Bigram Table Generation  
Each sentence is tokenized and converted into `<s> word word </s>` format.  
This produces a complete **co-occurrence/bigram matrix** of all unique words.

### 4. Saving to LocalStorage  
Both:
- Sentence list  
- Word co-occurrence table  
are saved with unique IDs so users can view them later.

### 5. Viewing Saved Items  
`saved.html` displays all saved tables & segments with options:
- **Open**
- **Edit name**
- **Delete (with confirmation)**

---

## Modern Notification System
This project replaces old alert messages using custom notifications:
- **Success** → green  
- **Warning** → orange  
- **Error** → red  
- **Info** → blue  

Animations make them fade in/out smoothly.  
A custom confirmation dialog is used before deleting items.

---

## About `main.js` (Important)
`main.js` is included **only for learning and understanding the logic** behind the app.

It contains:
- Sentence segmentation function  
- Tokenization  
- Bigram table generation  
- Console output for testing  

**This file is NOT connected to the actual app.**  
It is purely for explaining how the internal logic works.

---

## Technologies Used
- HTML5  
- CSS3  
- Vanilla JavaScript  
- LocalStorage  
- Font Awesome icons  

---

## Installation / Running
1. Download or clone the project.  
2. Open `index.html` in any browser.  
3. No backend or server is required.

---

## Author
**M Rameez Khan**  
GitHub: https://github.com/m-rameezkhan  
LinkedIn: (optional to add)

---

## License
This project is free to use for learning, research, and academic purposes.
