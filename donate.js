// Initialize 3D effects
class ThreeDEffects {
    constructor() {
        this.mouseX = 0;
        this.mouseY = 0;
        this.scene = document.querySelector('.scene-container');
        this.initMouseMove();
        this.initParallax();
        this.init3DCards();
        this.initParticles();
        this.initScrollEffects();
    }

    // Mouse move 3D effect
    initMouseMove() {
        document.addEventListener('mousemove', (e) => {
            this.mouseX = (e.clientX - window.innerWidth / 2) / 100;
            this.mouseY = (e.clientY - window.innerHeight / 2) / 100;
            
            // Update scene rotation based on mouse position
            if (this.scene) {
                this.scene.style.transform = `
                    rotateY(${this.mouseX}deg)
                    rotateX(${-this.mouseY}deg)
                    translateZ(0)
                `;
            }
        });

        // Reset on mouse leave
        document.addEventListener('mouseleave', () => {
            if (this.scene) {
                this.scene.style.transform = 'rotateY(0deg) rotateX(0deg) translateZ(0)';
            }
        });
    }

    // Parallax scrolling effect
    initParallax() {
        const parallaxLayers = document.querySelectorAll('.parallax-layer');
        
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            
            parallaxLayers.forEach(layer => {
                const speed = layer.dataset.speed || 0.5;
                const yPos = -(scrolled * speed);
                layer.style.transform = `translateY(${yPos}px) translateZ(${speed * 100}px)`;
            });
        });
    }

    // 3D Card effects
    init3DCards() {
        const cards = document.querySelectorAll('.reason-card, .option-card, .impact-card');
        
        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateY = ((x - centerX) / centerX) * 10;
                const rotateX = ((centerY - y) / centerY) * 10;
                
                card.style.transform = `
                    translateZ(50px) 
                    rotateX(${rotateX}deg) 
                    rotateY(${rotateY}deg)
                `;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateZ(30px) rotateX(0) rotateY(0)';
                setTimeout(() => {
                    card.style.transform = '';
                }, 300);
            });
        });
    }

    // 3D Particles background
    initParticles() {
        const container = document.getElementById('particles-3d');
        if (!container) return;

        const particleCount = 50;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            // Random properties
            const size = Math.random() * 5 + 2;
            const posX = Math.random() * 100;
            const posY = Math.random() * 100;
            const depth = Math.random() * 500 - 250;
            const duration = Math.random() * 20 + 10;
            const delay = Math.random() * 5;
            
            // Styling
            particle.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                background: rgba(64, 224, 208, 0.5);
                border-radius: 50%;
                left: ${posX}%;
                top: ${posY}%;
                transform: translateZ(${depth}px);
                animation: floatParticle ${duration}s ease-in-out ${delay}s infinite;
                box-shadow: 0 0 20px rgba(64, 224, 208, 0.5);
            `;
            
            container.appendChild(particle);
        }

        // Add CSS for particle animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes floatParticle {
                0%, 100% {
                    transform: translateZ(${Math.random() * 200 - 100}px) 
                               translateY(0px) 
                               translateX(0px);
                }
                50% {
                    transform: translateZ(${Math.random() * 200 - 100}px) 
                               translateY(-20px) 
                               translateX(20px);
                }
            }
        `;
        document.head.appendChild(style);
    }

    // Scroll-triggered 3D animations
    initScrollEffects() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                    
                    // Add different effects based on element type
                    if (entry.target.classList.contains('impact-stat')) {
                        this.animateCounter(entry.target.querySelector('h3'));
                    }
                    
                    if (entry.target.classList.contains('progress')) {
                        this.animateProgress(entry.target);
                    }
                }
            });
        }, observerOptions);

        // Observe elements
        document.querySelectorAll('.impact-stat, .progress, .reason-card, .impact-card').forEach(el => {
            observer.observe(el);
        });
    }

    // Animate counter numbers
    animateCounter(element) {
        const target = parseInt(element.textContent);
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current).toLocaleString();
        }, 16);
    }

    // Animate progress bars
    animateProgress(progressBar) {
        const width = progressBar.style.width;
        progressBar.style.width = '0';
        
        setTimeout(() => {
            progressBar.style.transition = 'width 1.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            progressBar.style.width = width;
        }, 300);
    }
}

