const translateBtn = document.getElementById('translateBtn');
const inputText = document.getElementById('inputText');
const sourceLang = document.getElementById('sourceLang');
const targetLang = document.getElementById('targetLang');
const translatedText = document.getElementById('translatedText');

// Free translation API (MyMemory)
async function translateText() {
    const text = inputText.value.trim();
    if (!text) {
        translatedText.innerText = '⚠️ Please enter some text to translate.';
        return;
    }

    const source = sourceLang.value;
    const target = targetLang.value;

    translatedText.innerText = 'Translating... ⏳';

    try {
        const response = await fetch(
            `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${source}|${target}`
        );
        const data = await response.json();
        translatedText.innerText = data.responseData.translatedText;
    } catch (error) {
        translatedText.innerText = '❌ Translation failed. Check your internet.';
    }
}

// Copy to clipboard
document.getElementById('copyBtn').addEventListener('click', () => {
    const text = translatedText.innerText;
    if (text && !text.includes('⚠️') && !text.includes('❌')) {
        navigator.clipboard.writeText(text);
        alert('✅ Copied to clipboard!');
    }
});

// Text-to-speech
document.getElementById('speakBtn').addEventListener('click', () => {
    const text = translatedText.innerText;
    if (text && !text.includes('⚠️') && !text.includes('❌')) {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = targetLang.value;
        speechSynthesis.speak(utterance);
    }
});

translateBtn.addEventListener('click', translateText);