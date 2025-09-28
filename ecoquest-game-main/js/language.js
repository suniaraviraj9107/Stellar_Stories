class LanguageManager {
    constructor() {
        this.currentLang = this.getSavedLanguage();
        this.translations = this.loadTranslations();
        this.init();
        
        // Make instance globally available
        window.languageManager = this;
    }

    init() {
        this.setupLanguageSelector();
        this.applyTranslations();
        this.setupLanguageChangeListener();
    }

    getSavedLanguage() {
        return localStorage.getItem('spacequest-lang') || 
               navigator.language.split('-')[0] || 
               'en';
    }

    loadTranslations() {
        return {
            en: {
                // Navigation
                'title': 'SpaceQuest',
                'tagline': 'Learn, Act, and Save the Planet!',
                'login': 'Login',
                'signup': 'Sign Up',
                'logout': 'Logout',
                
                // Achievers Page
                'our_achievers': 'Our Achievers',
                'champion_week': 'Champion of the Week',
                'top_explorers': 'Top 10 Cosmic Explorers',
                'honorable_mentions': 'Honorable Mentions',
                'weekly_champions': 'Weekly Champions',
                'next_update': 'Next update in',
                'weekly_update': 'Weekly achievers board automatically updates every Sunday at midnight!',
                'complete_more': 'Complete more missions and tasks to earn your place among the stars!',
                'back_to_hub': 'Back to Hub',
                
                // Game Hub
                'command_center': 'SpaceQuest Command Center',
                'choose_mission': 'Choose your mission and explore the universe!',
                'launch_mission': 'Launch Mission',
                'start_quest': 'Start Quest',
                'start_quiz': 'Start Quiz',
                'view_leaderboard': 'View Full Leaderboard',
                'active_astronauts': 'Active Astronauts',
                'cosmic_points': 'Cosmic Points This Week',
                'missions_available': 'Missions Available',
                'weekly_tasks': 'Weekly Tasks',
                'weekly_missions': 'Weekly Missions',
                'weekly_champions': 'Weekly Champions',
                'weekly_leaderboard': 'Weekly Champions Leaderboard',
                'difficulty_easy': 'Easy',
                'difficulty_hard': 'Hard',
                'solar_explorer': 'Solar System Explorer',
                'solar_description': 'Journey through our solar system and learn about planets, moons, and asteroids!',
                'space_academy': 'Space Explorer Academy',
                'space_description': 'Journey through cosmos! Protect Earth from solar flares while learning about space.',
                'space_quiz': 'Space Science Quiz',
                'quiz_description': 'Test your astronomical knowledge! Quick-fire questions about space and science.',
                'week_of': 'Week of',
                'resets_in': 'Resets in',
                'task_solar_flare': 'Survive 2+ minutes in Solar Flare game',
                'task_moon_journal': 'Complete moon observation journal',
                'task_space_chapters': 'Master all 4 space learning chapters',
                'task_visit_planets': 'Visit all 8 planets in solar system',
                'task_capture_moons': 'Capture images of 5 different moons',
                'task_quiz_score': 'Score 80%+ in planetary science quiz',
                'rank_beginner': 'Beginner',
                
                // Auth
                'username': 'Username or Email',
                'password': 'Password',
                'fullname': 'Full Name',
                'email': 'Email',
                'confirm_password': 'Confirm Password',
                
                // Game
                'points': 'Points',
                'level': 'Level',
                'rank': 'Rank',
                'play': 'Play',
                'continue': 'Continue',
                'settings': 'Settings',
                
                // Topics
                'water': 'Water Conservation',
                'waste': 'Waste Management',
                'energy': 'Renewable Energy',
                'climate': 'Climate Change',
                
                // Actions
                'start': 'Start',
                'complete': 'Complete',
                'submit': 'Submit',
                'cancel': 'Cancel',
                'save': 'Save',
                
                // Messages
                'loading': 'Loading...',
                'error': 'Error',
                'success': 'Success',
                'warning': 'Warning'
            },
            hi: {
                // Navigation
                'title': 'स्पेसक्वेस्ट',
                'tagline': 'सीखें, कार्य करें, और ग्रह बचाएं!',
                'login': 'लॉगिन',
                'signup': 'साइन अप',
                'logout': 'लॉगआउट',
                
                // Achievers Page
                'our_achievers': 'हमारे अचीवर्स',
                'champion_week': 'सप्ताह के चैंपियन',
                'top_explorers': 'शीर्ष 10 कॉस्मिक एक्सप्लोरर्स',
                'honorable_mentions': 'सम्मानजनक उल्लेख',
                'weekly_champions': 'साप्ताहिक चैंपियंस',
                'next_update': 'अगला अपडेट',
                'weekly_update': 'साप्ताहिक अचीवर्स बोर्ड हर रविवार आधी रात को स्वचालित रूप से अपडेट होता है!',
                'complete_more': 'अपना स्थान तारों के बीच बनाने के लिए अधिक मिशन और कार्य पूरे करें!',
                'back_to_hub': 'हब पर वापस जाएं',
                
                // Game Hub
                'command_center': 'स्पेसक्वेस्ट कमांड सेंटर',
                'choose_mission': 'अपना मिशन चुनें और ब्रह्मांड का पता लगाएं!',
                'launch_mission': 'मिशन लॉन्च करें',
                'start_quest': 'क्वेस्ट शुरू करें',
                'start_quiz': 'क्विज शुरू करें',
                'view_leaderboard': 'पूरा लीडरबोर्ड देखें',
                'active_astronauts': 'सक्रिय अंतरिक्ष यात्री',
                'cosmic_points': 'इस सप्ताह के कॉस्मिक पॉइंट्स',
                'missions_available': 'उपलब्ध मिशन',
                'weekly_tasks': 'साप्ताहिक कार्य',
                'weekly_missions': 'साप्ताहिक मिशन',
                'weekly_champions': 'साप्ताहिक चैंपियंस',
                'weekly_leaderboard': 'साप्ताहिक चैंपियंस लीडरबोर्ड',
                'difficulty_easy': 'आसान',
                'difficulty_hard': 'कठिन',
                'solar_explorer': 'सौर मंडल एक्सप्लोरर',
                'solar_description': 'हमारे सौर मंडल के माध्यम से यात्रा करें और ग्रहों, चंद्रमाओं और क्षुद्रग्रहों के बारे में जानें!',
                'space_academy': 'स्पेस एक्सप्लोरर अकादमी',
                'space_description': 'ब्रह्मांड के माध्यम से यात्रा करें! अंतरिक्ष के बारे में जानते हुए पृथ्वी को सौर प्रज्वालाओं से बचाएं।',
                'space_quiz': 'स्पेस साइंस क्विज',
                'quiz_description': 'अपने खगोलीय ज्ञान का परीक्षण करें! अंतरिक्ष और विज्ञान के बारे में त्वरित प्रश्न।',
                'week_of': 'सप्ताह का',
                'resets_in': 'में रीसेट',
                'task_solar_flare': 'सोलर फ्लेयर गेम में 2+ मिनट तक जीवित रहें',
                'task_moon_journal': 'चंद्र अवलोकन जर्नल पूरा करें',
                'task_space_chapters': 'सभी 4 स्पेस लर्निंग अध्यायों में महारत हासिल करें',
                'task_visit_planets': 'सौर मंडल में सभी 8 ग्रहों का दौरा करें',
                'task_capture_moons': '5 अलग-अलग चंद्रमाओं की छवियां कैप्चर करें',
                'task_quiz_score': 'ग्रहीय विज्ञान क्विज में 80%+ स्कोर करें',
                'rank_beginner': 'शुरुआती',
                
                // Auth
                'username': 'उपयोगकर्ता नाम या ईमेल',
                'password': 'पासवर्ड',
                'fullname': 'पूरा नाम',
                'email': 'ईमेल',
                'confirm_password': 'पासवर्ड की पुष्टि करें',
                'points': 'अंक',
                'level': 'स्तर',
                'rank': 'रैंक',
                'play': 'खेलें',
                'continue': 'जारी रखें',
                'settings': 'सेटिंग्स',
                'water': 'जल संरक्षण',
                'waste': 'कचरा प्रबंधन',
                'energy': 'नवीकरणीय ऊर्जा',
                'climate': 'जलवायु परिवर्तन',
                'start': 'शुरू करें',
                'complete': 'पूरा करें',
                'submit': 'जमा करें',
                'cancel': 'रद्द करें',
                'save': 'सहेजें',
                'loading': 'लोड हो रहा है...',
                'error': 'त्रुटि',
                'success': 'सफलता',
                'warning': 'चेतावनी'
            },
            ta: {
                // Navigation
                'title': 'ஸ்பேஸ்க்வெஸ்ட்',
                'tagline': 'கற்றுக்கொள்ளுங்கள், செயல்படுங்கள், கிரகத்தைக் காப்பாற்றுங்கள்!',
                'login': 'உள்நுழைக',
                'signup': 'பதிவு செய்க',
                'logout': 'வெளியேறு',
                
                // Achievers Page
                'our_achievers': 'எங்கள் சாதனையாளர்கள்',
                'champion_week': 'வாரத்தின் சாம்பியன்',
                'top_explorers': 'முதல் 10 காஸ்மிக் ஆய்வாளர்கள்',
                'honorable_mentions': 'மரியாதைக்குரிய குறிப்புகள்',
                'weekly_champions': 'வார சாம்பியன்கள்',
                'next_update': 'அடுத்த புதுப்பிப்பு',
                'weekly_update': 'வாராந்திர சாதனையாளர்கள் பலகை ஒவ்வொரு ஞாயிற்றுக்கிழமையும் நள்ளிரவில் தானாக புதுப்பிக்கப்படும்!',
                'complete_more': 'நட்சத்திரங்களுக்கு இடையே உங்கள் இடத்தை உறுதிசெய்ய மேலும் பணிகளையும் பணிகளையும் முடிக்கவும்!',
                'back_to_hub': 'ஹப்புக்குத் திரும்புங்கள்',
                
                // Game Hub
                'command_center': 'ஸ்பேஸ்க்வெஸ்ட் கட்டுப்பாட்டு மையம்',
                'choose_mission': 'உங்கள் பணியைத் தேர்ந்தெடுத்து பிரபஞ்சத்தை ஆராயுங்கள்!',
                'launch_mission': 'பணியைத் தொடங்கு',
                'start_quest': 'தேடலைத் தொடங்கு',
                'start_quiz': 'வினாடி வினாவைத் தொடங்கு',
                'view_leaderboard': 'முழு தரவரிசைப் பட்டியலைக் காண்க',
                'active_astronauts': 'செயலில் உள்ள விண்வெளி வீரர்கள்',
                'cosmic_points': 'இந்த வாரம் காஸ்மிக் புள்ளிகள்',
                'missions_available': 'கிடைக்கக்கூடிய பணிகள்',
                'weekly_tasks': 'வாராந்திர பணிகள்',
                'weekly_missions': 'வாராந்திர பணிகள்',
                'weekly_champions': 'வார சாம்பியன்கள்',
                'weekly_leaderboard': 'வாராந்திர சாம்பியன்கள் தரவரிசை',
                'difficulty_easy': 'எளிய',
                'difficulty_hard': 'கடினமான',
                'solar_explorer': 'சூரிய மண்டல ஆய்வாளர்',
                'solar_description': 'நமது சூரிய மண்டலத்தின் மூலம் பயணித்து கிரகங்கள், நிலவுகள் மற்றும் குறுங்கோள்கள் பற்றி அறிந்து கொள்ளுங்கள்!',
                'space_academy': 'விண்வெளி ஆய்வாளர் அகாடமி',
                'space_description': 'பிரபஞ்சம் வழியாக பயணம்! விண்வெளி பற்றி கற்றுக்கொள்ளும்போது சூரிய ஜுவாலைகளிலிருந்து பூமியைப் பாதுகாக்கவும்.',
                'space_quiz': 'விண்வெளி அறிவியல் வினாடி வினா',
                'quiz_description': 'உங்கள் வானியல் அறிவைச் சோதிக்கவும்! விண்வெளி மற்றும் அறிவியல் பற்றிய விரைவான கேள்விகள்.',
                'week_of': 'வாரத்தில்',
                'resets_in': 'மறுசீரமைக்கப்படுகிறது',
                'task_solar_flare': 'சோலார் ஃப்ளேர் விளையாட்டில் 2+ நிமிடங்கள் உயிர்வாழுங்கள்',
                'task_moon_journal': 'நிலவு கண்காணிப்பு பத்திரிகையை முடிக்கவும்',
                'task_space_chapters': 'அனைத்து 4 விண்வெளி கற்றல் அத்தியாயங்களிலும் தேர்ச்சி பெறுங்கள்',
                'task_visit_planets': 'சூரிய மண்டலத்தில் உள்ள அனைத்து 8 கிரகங்களையும் பார்வையிடுங்கள்',
                'task_capture_moons': '5 வெவ்வேறு நிலவுகளின் படங்களைப் பிடிக்கவும்',
                'task_quiz_score': 'கிரக அறிவியல் வினாடி வினாவில் 80%+ மதிப்பெண் பெறவும்',
                'rank_beginner': 'தொடக்கம்',
                
                // Auth
                'username': 'பயனர்பெயர் அல்லது மின்னஞ்சல்',
                'password': 'கடவுச்சொல்',
                'fullname': 'முழு பெயர்',
                'email': 'மின்னஞ்சல்',
                'confirm_password': 'கடவுச்சொல்லை உறுதிப்படுத்துக',
                'points': 'புள்ளிகள்',
                'level': 'நிலை',
                'rank': 'ரேங்க்',
                'play': 'விளையாடு',
                'continue': 'தொடர்க',
                'settings': 'அமைப்புகள்',
                'water': 'நீர் பாதுகாப்பு',
                'waste': 'கழிவு மேலாண்மை',
                'energy': 'புதுப்பிக்கத்தக்க ஆற்றல்',
                'climate': 'காலநிலை மாற்றம்',
                'start': 'தொடங்கு',
                'complete': 'முடிக்க',
                'submit': 'சமர்ப்பிக்க',
                'cancel': 'ரத்து செய்',
                'save': 'சேமிக்க',
                'loading': 'லோட் ஆகிறது...',
                'error': 'பிழை',
                'success': 'வெற்றி',
                'warning': 'எச்சரிக்கை'
            },
            te: {
                'title': 'ఈకోక్వెస్ట్',
                'tagline': 'నేర్చుకోండి, పని చేయండి, గ్రహాన్ని రక్షించండి!',
                'login': 'లాగిన్',
                'signup': 'సైన్ అప్',
                'logout': 'లాగ్అవుట్',
                'username': 'వాడుకరి పేరు లేదా ఇమెయిల్',
                'password': 'పాస్వర్డ్',
                'fullname': 'పూర్తి పేరు',
                'email': 'ఇమెయిల్',
                'confirm_password': 'పాస్వర్డ్ని నిర్ధారించండి',
                'points': 'పాయింట్లు',
                'level': 'స్థాయి',
                'rank': 'ర్యాంక్',
                'play': 'ఆడండి',
                'continue': 'కొనసాగించు',
                'settings': 'సెట్టింగులు',
                'water': 'నీటి సంరక్షణ',
                'waste': 'వేస్ట్ మేనేజ్మెంట్',
                'energy': 'రిన్యూవబుల్ ఎనర్జీ',
                'climate': 'వాతావరణ మార్పు',
                'start': 'ప్రారంభించు',
                'complete': 'పూర్తి చేయండి',
                'submit': 'సమర్పించండి',
                'cancel': 'రద్దు చేయండి',
                'save': 'సేవ్ చేయండి',
                'loading': 'లోడ్ అవుతోంది...',
                'error': 'లోపం',
                'success': 'విజయం',
                'warning': 'హెచ్చరిక'
            }
        };
    }

    setupLanguageSelector() {
        const selector = document.getElementById('languageSelect');
        if (selector) {
            selector.value = this.currentLang;
        }
    }

    setupLanguageChangeListener() {
        const selector = document.getElementById('languageSelect');
        if (selector) {
            selector.addEventListener('change', (e) => {
                this.setLanguage(e.target.value);
            });
        }
    }

    setLanguage(lang) {
        if (this.translations[lang]) {
            this.currentLang = lang;
            localStorage.setItem('spacequest-lang', lang);
            this.applyTranslations();
            
            // Dispatch custom event for language change
            window.dispatchEvent(new CustomEvent('languageChanged', {
                detail: { language: lang }
            }));
        }
    }

    applyTranslations() {
        // Support both data-lang (old) and data-i18n (new) attributes
        document.querySelectorAll('[data-lang], [data-i18n]').forEach(element => {
            const key = element.getAttribute('data-lang') || element.getAttribute('data-i18n');
            const translation = this.getTranslation(key);
            
            if (translation) {
                if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                    element.placeholder = translation;
                } else if (element.tagName === 'IMG') {
                    element.alt = translation;
                } else {
                    element.textContent = translation;
                }
            }
        });
    }

    getTranslation(key) {
        return this.translations[this.currentLang]?.[key] || 
               this.translations['en']?.[key] || 
               key;
    }

    translate(key, params = {}) {
        let translation = this.getTranslation(key);
        
        // Replace parameters like {name} with actual values
        Object.keys(params).forEach(param => {
            translation = translation.replace(`{${param}}`, params[param]);
        });
        
        return translation;
    }

    getCurrentLanguage() {
        return this.currentLang;
    }

    getAvailableLanguages() {
        return Object.keys(this.translations);
    }
    
    debug() {
        console.log('Current language:', this.currentLang);
        console.log('Available languages:', this.getAvailableLanguages());
        console.log('Translatable elements found:', document.querySelectorAll('[data-lang], [data-i18n]').length);
        
        // Show all translatable elements
        const elements = document.querySelectorAll('[data-lang], [data-i18n]');
        elements.forEach(el => {
            const key = el.getAttribute('data-lang') || el.getAttribute('data-i18n');
            const translation = this.getTranslation(key);
            console.log(`Element: ${el.tagName}, Key: ${key}, Current text: ${el.textContent}, Translation: ${translation || 'MISSING'}`);
        });
    }
}

// Initialize language manager on page load
document.addEventListener('DOMContentLoaded', () => {
    // Create global language manager instance
    window.languageManager = new LanguageManager();
});

document.addEventListener('DOMContentLoaded', function() {
    languageManager = new LanguageManager();
});