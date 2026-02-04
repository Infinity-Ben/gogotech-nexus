// ===== GogoTech Nexus - Main Company Script =====

class GogoTechNexus {
    constructor() {
        this.currentSection = 'home';
        this.userData = {};
        this.projects = [];
        this.team = [];
        this.donations = [];
        this.investments = [];
        
        this.init();
    }
    
    async init() {
        console.log('🚀 Initializing GogoTech Nexus...');
        
        // Load saved data
        this.loadUserData();
        
        // Initialize components
        this.initPreloader();
        this.initNavigation();
        this.initTheme();
        this.initForms();
        this.initAnimations();
        this.initCharts();
        this.initPortfolio();
        
        // Load external data
        await this.loadCompanyData();
        
        // Set current year
        document.getElementById('currentYear').textContent = new Date().getFullYear();
        
        console.log('✅ GogoTech Nexus initialized successfully!');
    }
    
    initPreloader() {
        const preloader = document.getElementById('preloader');
        
        // Simulate loading progress
        let progress = 0;
        const progressBar = document.querySelector('.progress-bar');
        const loadingInterval = setInterval(() => {
            progress += Math.random() * 20;
            if (progress > 100) progress = 100;
            progressBar.style.width = `${progress}%`;
            
            if (progress >= 100) {
                clearInterval(loadingInterval);
                setTimeout(() => {
                    preloader.classList.add('fade-out');
                    setTimeout(() => {
                        preloader.style.display = 'none';
                    }, 500);
                }, 500);
            }
        }, 200);
    }
    
