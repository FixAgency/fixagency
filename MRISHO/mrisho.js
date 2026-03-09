
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.service-card, .project-card, .section').forEach(el => {
        observer.observe(el);
    });
});


const scrollToTopBtn = document.createElement('button');
scrollToTopBtn.id = 'scrollToTopBtn';
scrollToTopBtn.className = 'scroll-to-top';
scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollToTopBtn.style.display = 'none';
document.body.appendChild(scrollToTopBtn);

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollToTopBtn.style.display = 'block';
    } else {
        scrollToTopBtn.style.display = 'none';
    }
});

scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});


class FormValidator {
    constructor(formId) {
        this.form = document.getElementById(formId);
        this.errors = {};
    }

    validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    validateName(name) {
        return name.trim().length >= 2;
    }

    validateMessage(message) {
        return message.trim().length >= 10;
    }

    validate() {
        this.errors = {};

        const name = document.getElementById('name')?.value || '';
        const email = document.getElementById('email')?.value || '';
        const message = document.getElementById('message')?.value || '';

        if (!this.validateName(name)) {
            this.errors.name = 'Name must be at least 2 characters';
        }

        if (!this.validateEmail(email)) {
            this.errors.email = 'Please enter a valid email address';
        }

        if (!this.validateMessage(message)) {
            this.errors.message = 'Message must be at least 10 characters';
        }

        return Object.keys(this.errors).length === 0;
    }

    getErrors() {
        return this.errors;
    }
}


class AnalyticsTracker {
    constructor() {
        this.events = [];
    }

    trackEvent(category, action, label) {
        const event = {
            category,
            action,
            label,
            timestamp: new Date().toISOString()
        };
        this.events.push(event);
        console.log('Event tracked:', event);
    }

    trackPageView(pageName) {
        this.trackEvent('pageview', 'view', pageName);
    }

    trackFormSubmission(formName) {
        this.trackEvent('form', 'submit', formName);
    }

    trackButtonClick(buttonName) {
        this.trackEvent('button', 'click', buttonName);
    }

    getEvents() {
        return this.events;
    }
}

const analytics = new AnalyticsTracker();


function initServiceSearch() {
    const searchContainer = document.createElement('div');
    searchContainer.className = 'service-search';
    searchContainer.innerHTML = `
        <input type="text" id="serviceSearchInput" placeholder="Search services..." class="search-input">
    `;

    const servicesSection = document.getElementById('services');
    if (servicesSection) {
        servicesSection.querySelector('.section-title').insertAdjacentElement('afterend', searchContainer);
    }

    const searchInput = document.getElementById('serviceSearchInput');
    if (searchInput) {
        searchInput.addEventListener('keyup', filterServices);
    }
}

function filterServices(e) {
    const searchTerm = e.target.value.toLowerCase();
    const serviceCards = document.querySelectorAll('.service-card');

    serviceCards.forEach(card => {
        const title = card.querySelector('h3').textContent.toLowerCase();
        const description = card.querySelector('p').textContent.toLowerCase();

        if (title.includes(searchTerm) || description.includes(searchTerm)) {
            card.style.display = 'block';
            card.classList.add('fade-in');
        } else {
            card.style.display = 'none';
        }
    });
}


class DarkModeToggle {
    constructor() {
        this.isDarkMode = localStorage.getItem('darkMode') === 'true';
        this.initToggle();
        this.applyMode();
    }

    initToggle() {
        const toggle = document.createElement('button');
        toggle.id = 'darkModeToggle';
        toggle.className = 'dark-mode-toggle';
        toggle.innerHTML = '<i class="fas fa-moon"></i>';
        toggle.addEventListener('click', () => this.toggle());
        document.body.appendChild(toggle);
    }

    toggle() {
        this.isDarkMode = !this.isDarkMode;
        localStorage.setItem('darkMode', this.isDarkMode);
        this.applyMode();
    }

    applyMode() {
        if (this.isDarkMode) {
            document.body.classList.add('dark-mode');
        } else {
            document.body.classList.remove('dark-mode');
        }
    }
}

const darkMode = new DarkModeToggle();

class ProjectModal {
    constructor() {
        this.createModal();
        this.attachListeners();
    }

    createModal() {
        const modal = document.createElement('div');
        modal.id = 'projectModal';
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                <span class="close">&times;</span>
                <h2 id="modalTitle"></h2>
                <img id="modalImage" src="" alt="">
                <p id="modalDescription"></p>
                <div id="modalTags" class="modal-tags"></div>
            </div>
        `;
        document.body.appendChild(modal);
        this.modal = modal;
    }

    attachListeners() {
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('project-card')) {
                const title = e.target.querySelector('h3').textContent;
                const description = e.target.querySelector('p').textContent;
                const image = e.target.querySelector('img')?.src || '';
                const tags = Array.from(e.target.querySelectorAll('.project-tag')).map(tag => tag.textContent);
                this.open({ title, description, image, tags });

            }
        });

        const closeBtn = this.modal.querySelector('.close');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => this.close());
        }

        window.addEventListener('click', (e) => {
            if (e.target === this.modal) {
                this.close();
            }
        });
    }

    open(project) {
        document.getElementById('modalTitle').textContent = project.title;
        document.getElementById('modalImage').src = project.image;
        document.getElementById('modalDescription').textContent = project.description;

        const tagsContainer = document.getElementById('modalTags');
        tagsContainer.innerHTML = project.tags
            .map(tag => `<span class="project-tag">${tag}</span>`)
            .join('');

        this.modal.style.display = 'block';
    }

    close() {
        this.modal.style.display = 'none';
    }
}

const projectModal = new ProjectModal();

class PerformanceMonitor {
    constructor() {
        this.metrics = {};
    }

    recordMetric(name, value) {
        this.metrics[name] = value;
        console.log(`Performance: ${name} = ${value}ms`);
    }

    measureFunction(fn, fnName) {
        const start = performance.now();
        fn();
        const end = performance.now();
        this.recordMetric(fnName, end - start);
    }

    getMetrics() {
        return this.metrics;
    }
}

const perfMonitor = new PerformanceMonitor();

class StorageManager {
    static saveFormData(formId, data) {
        localStorage.setItem(`form_${formId}`, JSON.stringify(data));
    }

    static getFormData(formId) {
        const data = localStorage.getItem(`form_${formId}`);
        return data ? JSON.parse(data) : null;
    }

    static clearFormData(formId) {
        localStorage.removeItem(`form_${formId}`);
    }

    static saveUserPreferences(preferences) {
        localStorage.setItem('userPreferences', JSON.stringify(preferences));
    }

    static getUserPreferences() {
        const prefs = localStorage.getItem('userPreferences');
        return prefs ? JSON.parse(prefs) : {};
    }
}

document.addEventListener('DOMContentLoaded', () => {
    initServiceSearch();
    analytics.trackPageView('home');
    
    document.querySelectorAll('button, a').forEach(el => {
        el.addEventListener('click', () => {
            analytics.trackButtonClick(el.textContent.trim());
        });
    });
});