// Payment System
class PaymentSystem {
    constructor() {
        this.currentAmount = 0;
        this.currentMethod = 'mpesa';
        this.currentTier = null;
        this.initPaymentButtons();
    }

    initPaymentButtons() {
        // Amount buttons
        document.querySelectorAll('.amount-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const amount = e.target.dataset.amount;
                
                if (amount === 'custom') {
                    document.getElementById('customAmount').style.display = 'block';
                    document.getElementById('customAmount').focus();
                } else {
                    document.getElementById('customAmount').style.display = 'none';
                    this.selectAmount(amount);
                }
            });
        });

        // Payment method selection
        document.querySelectorAll('input[name="method"]').forEach(radio => {
            radio.addEventListener('change', (e) => {
                this.currentMethod = e.target.value;
            });
        });

        // Donate button
        document.querySelector('.donate-btn').addEventListener('click', () => {
            this.processDonation();
        });

        // Tier selection
        document.querySelectorAll('.tier-select').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.currentTier = e.target.dataset.tier;
                this.showTierModal(this.currentTier);
            });
        });

        // Project sponsorship
        document.querySelectorAll('.sponsor-project').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const project = e.target.dataset.project;
                this.showProjectModal(project);
            });
        });

        // Custom amount input
        const customAmountInput = document.getElementById('customAmount');
        if (customAmountInput) {
            customAmountInput.addEventListener('input', (e) => {
                this.currentAmount = parseInt(e.target.value) || 0;
            });
        }
    }

    selectAmount(amount) {
        this.currentAmount = parseInt(amount);
        
        // Visual feedback
        document.querySelectorAll('.amount-btn').forEach(btn => {
            btn.classList.remove('selected');
            if (btn.dataset.amount === amount) {
                btn.classList.add('selected');
                btn.style.transform = 'translateZ(30px) scale(1.1)';
                btn.style.boxShadow = '0 15px 30px rgba(64, 224, 208, 0.5)';
            }
        });
    }

    processDonation() {
        if (this.currentAmount <= 0 && !this.currentTier) {
            this.showNotification('Please select an amount or tier', 'error');
            return;
        }

        const modal = document.getElementById('donationModal');
        const details = document.getElementById('donationDetails');
        
        let html = '';
        
        if (this.currentTier) {
            const tierName = this.currentTier === 'supporter' ? 'Supporter' : 'Champion';
            const amount = this.currentTier === 'supporter' ? 1000 : 5000;
            
            html = `
                <div class="donation-summary">
                    <h3><i class="fas fa-crown"></i> ${tierName} Tier</h3>
                    <p class="amount">KES ${amount.toLocaleString()}/month</p>
                    <p class="method">Payment Method: ${this.getMethodName(this.currentMethod)}</p>
                    
                    <div class="benefits">
                        <h4>Benefits:</h4>
                        <ul>
                            ${this.getTierBenefits(this.currentTier)}
                        </ul>
                    </div>
                    
                    <button class="btn-primary confirm-donation" 
                            onclick="paymentSystem.confirmDonation(${amount}, '${this.currentTier}')">
                        <i class="fas fa-lock"></i> Confirm Subscription
                    </button>
                </div>
            `;
        } else {
            html = `
                <div class="donation-summary">
                    <h3><i class="fas fa-donate"></i> One-time Donation</h3>
                    <p class="amount">KES ${this.currentAmount.toLocaleString()}</p>
                    <p class="method">Payment Method: ${this.getMethodName(this.currentMethod)}</p>
                    
                    <div class="payment-instructions">
                        ${this.getPaymentInstructions(this.currentMethod, this.currentAmount)}
                    </div>
                    
                    <button class="btn-primary confirm-donation" 
                            onclick="paymentSystem.confirmDonation(${this.currentAmount})">
                        <i class="fas fa-lock"></i> Complete Donation
                    </button>
                </div>
            `;
        }
        
        details.innerHTML = html;
        modal.style.display = 'flex';
        
        // Add 3D effect to modal
        setTimeout(() => {
            modal.classList.add('visible');
        }, 10);
    }

    getMethodName(method) {
        const methods = {
            'mpesa': 'M-Pesa',
            'paypal': 'PayPal',
            'card': 'Credit/Debit Card'
        };
        return methods[method] || method;
    }

    getTierBenefits(tier) {
        const benefits = {
            'supporter': [
                '<li><i class="fas fa-check"></i> Monthly updates</li>',
                '<li><i class="fas fa-check"></i> Supporter badge</li>',
                '<li><i class="fas fa-check"></i> Early access to betas</li>'
            ],
            'champion': [
                '<li><i class="fas fa-check"></i> All Supporter benefits</li>',
                '<li><i class="fas fa-check"></i> Quarterly reports</li>',
                '<li><i class="fas fa-check"></i> Advisory input</li>',
                '<li><i class="fas fa-check"></i> Recognition on website</li>'
            ]
        };
        
        return benefits[tier]?.join('') || '';
    }

    getPaymentInstructions(method, amount) {
        if (method === 'mpesa') {
            return `
                <div class="mpesa-instructions">
                    <p><strong>To complete payment via M-Pesa:</strong></p>
                    <ol>
                        <li>Go to <strong>Lipa na M-Pesa</strong></li>
                        <li>Select <strong>Buy Goods and Services</strong></li>
                        <li>Enter Till Number: <strong>123456</strong></li>
                        <li>Amount: <strong>KES ${amount}</strong></li>
                        <li>Enter your M-Pesa PIN</li>
                    </ol>
                </div>
            `;
        }
        
        return `<p>You will be redirected to complete your payment securely.</p>`;
    }

    confirmDonation(amount, tier = null) {
        // Simulate payment processing
        this.showLoading();
        
        setTimeout(() => {
            this.hideLoading();
            this.showNotification(
                tier ? 
                `Thank you! Your ${tier} subscription has been activated.` :
                `Thank you for your donation of KES ${amount.toLocaleString()}!`,
                'success'
            );
            
            this.closeModal();
            
            // Update impact stats
            this.updateImpactStats(amount);
        }, 2000);
    }

    showTierModal(tier) {
        this.currentTier = tier;
        this.processDonation();
    }

    showProjectModal(project) {
        const modal = document.getElementById('donationModal');
        const details = document.getElementById('donationDetails');
        
        const projects = {
            'jiranipay': {
                name: 'JiraniPay Development',
                target: 2000000,
                current: 500000,
                description: 'Local payment solution for small businesses'
            },
            'cyberlab': {
                name: 'Cybersecurity Lab',
                target: 1000000,
                current: 100000,
                description: 'Training facility for cybersecurity professionals'
            }
        };
        
        const projectData = projects[project];
        const remaining = projectData.target - projectData.current;
        
        html = `
            <div class="project-sponsorship">
                <h3><i class="fas fa-handshake"></i> ${projectData.name}</h3>
                <p>${projectData.description}</p>
                
                <div class="project-progress">
                    <div class="progress-text">
                        Raised: KES ${projectData.current.toLocaleString()} / 
                        KES ${projectData.target.toLocaleString()}
                    </div>
                    <div class="progress-bar">
                        <div class="progress" 
                             style="width: ${(projectData.current / projectData.target) * 100}%">
                        </div>
                    </div>
                </div>
                
                <div class="sponsorship-options">
                    <h4>Sponsorship Levels:</h4>
                    <div class="sponsor-amounts">
                        <button class="amount-btn" onclick="paymentSystem.selectSponsorAmount(5000)">KES 5,000</button>
                        <button class="amount-btn" onclick="paymentSystem.selectSponsorAmount(10000)">KES 10,000</button>
                        <button class="amount-btn" onclick="paymentSystem.selectSponsorAmount(50000)">KES 50,000</button>
                        <button class="amount-btn" onclick="document.getElementById('customSponsorAmount').style.display='block'">Custom</button>
                    </div>
                    <div id="customSponsorAmount" style="display:none; margin-top: 1rem;">
                        <input type="number" placeholder="Enter amount (KES)" 
                               onchange="paymentSystem.selectSponsorAmount(this.value)">
                    </div>
                </div>
                
                <button class="btn-primary" onclick="paymentSystem.processProjectDonation('${project}')">
                    <i class="fas fa-donate"></i> Sponsor This Project
                </button>
            </div>
        `;
        
        details.innerHTML = html;
        modal.style.display = 'flex';
        
        setTimeout(() => {
            modal.classList.add('visible');
        }, 10);
    }

    selectSponsorAmount(amount) {
        this.currentAmount = parseInt(amount);
        
        // Visual feedback
        document.querySelectorAll('.sponsor-amounts .amount-btn').forEach(btn => {
            btn.classList.remove('selected');
            if (btn.textContent.includes(amount)) {
                btn.classList.add('selected');
                btn.style.transform = 'translateZ(30px) scale(1.1)';
            }
        });
    }

    processProjectDonation(project) {
        if (this.currentAmount <= 0) {
            this.showNotification('Please select an amount', 'error');
            return;
        }
        
        this.showLoading();
        
        setTimeout(() => {
            this.hideLoading();
            this.showNotification(
                `Thank you for sponsoring ${project} with KES ${this.currentAmount.toLocaleString()}!`,
                'success'
            );
            this.closeModal();
            this.updateProjectProgress(project, this.currentAmount);
        }, 2000);
    }

    updateImpactStats(amount) {
        // Update the raised amount
        const raisedElement = document.querySelector('.impact-stat:nth-child(1) h3');
        const currentRaised = parseInt(raisedElement.textContent.replace(/[^0-9]/g, ''));
        const newRaised = currentRaised + amount;
        raisedElement.textContent = `KES ${newRaised.toLocaleString()}`;
        
        // Update supporter count
        const supportersElement = document.querySelector('.impact-stat:nth-child(2) h3');
        const currentSupporters = parseInt(supportersElement.textContent);
        supportersElement.textContent = `${currentSupporters + 1}+`;
        
        // Add celebration effect
        this.celebrate();
    }

    updateProjectProgress(project, amount) {
        const progressBar = document.querySelector(`[data-project="${project}"] .progress`);
        const progressText = document.querySelector(`[data-project="${project}"] .progress-text`);
        
        if (progressBar && progressText) {
            const currentWidth = parseFloat(progressBar.style.width);
            const currentText = progressText.textContent;
            const matches = currentText.match(/([\d,]+) \/ ([\d,]+)/);
            
            if (matches) {
                const current = parseInt(matches[1].replace(/,/g, ''));
                const target = parseInt(matches[2].replace(/,/g, ''));
                const newCurrent = current + amount;
                const newWidth = (newCurrent / target) * 100;
                
                progressBar.style.width = `${newWidth}%`;
                progressText.textContent = `KES ${newCurrent.toLocaleString()} / KES ${target.toLocaleString()}`;
            }
        }
    }

    celebrate() {
        const confettiCount = 50;
        const colors = ['#40e0d0', '#7b61ff', '#00d4ff', '#2ed573'];
        
        for (let i = 0; i < confettiCount; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            
            confetti.style.cssText = `
                position: fixed;
                width: 10px;
                height: 10px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                top: -20px;
                left: ${Math.random() * 100}vw;
                border-radius: 50%;
                z-index: 10000;
                transform: translateZ(${Math.random() * 200}px);
                animation: fall ${Math.random() * 2 + 1}s linear forwards;
            `;
            
            document.body.appendChild(confetti);
            
            setTimeout(() => {
                confetti.remove();
            }, 3000);
        }
        
        // Add confetti animation CSS
        if (!document.getElementById('confetti-style')) {
            const style = document.createElement('style');
            style.id = 'confetti-style';
            style.textContent = `
                @keyframes fall {
                    to {
                        transform: translateY(100vh) translateZ(${Math.random() * 200}px) rotate(${Math.random() * 360}deg);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }

    showLoading() {
        const loading = document.createElement('div');
        loading.id = 'loading-overlay';
        loading.innerHTML = `
            <div class="loading-spinner">
                <div class="spinner-3d"></div>
                <p>Processing...</p>
            </div>
        `;
        document.body.appendChild(loading);
    }

    hideLoading() {
        const loading = document.getElementById('loading-overlay');
        if (loading) loading.remove();
    }

    showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
        `;
        
        document.body.appendChild(notification);
        
        // Add 3D effect
        notification.style.transform = 'translateZ(200px)';
        
        setTimeout(() => {
            notification.classList.add('show');
        }, 10);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    closeModal() {
        const modal = document.getElementById('donationModal');
        modal.classList.remove('visible');
        
        setTimeout(() => {
            modal.style.display = 'none';
        }, 300);
    }
}

// FAQ System
class FAQSystem {
    constructor() {
        this.initFAQ();
    }

    initFAQ() {
        document.querySelectorAll('.faq-question').forEach(question => {
            question.addEventListener('click', () => {
                const item = question.parentElement;
                const wasActive = item.classList.contains('active');
                
                // Close all other FAQs
                document.querySelectorAll('.faq-item').forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove('active');
                    }
                });
                
                // Toggle current FAQ
                if (!wasActive) {
                    item.classList.add('active');
                    this.animateFAQ(item);
                }
            });
        });
    }

    animateFAQ(item) {
        const answer = item.querySelector('.faq-answer');
        const icon = item.querySelector('.fa-chevron-down');
        
        // Animate icon
        icon.style.transition = 'transform 0.3s ease';
        icon.style.transform = 'rotate(180deg)';
        
        // Animate answer with 3D effect
        answer.style.transformOrigin = 'top';
        answer.style.transform = 'rotateX(0deg)';
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize 3D effects
    const threeDEffects = new ThreeDEffects();
    
    // Initialize payment system
    window.paymentSystem = new PaymentSystem();
    
    // Initialize FAQ system
    const faqSystem = new FAQSystem();
    
    // Add parallax layers
    addParallaxLayers();
    
    // Add CSS for additional 3D effects
    add3DStyles();
});

