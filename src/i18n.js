import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Translations
const resources = {
    en: {
        translation: {
            "Welcome to KADAMBAVANAM": "Welcome to KADAMBAVANAM",
            "Learn and manage waste responsibly.": "Learn and manage waste responsibly.",
            "Sign in with Google": "Sign in with Google",
            "Sign in with Phone": "Sign in with Phone",
            "Sign in with Email": "Sign in with Email",
            "Email address": "Email address",
            "Password": "Password",
            "Phone Number": "Phone Number",
            "Authenticating...": "Authenticating...",
            "Sign In": "Sign In",
            "Back to options": "Back to options"
        }
    },
    ta: {
        translation: {
            "Welcome to KADAMBAVANAM": "கதம்பவனத்திற்கு வரவேற்கிறோம்",
            "Learn and manage waste responsibly.": "கழிவுகளை பொறுப்புடன் நிர்வகிக்க கற்றுக்கொள்ளுங்கள்.",
            "Sign in with Google": "Google மூலம் உள்நுழைக",
            "Sign in with Phone": "தொலைபேசி மூலம் உள்நுழைக",
            "Sign in with Email": "மின்னஞ்சல் மூலம் உள்நுழைக",
            "Email address": "மின்னஞ்சல் முகவரி",
            "Password": "கடவுச்சொல்",
            "Phone Number": "தொலைபேசி எண்",
            "Authenticating...": "சரிபார்க்கிறது...",
            "Sign In": "உள்நுழைக",
            "Back to options": "விருப்பங்களுக்குத் திரும்பு"
        }
    }
};

i18n
    .use(initReactI18next) // passes i18n down to react-i18next
    .init({
        resources,
        lng: "en", // default language
        fallbackLng: "en",
        interpolation: {
            escapeValue: false // react already safes from xss
        }
    });

export default i18n;
