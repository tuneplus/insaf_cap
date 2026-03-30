// Kun/Tun rejimini almashtirish
function toggleTheme() {
    const body = document.body;
    if (body.classList.contains('light-mode')) {
        body.classList.replace('light-mode', 'dark-mode');
        localStorage.setItem('theme', 'dark-mode');
    } else {
        body.classList.replace('dark-mode', 'light-mode');
        localStorage.setItem('theme', 'light-mode');
    }
}

// Sahifa yuklanganda oxirgi rejimni eslab qolish
window.onload = () => {
    const savedTheme = localStorage.getItem('theme') || 'light-mode';
    document.body.classList.add(savedTheme);
};

function buyNow(productName) {
    const message = `Assalomu alaykum! Men "${productName}" modelini sotib olmoqchiman.`;
    window.open(`https://t.me/nurbekinf?text=${encodeURIComponent(message)}`, '_blank');
}

function openInstagram() {
    window.open("https://www.instagram.com/insaf_cap", '_blank');
}

function scrollToKatalog() {
    document.getElementById('katalog').scrollIntoView({ behavior: 'smooth' });
}