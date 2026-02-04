// M-Pesa Payment System
class MpesaPaymentSystem {
    constructor() {
        this.currentAmount = 0;
        this.currentTier = null;
        this.currentProject = null;
        this.paymentType = 'one-time'; // 'one-time', 'monthly', 'project'
        this.transactionId = null;
        this.initMpesaPayment();
    }

    initMpesaPayment() {
        // Add event listeners for donation buttons
        document.addEventListener('click', (e) => {
            // Donate Now button
            if (e.target.closest('.donate-btn')) {
                e.preventDefault();
                this.handleDonateButton();
            }
            
            // Tier selection buttons
            if (e.target.closest('.tier-select')) {
                e.preventDefault();
                const tier = e.target.closest('.tier-select').dataset.tier;
                this.handleTierSelection(tier);
            }
            
            // Project sponsorship buttons
            if (e.target.closest('.sponsor-project')) {
                e.preventDefault();
                const project = e.target.closest('.sponsor-project').dataset.project;
                this.handleProjectSponsorship(project);
            }
            
            // Amount buttons
            if (e.target.closest('.amount-btn')) {
                const amount = e.target.closest('.amount-btn').dataset.amount;
                if (amount !== 'custom') {
                    this.selectAmount(parseInt(amount));
                }
            }
            
            // Custom amount input
            const customInput = document.getElementById('customAmount');
            if (customInput && e.target === customInput) {
                customInput.addEventListener('input', (e) => {
                    const value = parseInt(e.target.value);
                    if (!isNaN(value) && value > 0) {
                        this.selectAmount(value);
                    }
                });
            }
        });
    }

    handleDonateButton() {
        // Get selected amount
        const selectedBtn = document.querySelector('.amount-btn.selected');
        let amount = 0;
        
        if (selectedBtn) {
            amount = parseInt(selectedBtn.dataset.amount) || 0;
        }
        
        // Check for custom amount
        const customInput = document.getElementById('customAmount');
        if (customInput && customInput.style.display !== 'none' && customInput.value) {
            amount = parseInt(customInput.value) || 0;
        }
        
        if (amount <= 0) {
            this.showNotification('Please select or enter an amount', 'error');
            return;
        }
        
        this.currentAmount = amount;
        this.paymentType = 'one-time';
        this.showMpesaModal();
    }

    handleTierSelection(tier) {
        const amounts = {
            'supporter': 1000,
            'champion': 5000
        };
        
        this.currentAmount = amounts[tier] || 0;
        this.currentTier = tier;
        this.paymentType = 'monthly';
        this.showMpesaModal();
    }

    handleProjectSponsorship(project) {
        // Default amounts for project sponsorship
        const defaultAmounts = {
            'jiranipay': 5000,
            'cyberlab': 5000
        };
        
        this.currentAmount = defaultAmounts[project] || 5000;
        this.currentProject = project;
        this.paymentType = 'project';
        this.showMpesaModal();
    }

    selectAmount(amount) {
        this.currentAmount = amount;
        
        // Update selected button style
        document.querySelectorAll('.amount-btn').forEach(btn => {
            btn.classList.remove('selected');
            if (btn.dataset.amount === amount.toString()) {
                btn.classList.add('selected');
            }
        });
    }

    showMpesaModal() {
        // Update modal with current amount
        const formattedAmount = this.currentAmount.toLocaleString();
        document.getElementById('mpesaAmountDisplay').textContent = `KES ${formattedAmount}`;
        document.getElementById('confirmAmount').textContent = `KES ${formattedAmount}`;
        document.getElementById('promptAmount').textContent = `KES ${formattedAmount}`;
        document.getElementById('receiptAmount').textContent = `KES ${formattedAmount}`;
        
        // Generate transaction reference
        const ref = this.generateTransactionRef();
        document.getElementById('paymentReference').textContent = ref;
        document.getElementById('promptRef').textContent = ref;
        document.getElementById('transactionId').textContent = ref;
        
        // Reset to step 1
        this.resetMpesaSteps();
        document.querySelector('.step-1').classList.add('active');
        document.querySelector('[data-step="1"]').classList.add('active');
        
        // Auto-fill phone number if available
        this.autoFillPhoneNumber();
        
        // Show modal
        document.getElementById('mpesaModal').style.display = 'flex';
        
        // Add 3D effect
        setTimeout(() => {
            document.getElementById('mpesaModal').classList.add('visible');
        }, 10);
    }

    generateTransactionRef() {
        const timestamp = Date.now().toString().slice(-6);
        const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
        return `MPE${timestamp}${random}`;
    }

    autoFillPhoneNumber() {
        // In a real app, you might get this from user profile
        // For demo, we'll use a placeholder
        const phoneInput = document.getElementById('mpesaPhone');
        if (!phoneInput.value) {
            phoneInput.value = '712345678';
            phoneInput.setAttribute('readonly', 'true');
        }
    }

