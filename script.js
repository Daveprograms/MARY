const compliments = [
    { de: "Du bist die Art von Frau, die die Welt für immer verändert, einfach durch ihre Existenz.", en: "You are the kind of woman who changes the world forever, just by existing." },
    { de: "Deine Liebe und Fürsorge haben die Fähigkeit, alle Dunkelheit zu erhellen.", en: "Your love and care have the ability to light up any darkness." },
    { de: "Mit dir wird jeder Moment zu einem besonderen, unvergesslichen Augenblick.", en: "With you, every moment becomes a special, unforgettable moment." },
    { de: "Du inspirierst mich nicht nur durch das, was du tust, sondern durch das, was du bist.", en: "You inspire me not only by what you do, but by who you are." },
    { de: "Du hast eine einzigartige Gabe, Menschen um dich herum zu heilen, einfach durch deine Nähe.", en: "You have a unique gift to heal the people around you, just by being near." },
    { de: "Deine Authentizität ist ein seltener Schatz in einer Welt, die oft so oberflächlich ist.", en: "Your authenticity is a rare treasure in a world that is often so superficial." },
    { de: "Du schaffst es, selbst in den schwierigsten Zeiten Licht zu finden und weiterzugeben.", en: "You manage to find light in even the hardest of times, and share it with others." },
    { de: "Die Wärme in deinem Blick erinnert mich daran, dass es noch wahre Liebe auf dieser Welt gibt.", en: "The warmth in your gaze reminds me that true love still exists in this world." },
    { de: "Dein Lächeln ist wie ein Sonnenstrahl, der alle Ängste und Zweifel vertreibt.", en: "Your smile is like a ray of sunshine, driving away all fears and doubts." },
    { de: "Jeder Moment mit dir ist wie ein Geschenk, das ich nie wieder vergessen möchte.", en: "Every moment with you is like a gift I never want to forget." },
    { de: "Du bist nicht nur schön, du bist ein lebendiges Beispiel für Stärke, Anmut und Liebe.", en: "You are not only beautiful, you are a living example of strength, grace, and love." },
    { de: "Deine Seele ist wie ein Magnet für das Gute und für all das Schöne, das das Leben zu bieten hat.", en: "Your soul is like a magnet for all that is good and all the beauty life has to offer." },
    { de: "In deiner Nähe fühlt sich die Welt einfach besser an.", en: "In your presence, the world just feels better." },
    { de: "Du bist der Grund, warum ich an wahre Magie und Wunder glaube.", en: "You are the reason I believe in true magic and miracles." },
    { de: "Es gibt keinen anderen Menschen, der auf diese Weise den Raum erhellen kann wie du.", en: "There is no one else who can light up a room the way you do." },
    { de: "Deine sanfte Stärke zeigt sich in allem, was du tust, und motiviert mich jeden Tag.", en: "Your gentle strength shows in everything you do and motivates me every day." },
    { de: "Dein Herz schlägt für das Gute, und das spürt man in jedem Wort, das du sprichst.", en: "Your heart beats for the good, and you can feel that in every word you speak." },
    { de: "Deine Träume sind wie Sterne, die den Weg für alle um dich herum erleuchten.", en: "Your dreams are like stars that light the way for everyone around you." },
    { de: "Mit dir wird der gewöhnlichste Tag zu einem wunderschönen Abenteuer.", en: "With you, even the most ordinary day becomes a beautiful adventure." },
    { de: "Du hast die seltene Fähigkeit, selbst den stärksten Sturm in einen ruhigen Ozean zu verwandeln.", en: "You have the rare ability to turn even the fiercest storm into a calm ocean." }
];

const langToggle = document.getElementById('lang-toggle');
const complimentText = document.getElementById('compliment-text');
const nextBtn = document.getElementById('next-compliment');
const sendLoveBtn = document.getElementById('send-love');
const loveNotification = document.getElementById('love-notification');

// Title handling
const titles = {
    de: "Für Mary",
    en: "For Mary"
};

// Language Persistence
let currentLang = localStorage.getItem('siteLang') || 'de';
applyLanguage(currentLang);

langToggle.addEventListener('click', () => {
    currentLang = currentLang === 'de' ? 'en' : 'de';
    applyLanguage(currentLang);
});

function applyLanguage(lang) {
    document.documentElement.setAttribute('lang', lang);
    localStorage.setItem('siteLang', lang);
    document.title = titles[lang];
}

const closeOverlayBtn = document.getElementById('close-overlay');
const finalOverlay = document.getElementById('final-message-overlay');
const showMessageBtn = document.getElementById('show-message');

closeOverlayBtn.addEventListener('click', () => {
    finalOverlay.classList.add('hidden');
});

showMessageBtn.addEventListener('click', () => {
    finalOverlay.classList.remove('hidden');
});

// Button Click Logic
nextBtn.addEventListener('click', () => {
    complimentText.style.opacity = '0';
    setTimeout(() => {
        showRandomCompliment();
        complimentText.style.opacity = '1';
    }, 300);
});

sendLoveBtn.addEventListener('click', () => {
    loveNotification.classList.remove('hidden');
    setTimeout(() => {
        loveNotification.classList.add('hidden');
    }, 3000);
});

function showRandomCompliment() {
    const randomIndex = Math.floor(Math.random() * compliments.length);
    const comp = compliments[randomIndex];

    complimentText.innerHTML = `
        <span class="de">${comp.de}</span>
        <span class="en">${comp.en}</span>
    `;
}