    initNavigation() {
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const navMenu = document.querySelector('.nav-menu');
        const navItems = document.querySelectorAll('.nav-item');
        
        // Mobile menu toggle
        if (mobileMenuBtn) {
            mobileMenuBtn.addEventListener('click', () => {
                navMenu.classList.toggle('active');
                mobileMenuBtn.innerHTML = navMenu.classList.contains('active') 
                    ? '<i class="fas fa-times"></i>' 
                    : '<i class="fas fa-bars"></i>';
            });
        }
        
        // Smooth scroll for navigation
        navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = item.getAttribute('href');
                
                // Update active state
                navItems.forEach(nav => nav.classList.remove('active'));
                item.classList.add('active');
                
                // Close mobile menu if open
                if (navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
                }
                
                // Scroll to section
                if (targetId.startsWith('#')) {
                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        window.scrollTo({
                            top: targetElement.offsetTop - 80,
                            behavior: 'smooth'
                        });
                    }
                } else {
                    // Handle page navigation
                    window.location.href = targetId;
                }
            });
        });
        
        // Update active nav on scroll
        window.addEventListener('scroll', () => {
            const sections = document.querySelectorAll('section[id]');
            const scrollPos = window.scrollY + 100;
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                const sectionId = section.getAttribute('id');
                
                if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                    navItems.forEach(item => {
                        item.classList.remove('active');
                        if (item.getAttribute('href') === `#${sectionId}`) {
                            item.classList.add('active');
                        }
                    });
                }
            });
        });
    }
    
    initTheme() {
        const savedTheme = localStorage.getItem('gtn-theme') || 'dark';
        document.body.setAttribute('data-theme', savedTheme);
        
        // Theme toggle button
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => {
                const currentTheme = document.body.getAttribute('data-theme');
                const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
                
                document.body.setAttribute('data-theme', newTheme);
                localStorage.setItem('gtn-theme', newTheme);
                
                // Update Three.js scene theme if available
                if (window.threeScene) {
                    window.threeScene.changeTheme(newTheme);
                }
                
                this.showToast(`Switched to ${newTheme} mode`, 'success');
            });
        }
    }
    
    initForms() {
        // Contact form
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            contactForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                
                const formData = {
                    name: document.getElementById('name').value,
                    email: document.getElementById('email').value,
                    company: document.getElementById('company').value,
                    service: document.getElementById('service').value,
                    message: document.getElementById('message').value,
                    budget: document.getElementById('budget').value,
                    timestamp: new Date().toISOString(),
                    status: 'new'
                };
                
                // Save to local storage
                let messages = JSON.parse(localStorage.getItem('gtn-messages') || '[]');
                messages.push(formData);
                localStorage.setItem('gtn-messages', JSON.stringify(messages));
                
                // Send email notification (simulated)
                await this.sendEmailNotification(formData);
                
                // Show success message
                this.showToast('Message sent successfully! We\'ll contact you soon.', 'success');
                
                // Reset form
                contactForm.reset();
                
                // Log to console (in production, send to backend)
                console.log('New contact submission:', formData);
            });
        }
        
        // Newsletter form
        const newsletterForms = document.querySelectorAll('.newsletter-form');
        newsletterForms.forEach(form => {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const email = form.querySelector('input[type="email"]').value;
                
                // Save subscription
                let subscribers = JSON.parse(localStorage.getItem('gtn-subscribers') || '[]');
                if (!subscribers.includes(email)) {
                    subscribers.push(email);
                    localStorage.setItem('gtn-subscribers', JSON.stringify(subscribers));
                    this.showToast('Thanks for subscribing!', 'success');
                    form.reset();
                } else {
                    this.showToast('You\'re already subscribed!', 'info');
                }
            });
        });
    }
    
    async sendEmailNotification(formData) {
        // In production, this would connect to a backend service
        // For now, we'll simulate the API call
        return new Promise(resolve => {
            setTimeout(() => {
                console.log('📧 Email notification sent:', formData);
                resolve(true);
            }, 1000);
        });
    }
    
    initAnimations() {
        // Animate counters
        const counters = document.querySelectorAll('[data-count]');
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-count'));
            const duration = 2000;
            const increment = target / (duration / 16);
            let current = 0;
            
            const animateCounter = () => {
                current += increment;
                if (current < target) {
                    counter.textContent = Math.round(current);
                    requestAnimationFrame(animateCounter);
                } else {
                    counter.textContent = target;
                }
            };
            
            // Start animation when element is in viewport
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        animateCounter();
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.5 });
            
            observer.observe(counter);
        });
        
        // Add hover effects to cards
        const cards = document.querySelectorAll('.card, .vision-card, .service-card, .product-card');
        cards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-10px)';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0)';
            });
        });
    }
    
    initCharts() {
        // Growth chart
        const growthCtx = document.getElementById('growthChart');
        if (growthCtx) {
            new Chart(growthCtx.getContext('2d'), {
                type: 'line',
                data: {
                    labels: ['2022', '2023', '2024', '2025', '2026'],
                    datasets: [{
                        label: 'Revenue (KES)',
                        data: [50000, 150000, 500000, 1500000, 5000000],
                        borderColor: '#0066ff',
                        backgroundColor: 'rgba(0, 102, 255, 0.1)',
                        tension: 0.4,
                        fill: true
                    }, {
                        label: 'Clients',
                        data: [5, 15, 50, 150, 500],
                        borderColor: '#7b61ff',
                        backgroundColor: 'rgba(123, 97, 255, 0.1)',
                        tension: 0.4,
                        fill: true
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            labels: {
                                color: '#b0b0d0'
                            }
                        }
                    },
                    scales: {
                        x: {
                            grid: {
                                color: 'rgba(255, 255, 255, 0.1)'
                            },
                            ticks: {
                                color: '#b0b0d0'
                            }
                        },
                        y: {
                            grid: {
                                color: 'rgba(255, 255, 255, 0.1)'
                            },
                            ticks: {
                                color: '#b0b0d0'
                            }
                        }
                    }
                }
            });
        }
    }
    
    async initPortfolio() {
        const portfolioGrid = document.querySelector('.portfolio-grid');
        if (!portfolioGrid) return;
        
        // Load portfolio data
        const portfolioData = await this.loadPortfolioData();
        
        // Render portfolio items
        portfolioGrid.innerHTML = portfolioData.map(project => `
            <div class="portfolio-item" onclick="gtn.openProjectModal('${project.id}')">
                <div class="portfolio-image" style="background: ${project.gradient || 'var(--gradient-primary)'}">
                    <div class="portfolio-status">${project.status}</div>
                </div>
                <div class="portfolio-content">
                    <h3>${project.title}</h3>
                    <p>${project.description}</p>
                    <div class="portfolio-tags">
                        ${project.tags.map(tag => `<span>${tag}</span>`).join('')}
                    </div>
                    <div class="portfolio-actions">
                        <button class="btn-primary" onclick="event.stopPropagation(); gtn.viewProjectDemo('${project.id}')">
                            <i class="fas fa-eye"></i> Demo
                        </button>
                        <button class="btn-secondary" onclick="event.stopPropagation(); gtn.viewProjectDetails('${project.id}')">
                            <i class="fas fa-info-circle"></i> Details
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    async loadCompanyData() {
        try {
            // In production, this would fetch from an API
            const response = await fetch('company-data.js');
            const data = await response.json();
            
            this.projects = data.projects || [];
            this.team = data.team || [];
            this.services = data.services || [];
            this.products = data.products || [];
            
            console.log('📊 Loaded company data:', data);
        } catch (error) {
            console.error('Error loading company data:', error);
            // Load fallback data
            this.loadFallbackData();
        }
    }
    
    loadFallbackData() {
        this.projects = [
            {
                id: 'wifi-system',
                title: 'GogoTech Wi-Fi System',
                description: 'Voucher-based internet access solution for businesses',
                status: 'Live',
                tags: ['Wi-Fi', 'Firebase', 'M-Pesa'],
                gradient: 'linear-gradient(135deg, #0066ff, #00d4ff)'
            },
            {
                id: 'student-management',
                title: 'Student Management System',
                description: 'Complete student records and grading system',
                status: 'Completed',
                tags: ['Java', 'MySQL', 'JavaFX'],
                gradient: 'linear-gradient(135deg, #7b61ff, #a991ff)'
            }
        ];
    }
    
    openProjectModal(projectId) {
        const project = this.projects.find(p => p.id === projectId);
        if (!project) return;
        
        const modal = document.getElementById('projectModal');
        const content = document.getElementById('projectModalContent');
        
        content.innerHTML = `
            <h2>${project.title}</h2>
            <div class="project-meta">
                <span class="project-status">${project.status}</span>
                <span class="project-date">${project.date || 'Ongoing'}</span>
            </div>
            
            <div class="project-description">
                <p>${project.fullDescription || project.description}</p>
                
                ${project.features ? `
                    <h3>Key Features</h3>
                    <ul>
                        ${project.features.map(feature => `<li>${feature}</li>`).join('')}
                    </ul>
                ` : ''}
                
                ${project.technologies ? `
                    <h3>Technologies Used</h3>
                    <div class="tech-stack">
                        ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                    </div>
                ` : ''}
            </div>
            
            <div class="project-actions">
                <button class="btn-primary" onclick="gtn.viewProjectDemo('${project.id}')">
                    <i class="fas fa-play"></i> Live Demo
                </button>
                <button class="btn-secondary" onclick="gtn.closeModal('projectModal')">
                    <i class="fas fa-times"></i> Close
                </button>
            </div>
        `;
        
        modal.style.display = 'flex';
        setTimeout(() => {
            modal.style.opacity = '1';
        }, 10);
    }
    
    closeModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.style.opacity = '0';
            setTimeout(() => {
                modal.style.display = 'none';
            }, 300);
        }
    }
    
    viewProjectDemo(projectId) {
        const project = this.projects.find(p => p.id === projectId);
        if (project && project.demoUrl) {
            window.open(project.demoUrl, '_blank');
        } else {
            this.showToast('Demo not available yet', 'info');
        }
    }
    
    viewProjectDetails(projectId) {
        // Navigate to project details page
        window.location.href = `projects.html?id=${projectId}`;
    }
    
    showToast(message, type = 'info') {
        const toast = document.getElementById('successToast');
        if (!toast) return;
        
        // Update toast content
        const icon = toast.querySelector('i');
        const text = toast.querySelector('span');
        
        icon.className = `fas fa-${type === 'success' ? 'check-circle' : 
                         type === 'error' ? 'exclamation-circle' : 
                         type === 'warning' ? 'exclamation-triangle' : 'info-circle'}`;
        
        text.textContent = message;
        
        // Show toast
        toast.classList.add('show');
        
        // Auto hide after 3 seconds
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }
    
    loadUserData() {
        this.userData = JSON.parse(localStorage.getItem('gtn-user') || '{}');
        this.donations = JSON.parse(localStorage.getItem('gtn-donations') || '[]');
        this.investments = JSON.parse(localStorage.getItem('gtn-investments') || '[]');
    }
    
    saveUserData() {
        localStorage.setItem('gtn-user', JSON.stringify(this.userData));
    }
    
    async donate(amount, method, note = '') {
        const donation = {
            id: Date.now().toString(),
            amount: parseFloat(amount),
            method,
            note,
            date: new Date().toISOString(),
            status: 'completed'
        };
        
        this.donations.push(donation);
        localStorage.setItem('gtn-donations', JSON.stringify(this.donations));
        
        // Show thank you message
        this.showToast(`Thank you for your donation of KES ${amount}!`, 'success');
        
        // In production, process payment here
        await this.processPayment(donation);
        
        return donation;
    }
    
    async processPayment(payment) {
        // Simulate payment processing
        return new Promise(resolve => {
            setTimeout(() => {
                console.log('💳 Payment processed:', payment);
                resolve(true);
            }, 2000);
        });
    }
    
    async invest(amount, type, details = {}) {
        const investment = {
            id: Date.now().toString(),
            amount: parseFloat(amount),
            type,
            details,
            date: new Date().toISOString(),
            status: 'pending'
        };
        
        this.investments.push(investment);
        localStorage.setItem('gtn-investments', JSON.stringify(this.investments));
        
        // Send investment inquiry
        await this.sendInvestmentInquiry(investment);
        
        this.showToast('Investment inquiry sent! We\'ll contact you shortly.', 'success');
        
        return investment;
    }
    
    async sendInvestmentInquiry(investment) {
        // In production, send to backend
        console.log('📈 Investment inquiry:', investment);
        return new Promise(resolve => setTimeout(resolve, 1000));
    }
    
    // Public methods
    openProjectModal = this.openProjectModal.bind(this);
    closeModal = this.closeModal.bind(this);
    viewProjectDemo = this.viewProjectDemo.bind(this);
    viewProjectDetails = this.viewProjectDetails.bind(this);
}

// Initialize the company website
let gtn = null;
document.addEventListener('DOMContentLoaded', () => {
    gtn = new GogoTechNexus();
});

// Global functions
function initializeCompanyWebsite() {
    if (!gtn) {
        gtn = new GogoTechNexus();
    }
}