// Utility functions
function addParallaxLayers() {
    const hero = document.querySelector('.donation-hero');
    
    // Create parallax layers
    for (let i = 1; i <= 3; i++) {
        const layer = document.createElement('div');
        layer.className = 'parallax-layer';
        layer.dataset.speed = i * 0.1;
        
        // Add floating shapes
        for (let j = 0; j < 5; j++) {
            const shape = document.createElement('div');
            shape.style.cssText = `
                position: absolute;
                width: ${50 + i * 20}px;
                height: ${50 + i * 20}px;
                background: rgba(64, 224, 208, ${0.1 / i});
                border-radius: ${i % 2 === 0 ? '50%' : '20%'};
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                animation: floatShape ${10 + i * 5}s ease-in-out infinite;
                animation-delay: ${j * 2}s;
            `;
            layer.appendChild(shape);
        }
        
        hero.appendChild(layer);
    }
}

function add3DStyles() {
    const style = document.createElement('style');
    style.textContent = `
        /* Additional 3D Styles */
        .parallax-layer {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            transform-style: preserve-3d;
        }
        
        @keyframes floatShape {
            0%, 100% { transform: translateZ(0) rotate(0deg); }
            50% { transform: translateZ(100px) rotate(180deg); }
        }
        
        /* Notification styles */
        .notification {
            position: fixed;
            top: 100px;
            right: 20px;
            background: linear-gradient(135deg, #40e0d0, #7b61ff);
            color: white;
            padding: 1rem 2rem;
            border-radius: 10px;
            transform: translateX(100%) translateZ(200px);
            transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            z-index: 10000;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
            display: flex;
            align-items: center;
            gap: 1rem;
        }
        
        .notification.show {
            transform: translateX(0) translateZ(200px);
        }
        
        .notification.error {
            background: linear-gradient(135deg, #ff416c, #ff4b2b);
        }
        
        /* Loading spinner */
        #loading-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(10, 25, 47, 0.95);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            transform-style: preserve-3d;
        }
        
        .loading-spinner {
            text-align: center;
            transform: translateZ(300px);
        }
        
        .spinner-3d {
            width: 60px;
            height: 60px;
            border: 5px solid rgba(64, 224, 208, 0.3);
            border-top: 5px solid #40e0d0;
            border-radius: 50%;
            animation: spin3d 1s linear infinite;
            margin: 0 auto 1rem;
        }
        
        @keyframes spin3d {
            0% { transform: rotateY(0deg) rotateZ(0deg); }
            100% { transform: rotateY(360deg) rotateZ(360deg); }
        }
        
        /* Selected amount button */
        .amount-btn.selected {
            background: linear-gradient(135deg, #40e0d0, #7b61ff);
            color: white;
            transform: translateZ(30px) scale(1.1);
            box-shadow: 0 15px 30px rgba(64, 224, 208, 0.5) !important;
        }
        
        /* Modal close button */
        .modal-close {
            position: absolute;
            top: 1rem;
            right: 1rem;
            background: transparent;
            border: none;
            color: #40e0d0;
            font-size: 1.5rem;
            cursor: pointer;
            transition: transform 0.3s ease;
            z-index: 1001;
        }
        
        .modal-close:hover {
            transform: rotate(90deg) scale(1.1);
        }
    `;
    document.head.appendChild(style);
}

// Global modal close function
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.classList.remove('visible');
    
    setTimeout(() => {
        modal.style.display = 'none';
    }, 300);
}