    resetMpesaSteps() {
        // Hide all steps
        document.querySelectorAll('.mpesa-step').forEach(step => {
            step.classList.remove('active');
        });
        
        // Reset step indicators
        document.querySelectorAll('.step').forEach(step => {
            step.classList.remove('active');
        });
        
        // Reset PIN input
        const pinInput = document.getElementById('mpesaPin');
        if (pinInput) {
            pinInput.value = '';
            this.updatePinDots();
        }
    }

    proceedToPinStep() {
        const phoneInput = document.getElementById('mpesaPhone');
        const phoneNumber = phoneInput.value.trim();
        
        // Validate phone number
        if (!this.validatePhoneNumber(phoneNumber)) {
            this.showNotification('Please enter a valid phone number (9 digits starting with 7)', 'error');
            phoneInput.focus();
            return;
        }
        
        // Update receipt phone number (mask for privacy)
        const maskedPhone = `+254 ${phoneNumber.slice(0, 3)} XXX ${phoneNumber.slice(6)}`;
        document.getElementById('receiptPhone').textContent = maskedPhone;
        
        // Move to step 2
        document.querySelector('.step-1').classList.remove('active');
        document.querySelector('.step-2').classList.add('active');
        
        // Update step indicators
        document.querySelector('[data-step="1"]').classList.remove('active');
        document.querySelector('[data-step="2"]').classList.add('active');
        
        // Focus on PIN input
        setTimeout(() => {
            document.getElementById('mpesaPin').focus();
        }, 500);
        
        // Initialize PIN input
        this.initPinInput();
    }

    validatePhoneNumber(phone) {
        // Kenyan phone number validation (07XXXXXXXX)
        const regex = /^[17]\d{8}$/;
        return regex.test(phone);
    }

    initPinInput() {
        const pinInput = document.getElementById('mpesaPin');
        const pinDots = document.querySelectorAll('.pin-dot');
        
        pinInput.addEventListener('input', (e) => {
            const value = e.target.value.replace(/\D/g, '').slice(0, 6);
            pinInput.value = value;
            this.updatePinDots();
            
            // Auto-submit when 6 digits entered
            if (value.length === 6) {
                setTimeout(() => {
                    this.processMpesaPayment();
                }, 500);
            }
        });
        
        // Handle keyboard input
        pinInput.addEventListener('keydown', (e) => {
            if (e.key === 'Backspace') {
                setTimeout(() => {
                    this.updatePinDots();
                }, 0);
            }
        });
    }

