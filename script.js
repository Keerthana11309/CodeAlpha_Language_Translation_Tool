const fromText = document.querySelector(".from-text");
const toText = document.querySelector(".to-text");
const fromLang = document.querySelector("#from-lang");
const toLang = document.querySelector("#to-lang");
const translateBtn = document.querySelector("#translate-btn");

// Translation Logic
translateBtn.addEventListener("click", () => {
    let text = fromText.value.trim();
    let translateFrom = fromLang.value;
    let translateTo = toLang.value;
    
    if(!text) return;
    toText.placeholder = "Translating...";
    
    // Using MyMemory API (Free, No Key Required)
    let apiUrl = `https://api.mymemory.translated.net/get?q=${text}&langpair=${translateFrom}|${translateTo}`;
    
    fetch(apiUrl)
        .then(res => res.json())
        .then(data => {
            toText.value = data.responseData.translatedText;
            toText.placeholder = "Translation";
        })
        .catch(error => {
            console.log("Error during translation:", error);
            toText.placeholder = "Error occurred. Try again.";
        });
});

// Copy Feature
document.getElementById("from-copy").addEventListener("click", () => {
    navigator.clipboard.writeText(fromText.value);
});
document.getElementById("to-copy").addEventListener("click", () => {
    navigator.clipboard.writeText(toText.value);
});

// Text-to-Speech Feature
document.getElementById("from-speak").addEventListener("click", () => {
    let utterance = new SpeechSynthesisUtterance(fromText.value);
    utterance.lang = fromLang.value;
    speechSynthesis.speak(utterance);
});
document.getElementById("to-speak").addEventListener("click", () => {
    let utterance = new SpeechSynthesisUtterance(toText.value);
    utterance.lang = toLang.value;
    speechSynthesis.speak(utterance);
});