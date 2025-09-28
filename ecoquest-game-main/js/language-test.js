// Language Test Helper
// Include this script to test language functionality

console.log("Language test script loaded!");

function testLanguageSwitch() {
    if (!window.languageManager) {
        console.error("Language manager not found!");
        return;
    }
    
    const langs = window.languageManager.getAvailableLanguages();
    console.log(`Available languages: ${langs.join(', ')}`);
    
    console.log("Testing language switch...");
    langs.forEach(lang => {
        console.log(`Switching to ${lang}...`);
        window.languageManager.setLanguage(lang);
        
        // Wait a bit to see changes
        setTimeout(() => {
            window.languageManager.debug();
        }, 500);
    });
}

// Help text for debugging in console
console.log("To test language functionality, run:");
console.log("testLanguageSwitch()");
console.log("or");
console.log("window.languageManager.setLanguage('hi') // for Hindi");
console.log("window.languageManager.setLanguage('ta') // for Tamil");
console.log("window.languageManager.setLanguage('en') // for English");