    updatePinDots() {
        const pinInput = document.getElementById('mpesaPin');
        const pinValue = pinInput.value;
        const pinDots = document.querySelectorAll('.pin-dot');
        
        pinDots.forEach((dot, index) => {
            if (index < pinValue.length) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }

    processMpesaPayment() {
        const pinInput = document.getElementById('mpesaPin');
        const pin = pinInput.value.trim();
        
        // Validate PIN
        if (pin.length !== 6 || !/^\d+$/.test(pin)) {
            this.showNotification('Please enter a valid 6-digit PIN', 'error');
            pinInput.focus();
            return;
        }
        
        // Move to processing step
        document.querySelector('.step-2').classList.remove('active');
        document.querySelector('.step-3').classList.add('active');
        
        // Update step indicators
        document.querySelector('[data-step="2"]').classList.remove('active');
        document.querySelector('[data-step="3"]').classList.add('active');
        
        // Simulate payment processing
        this.simulatePaymentProcessing();
    }

    simulatePaymentProcessing() {
        const steps = document.querySelectorAll('.processing-step');
        let currentStep = 0;
        
        // Simulate processing steps
        const processInterval = setInterval(() => {
            if (currentStep < steps.length) {
                steps[currentStep].classList.add('active');
                steps[currentStep].querySelector('i').className = 'fas fa-check';
                currentStep++;
            } else {
                clearInterval(processInterval);
                this.completePayment();
            }
        }, 1000);
    }

    completePayment() {
        // Update receipt time
        const now = new Date();
        const timeString = now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
        const dateString = now.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        
        document.getElementById('receiptTime').textContent = timeString;
        document.getElementById('receiptDate').textContent = dateString;
        
        // Move to success step
        document.querySelector('.step-3').classList.remove('active');
        document.querySelector('.step-4').classList.add('active');
        
        // Update step indicators
        document.querySelector('[data-step="3"]').classList.remove('active');
        document.querySelector('[data-step="4"]').classList.add('active');
        
        // Update impact stats
        this.updateImpactStats();
        
        // Show success notification
        this.showNotification('Payment successful! Thank you for your donation.', 'success');
        
        // Trigger celebration effect
        this.celebrate();
    }

    updateImpactStats() {
        // Update raised amount
        const raisedElement = document.querySelector('.impact-stat:nth-child(1) h3');
        const currentRaised = parseInt(raisedElement.textContent.replace(/[^0-9]/g, ''));
        const newRaised = currentRaised + this.currentAmount;
        raisedElement.textContent = `KES ${newRaised.toLocaleString()}`;
        
        // Update supporter count
        const supportersElement = document.querySelector('.impact-stat:nth-child(2) h3');
        const currentSupporters = parseInt(supportersElement.textContent);
        supportersElement.textContent = `${currentSupporters + 1}+`;
        
        // Update project progress if applicable
        if (this.currentProject) {
            this.updateProjectProgress();
        }
    }

    updateProjectProgress() {
        const progressBar = document.querySelector(`[data-project="${this.currentProject}"] .progress`);
        const progressText = document.querySelector(`[data-project="${this.currentProject}"] .progress-text`);
        
        if (progressBar && progressText) {
            const currentWidth = parseFloat(progressBar.style.width) || 0;
            const currentText = progressText.textContent;
            const matches = currentText.match(/([\d,]+) \/ ([\d,]+)/);
            
            if (matches) {
                const current = parseInt(matches[1].replace(/,/g, ''));
                const target = parseInt(matches[2].replace(/,/g, ''));
                const newCurrent = current + this.currentAmount;
                const newWidth = (newCurrent / target) * 100;
                
                progressBar.style.width = `${newWidth}%`;
                progressText.textContent = `KES ${newCurrent.toLocaleString()} / KES ${target.toLocaleString()}`;
            }
        }
    }

    celebrate() {
        // Create confetti effect
        const confettiCount = 100;
        const colors = ['#FF6600', '#FF0000', '#00b894', '#0066ff', '#7b61ff'];
        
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
                animation: fall ${Math.random() * 2 + 1}s ease-in-out forwards;
                --random-z: ${Math.random() * 200}px;
                --random-rotate: ${Math.random() * 360}deg;
                --random-left: ${Math.random() * 100}vw;
                --duration: ${Math.random() * 2 + 1}s;
                --confetti-color: ${colors[Math.floor(Math.random() * colors.length)]};
            `;
            
            document.body.appendChild(confetti);
            
            setTimeout(() => {
                confetti.remove();
            }, 3000);
        }
    }

    editPhoneNumber() {
        const phoneInput = document.getElementById('mpesaPhone');
        phoneInput.removeAttribute('readonly');
        phoneInput.focus();
        phoneInput.select();
    }

    cancelPayment() {
        this.showNotification('Payment cancelled', 'info');
        this.closeMpesaModal();
    }

    downloadReceipt() {
        // In a real app, this would generate and download a PDF receipt
        this.showNotification('Receipt downloaded successfully', 'success');
        
        // Simulate receipt download
        const receiptContent = `
            M-Pesa Receipt
            ==============
            Transaction ID: ${document.getElementById('transactionId').textContent}
            Amount: ${document.getElementById('receiptAmount').textContent}
            Date: ${document.getElementById('receiptDate').textContent}
            Time: ${document.getElementById('receiptTime').textContent}
            Status: Completed
            
            Thank you for your support!
            GogoTech Nexus
        `;
        
        const blob = new Blob([receiptContent], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'mpesa-receipt.txt';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    showMpesaHelp() {
        this.showNotification('Please call 0712 345 678 for M-Pesa support', 'info');
    }

    showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : 
                              type === 'error' ? 'exclamation-circle' : 
                              'info-circle'}"></i>
            <span>${message}</span>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.classList.add('show');
        }, 10);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    closeMpesaModal() {
        const modal = document.getElementById('mpesaModal');
        modal.classList.remove('visible');
        
        setTimeout(() => {
            modal.style.display = 'none';
            this.resetMpesaSteps();
        }, 300);
    }
}

// Initialize M-Pesa Payment System
let mpesaPaymentSystem;

document.addEventListener('DOMContentLoaded', () => {
    // Initialize 3D effects
    const threeDEffects = new ThreeDEffects();
    
    // Initialize M-Pesa payment system
    mpesaPaymentSystem = new MpesaPaymentSystem();
    
    // Initialize FAQ system
    const faqSystem = new FAQSystem();
    
    // Add CSS for fall animation if not exists
    if (!document.getElementById('confetti-style')) {
        const style = document.createElement('style');
        style.id = 'confetti-style';
        style.textContent = `
            @keyframes fall {
                to {
                    transform: translateY(100vh) translateZ(var(--random-z, 100px)) rotate(var(--random-rotate, 360deg));
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
});

// Global functions for HTML onclick attributes
function proceedToPinStep() {
    if (mpesaPaymentSystem) {
        mpesaPaymentSystem.proceedToPinStep();
    }
}

function processMpesaPayment() {
    if (mpesaPaymentSystem) {
        mpesaPaymentSystem.processMpesaPayment();
    }
}

function cancelPayment() {
    if (mpesaPaymentSystem) {
        mpesaPaymentSystem.cancelPayment();
    }
}

function editPhoneNumber() {
    if (mpesaPaymentSystem) {
        mpesaPaymentSystem.editPhoneNumber();
    }
}

function downloadReceipt() {
    if (mpesaPaymentSystem) {
        mpesaPaymentSystem.downloadReceipt();
    }
}

function showMpesaHelp() {
    if (mpesaPaymentSystem) {
        mpesaPaymentSystem.showMpesaHelp();
    }
}

function closeMpesaModal() {
    if (mpesaPaymentSystem) {
        mpesaPaymentSystem.closeMpesaModal();
    }
}