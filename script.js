/* =========================
   ACCORDION (About Page)
========================= */
const accordions = document.querySelectorAll('.accordion-item');
accordions.forEach(item => {
    item.addEventListener('click', () => {
        item.classList.toggle('active');
    });
});

/* =========================
   TABS (Services Page)
========================= */
function openTab(evt, tabName) {
    const tabContents = document.querySelectorAll('.tab-content');
    tabContents.forEach(tc => tc.style.display = 'none');
    const tabButtons = document.querySelectorAll('.tab-button');
    tabButtons.forEach(tb => tb.classList.remove('active'));
    document.getElementById(tabName).style.display = 'block';
    evt.currentTarget.classList.add('active');
}

/* =========================
   LIGHTBOX GALLERY
========================= */
const galleryImages = document.querySelectorAll('.gallery-img');
const lightbox = document.querySelector('.lightbox');
const lightboxImg = document.querySelector('.lightbox-img');
const closeBtn = document.querySelector('.close-lightbox');

galleryImages.forEach(img => {
    img.addEventListener('click', () => {
        lightbox.style.display = 'flex';
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
    });
});

closeBtn.addEventListener('click', () => {
    lightbox.style.display = 'none';
});

/* =========================
   DYNAMIC CONTENT (Load More)
========================= */
document.getElementById('loadMoreBtn')?.addEventListener('click', () => {
    const dynamicContent = document.getElementById('dynamicContent');
    const newCard = document.createElement('div');
    newCard.className = 'dynamic-card fade-in';
    newCard.textContent = 'New Programme Update: Community Tree Planting Event';
    dynamicContent.appendChild(newCard);
});

/* =========================
   SEARCH FUNCTIONALITY (Services Page)
========================= */
function searchServices() {
    const input = document.getElementById('searchInput').value.toLowerCase();
    const items = document.querySelectorAll('.service-item');
    items.forEach(item => {
        if(item.textContent.toLowerCase().includes(input)) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
}

/* =========================
   ENQUIRY FORM VALIDATION
========================= */
function validateEnquiry() {
    const name = document.getElementById('enquiryName').value;
    const email = document.getElementById('enquiryEmail').value;
    const phone = document.getElementById('enquiryPhone').value;
    const type = document.getElementById('enquiryType').value;

    if(!name || !email || !phone || !type) {
        alert('Please fill all fields');
        return false;
    }

    // Simple email and phone validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailPattern.test(email)) {
        alert('Please enter a valid email address.');
        return false;
    }
    if(!/^\d{10}$/.test(phone)) {
        alert('Please enter a 10-digit phone number.');
        return false;
    }

    alert(`Thank you ${name}, your ${type} enquiry has been received.`);
    return false; // prevent actual submission for demo
}

/* =========================
   CONTACT FORM VALIDATION
========================= */
function validateContact() {
    const name = document.getElementById('contactName').value;
    const email = document.getElementById('contactEmail').value;
    const subject = document.getElementById('contactSubject').value;
    const message = document.getElementById('contactMessage').value;

    if(!name || !email || !subject || !message) {
        alert('All fields are required.');
        return false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailPattern.test(email)) {
        alert('Please enter a valid email address.');
        return false;
    }

    alert('Thank you for contacting Maruma Foundation. We will respond shortly.');
    return false; // prevent actual submission for demo
}

/* =========================
   STICKY NAVIGATION
========================= */
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    header.classList.toggle('sticky', window.scrollY > 50);
});

/* =========================
   LEAFLET MAP (Home Page)
========================= */
function loadMap() {
    const mapElement = document.getElementById('map');
    if(mapElement) {
        const map = L.map('map').setView([-26.2041, 28.0473], 13); // Johannesburg coordinates
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors'
        }).addTo(map);
        L.marker([-26.2041, 28.0473]).addTo(map)
          .bindPopup('Maruma Foundation HQ')
          .openPopup();
    }
}

/* =========================
   SCROLL ANIMATIONS
========================= */
window.addEventListener('scroll', () => {
    const dynamicCards = document.querySelectorAll('.dynamic-card');
    dynamicCards.forEach(card => {
        const rect = card.getBoundingClientRect();
        if(rect.top < window.innerHeight - 50) {
            card.classList.add('fade-in');
        }
    });
});


