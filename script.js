// ============================================
// მიმართულებების მონაცემები (მოდალისა და შენახვისთვის)
// ============================================
const destinationsData = {
    paris: {
        title: 'პარიზი',
        country: 'საფრანგეთი',
        bestTime: 'აპრილი – ივნისი',
        duration: '4–5 დღე',
        mood: 'ხელოვნება & რომანტიკა',
        image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1000&q=80',
        description:
            'პარიზი ქალაქია, რომელიც ნებისმიერ სეზონზე სხვადასხვა ისტორიას ჰყვება. გაისეირნე სენის ნაპირებზე, აღმოაჩინე მონმარტრის მხატვრების უბანი, ეწვიე ლუვრსა და ორსეს მუზეუმს და დაასრულე დღე კრუასანითა და ყავით პატარა ფრანგულ ბისტროში.',
        tips: 'საუკეთესო ხედისთვის ეწვიე ტროკადეროს მოედანს გამთენიისას, სანამ ქალაქი გაიღვიძებს.'
    },
    rome: {
        title: 'რომი',
        country: 'იტალია',
        bestTime: 'მაისი & სექტემბერი',
        duration: '3–4 დღე',
        mood: 'ისტორია & გასტრონომია',
        image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1000&q=80',
        description:
            'რომი ცოცხალი მუზეუმია, სადაც ყოველ ნაბიჯზე ათასწლოვან არქიტექტურას შეხვდები. კოლიზეუმის დიდებულებიდან დაწყებული ტრასტევერეს თბილი, ფერადი ქუჩებით დამთავრებული — ეს ქალაქი განსაკუთრებული ენერგიით გავსებს.',
        tips: 'საღამოს აუცილებლად გაისეირნე ტრევის შადრევანთან და დააგემოვნე ტრადიციული რომაული პასტა.'
    },
    bali: {
        title: 'ბალი',
        country: 'ინდონეზია',
        bestTime: 'აპრილი – ოქტომბერი',
        duration: '7–10 დღე',
        mood: 'ბუნება & სიმშვიდე',
        image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1000&q=80',
        description:
            'ბალი ტროპიკული სამოთხეა, სადაც უბუდის მწვანე ბრინჯის ტერასები, ჩანჩქერები და ინდოეთის ოკეანის სანაპიროები ერთმანეთს ერწყმის. იდეალურია როგორც დასვენებისთვის, ისე ახალი თავგადასავლების საძიებლად.',
        tips: 'დაუთმე რამდენიმე დღე უბუდს ბუნებისა და ტაძრებისთვის, ხოლო დარჩენილი დრო — ულუვატუს სანაპიროებს.'
    }
};

// ============================================
// 1. ნავიგაცია (სქროლი & მობილური მენიუ)
// ============================================
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const links = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

links.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        links.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
    });
});

// ============================================
// 2. სქროლის ანიმაციები (Intersection Observer)
// ============================================
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    },
    { threshold: 0.14 }
);

revealElements.forEach(el => revealObserver.observe(el));

// ============================================
// 3. მიმართულებების ფილტრი
// ============================================
const filterButtons = document.querySelectorAll('.filter-btn');
const destCards = document.querySelectorAll('.dest-card');

filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        destCards.forEach(card => {
            const category = card.getAttribute('data-category');
            if (filter === 'all' || category === filter) {
                card.classList.remove('hidden');
            } else {
                card.classList.add('hidden');
            }
        });
    });
});

// ============================================
// 4. დეტალური მოდალის ფანჯარა
// ============================================
const destModal = document.getElementById('destModal');
const modalBody = document.getElementById('modalBody');
const closeModalBtn = document.getElementById('closeModalBtn');
const openModalButtons = document.querySelectorAll('[data-modal]');

