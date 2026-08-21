// 1. डार्क/लाइट मोड टॉगल लॉजिक
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    if (currentTheme === 'dark') {
        document.documentElement.removeAttribute('data-theme');
        themeToggle.innerText = "🌙 Dark";
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeToggle.innerText = "☀️ Light";
    }
});

// 2. कांटेक्ट फॉर्म सबमिशन अलर्ट लॉजिक
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', (event) => {
    event.preventDefault(); // पेज को रीलोड होने से रोकना
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    
    // स्क्रीन पर लाइव और प्यारा सा अलर्ट दिखाना
    alert(`Thank you, ${name}! Your message has been received. MD Kaisar will contact you soon at ${email}.`);
    
    contactForm.reset(); // फॉर्म को खाली करना
});