function openDestinationModal(id) {
    const data = destinationsData[id];
    if (!data) return;

    modalBody.innerHTML = `
        <div class="modal-img">
            <img src="${data.image}" alt="${data.title}">
        </div>
        <div class="modal-text">
            <span class="section-tag">${data.country}</span>
            <h3>${data.title}</h3>
            <p>${data.description}</p>
            <div class="modal-highlights">
                <div class="highlight-box">
                    <span>საუკეთესო დრო</span>
                    <strong>${data.bestTime}</strong>
                </div>
                <div class="highlight-box">
                    <span>ხანგრძლივობა</span>
                    <strong>${data.duration}</strong>
                </div>
                <div class="highlight-box">
                    <span>განწყობა</span>
                    <strong>${data.mood}</strong>
                </div>
            </div>
            <p><strong>რჩევა:</strong> ${data.tips}</p>
            <br>
            <a href="#contact" class="btn btn-primary" onclick="closeModal()">დაგეგმე ეს მოგზაურობა</a>
        </div>
    `;

    destModal.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    destModal.classList.remove('open');
    document.body.style.overflow = '';
}

openModalButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        openDestinationModal(btn.getAttribute('data-modal'));
    });
});

closeModalBtn.addEventListener('click', closeModal);
destModal.addEventListener('click', (e) => {
    if (e.target === destModal) closeModal();
});

// ============================================
// 5. შენახული მიმართულებები (localStorage)
// ============================================
let savedItems = JSON.parse(localStorage.getItem('elsewhereSaved')) || [];

const savedCount = document.getElementById('savedCount');
const savedDrawer = document.getElementById('savedDrawer');
const openSavedBtn = document.getElementById('openSavedBtn');
const closeDrawerBtn = document.getElementById('closeDrawerBtn');
const savedList = document.getElementById('savedList');
const bookmarkButtons = document.querySelectorAll('.bookmark-btn');

function updateSavedUI() {
    savedCount.textContent = savedItems.length;

    bookmarkButtons.forEach(btn => {
        const id = btn.getAttribute('data-save');
        btn.classList.toggle('saved', savedItems.includes(id));
    });

    if (savedItems.length === 0) {
        savedList.innerHTML = `<p style="color:#526478;">ჯერ არცერთი მიმართულება არ გაქვს შენახული. დააჭირე სანიშნეს სასურველ ქალაქზე.</p>`;
        return;
    }

    savedList.innerHTML = savedItems.map(id => {
        const item = destinationsData[id];
        return `
            <div class="saved-item">
                <img src="${item.image}" alt="${item.title}">
                <div>
                    <h5>${item.title}</h5>
                    <small style="color:#526478;">${item.country}</small>
                </div>
                <button onclick="removeSaved('${id}')">წაშლა</button>
            </div>
        `;
    }).join('');
}

function removeSaved(id) {
    savedItems = savedItems.filter(item => item !== id);
    localStorage.setItem('elsewhereSaved', JSON.stringify(savedItems));
    updateSavedUI();
}

bookmarkButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-save');
        if (savedItems.includes(id)) {
            savedItems = savedItems.filter(item => item !== id);
        } else {
            savedItems.push(id);
        }
        localStorage.setItem('elsewhereSaved', JSON.stringify(savedItems));
        updateSavedUI();
    });
});

openSavedBtn.addEventListener('click', () => savedDrawer.classList.add('open'));
closeDrawerBtn.addEventListener('click', () => savedDrawer.classList.remove('open'));
savedDrawer.addEventListener('click', (e) => {
    if (e.target === savedDrawer) savedDrawer.classList.remove('open');
});

updateSavedUI();

// ============================================
// 6. საკონტაქტო ფორმა
// ============================================
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const destination = document.getElementById('destinationSelect').value;

    formStatus.textContent = `მადლობა, ${name}! შენი შეტყობინება (${destination}) წარმატებით გაიგზავნა.`;
    formStatus.className = 'form-status success';
    contactForm.reset();

    setTimeout(() => {
        formStatus.textContent = '';
    }, 5000);
});