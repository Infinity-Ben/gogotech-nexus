// Portfolio Page JavaScript

const portfolioData = [
    {
        id: 1,
        title: "Secure Banking Platform",
        category: "cybersecurity",
        description: "Implemented comprehensive cybersecurity measures for a financial institution including network security, data protection, and compliance.",
        date: "2023",
        status: "Completed",
        technologies: ["Network Security", "Data Encryption", "Compliance", "Firewall"],
        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        link: "project-banking.html"
    },
    {
        id: 2,
        title: "Hotel Chain Wi-Fi Network",
        category: "wifi",
        description: "Deployed secure, high-performance Wi-Fi network across 5 hotel locations with voucher system and guest management.",
        date: "2023",
        status: "Live",
        technologies: ["Wi-Fi", "Hotspot", "M-Pesa", "Analytics"],
        image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        link: "project-hotel.html"
    },
    {
        id: 3,
        title: "University Management System",
        category: "development",
        description: "Developed comprehensive student management system handling admissions, grading, fees, and reporting for 10,000+ students.",
        date: "2022",
        status: "Completed",
        technologies: ["Java", "MySQL", "JavaFX", "Reporting"],
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        link: "project-university.html"
    },
    {
        id: 4,
        title: "E-commerce Platform Security",
        category: "cybersecurity",
        description: "Enhanced security for online retail platform including payment security, fraud detection, and data protection.",
        date: "2023",
        status: "Live",
        technologies: ["Payment Security", "Fraud Detection", "SSL", "Encryption"],
        image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        link: "project-ecommerce.html"
    },
    {
        id: 5,
        title: "Restaurant Wi-Fi Solution",
        category: "wifi",
        description: "Installed voucher-based Wi-Fi system with M-Pesa integration for restaurant chain, increasing customer engagement.",
        date: "2023",
        status: "Live",
        technologies: ["Wi-Fi", "Voucher System", "M-Pesa", "Marketing"],
        image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        link: "project-restaurant.html"
    },
    {
        id: 6,
        title: "Healthcare CRM System",
        category: "development",
        description: "Built custom CRM system for healthcare provider managing patient relationships, appointments, and follow-ups.",
        date: "2022",
        status: "Completed",
        technologies: ["React", "Node.js", "MongoDB", "API"],
        image: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        link: "project-healthcare.html"
    },
    {
        id: 7,
        title: "Digital Transformation Strategy",
        category: "consulting",
        description: "Developed and implemented digital transformation roadmap for manufacturing company, improving efficiency by 40%.",
        date: "2023",
        status: "Completed",
        technologies: ["Strategy", "Process Automation", "Cloud", "Training"],
        image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        link: "project-digital.html"
    },
    {
        id: 8,
        title: "School Wi-Fi Network",
        category: "wifi",
        description: "Installed managed Wi-Fi network for educational institution with content filtering and bandwidth management.",
        date: "2022",
        status: "Live",
        technologies: ["Wi-Fi", "Content Filter", "Bandwidth", "Monitoring"],
        image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        link: "project-school.html"
    }
];

let currentFilter = 'all';
let currentSearch = '';
let displayedProjects = 4;

function initializePortfolio() {
    renderPortfolio();
    setupEventListeners();
}

function renderPortfolio() {
    const container = document.getElementById('portfolioContainer');
    if (!container) return;
    
    // Filter projects
    const filteredProjects = portfolioData.filter(project => {
        const matchesFilter = currentFilter === 'all' || project.category === currentFilter;
        const matchesSearch = !currentSearch || 
            project.title.toLowerCase().includes(currentSearch.toLowerCase()) ||
            project.description.toLowerCase().includes(currentSearch.toLowerCase()) ||
            project.technologies.some(tech => tech.toLowerCase().includes(currentSearch.toLowerCase()));
        
        return matchesFilter && matchesSearch;
    });
    
    // Display limited projects
    const projectsToShow = filteredProjects.slice(0, displayedProjects);
    
    // Clear container
    container.innerHTML = '';
    
    // Render projects
    projectsToShow.forEach(project => {
        const projectElement = createProjectElement(project);
        container.appendChild(projectElement);
    });
    
    // Update load more button
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn) {
        if (displayedProjects >= filteredProjects.length) {
            loadMoreBtn.style.display = 'none';
        } else {
            loadMoreBtn.style.display = 'inline-flex';
        }
    }
}

function createProjectElement(project) {
    const element = document.createElement('div');
    element.className = 'portfolio-item';
    element.setAttribute('data-category', project.category);
    
    // Determine category icon
    let categoryIcon = 'fas fa-code';
    let categoryText = 'Development';
    
    switch(project.category) {
        case 'cybersecurity':
            categoryIcon = 'fas fa-shield-alt';
            categoryText = 'Cybersecurity';
            break;
        case 'wifi':
            categoryIcon = 'fas fa-wifi';
            categoryText = 'Wi-Fi Solutions';
            break;
        case 'consulting':
            categoryIcon = 'fas fa-chart-line';
            categoryText = 'Consulting';
            break;
    }
    
    element.innerHTML = `
        <div class="portfolio-image">
            <img src="${project.image}" alt="${project.title}">
            <div class="portfolio-category">
                <i class="${categoryIcon}"></i>
                ${categoryText}
            </div>
        </div>
        <div class="portfolio-content">
            <h3>${project.title}</h3>
            <p class="portfolio-description">${project.description}</p>
            
            <div class="portfolio-meta">
                <span class="portfolio-date">
                    <i class="fas fa-calendar"></i>
                    ${project.date}
                </span>
                <span class="portfolio-status">${project.status}</span>
            </div>
            
            <div class="portfolio-tech">
                ${project.technologies.map(tech => `<span>${tech}</span>`).join('')}
            </div>
            
            <div class="portfolio-actions">
                <button class="btn-primary" onclick="viewProjectDetails(${project.id})">
                    <i class="fas fa-eye"></i>
                    View Details
                </button>
                <a href="${project.link}" class="btn-secondary">
                    <i class="fas fa-external-link-alt"></i>
                    Case Study
                </a>
            </div>
        </div>
    `;
    
    return element;
}

function setupEventListeners() {
    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(button => {
        button.addEventListener('click', () => {
            // Update active button
            document.querySelectorAll('.filter-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            button.classList.add('active');
            
            // Update filter and render
            currentFilter = button.getAttribute('data-filter');
            displayedProjects = 4;
            renderPortfolio();
        });
    });
    
    // Search input
    const searchInput = document.getElementById('portfolioSearch');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            currentSearch = e.target.value;
            displayedProjects = 4;
            renderPortfolio();
        });
    }
    
    // Load more button
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', () => {
            displayedProjects += 4;
            renderPortfolio();
            
            // Smooth scroll to new items
            const container = document.getElementById('portfolioContainer');
            const newItems = container.querySelectorAll('.portfolio-item:nth-last-child(-n+4)');
            if (newItems.length > 0) {
                newItems[0].scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        });
    }
}

function viewProjectDetails(projectId) {
    const project = portfolioData.find(p => p.id === projectId);
    if (!project) return;
    
    const modal = document.getElementById('projectModal');
    const content = document.getElementById('projectModalContent');
    
    // Determine category details
    let categoryDetails = {
        icon: 'fas fa-code',
        title: 'Software Development',
        color: '#0066ff'
    };
    
    switch(project.category) {
        case 'cybersecurity':
            categoryDetails = {
                icon: 'fas fa-shield-alt',
                title: 'Cybersecurity',
                color: '#2ed573'
            };
            break;
        case 'wifi':
            categoryDetails = {
                icon: 'fas fa-wifi',
                title: 'Wi-Fi Solutions',
                color: '#7b61ff'
            };
            break;
        case 'consulting':
            categoryDetails = {
                icon: 'fas fa-chart-line',
                title: 'Tech Consulting',
                color: '#ffa502'
            };
            break;
    }
    
    content.innerHTML = `
        <div class="project-modal-content">
            <div class="project-header">
                <div class="project-category" style="background: ${categoryDetails.color}20; border-color: ${categoryDetails.color}40;">
                    <i class="${categoryDetails.icon}" style="color: ${categoryDetails.color};"></i>
                    <span>${categoryDetails.title}</span>
                </div>
                <h2>${project.title}</h2>
                <div class="project-meta">
                    <span><i class="fas fa-calendar"></i> ${project.date}</span>
                    <span><i class="fas fa-clock"></i> ${project.status}</span>
                    <span><i class="fas fa-building"></i> Confidential Client</span>
                </div>
            </div>
            
            <div class="project-image">
                <img src="${project.image}" alt="${project.title}">
            </div>
            
            <div class="project-details">
                <h3>Project Overview</h3>
                <p>${project.description}</p>
                
                <div class="project-challenge">
                    <h4>Challenge</h4>
                    <p>The client needed a secure, scalable solution that could handle their growing business needs while maintaining data integrity and security.</p>
                </div>
                
                <div class="project-solution">
                    <h4>Our Solution</h4>
                    <p>We implemented a comprehensive solution that addressed all client requirements while ensuring scalability and security for future growth.</p>
                </div>
                
                <div class="project-results">
                    <h4>Results Achieved</h4>
                    <div class="results-grid">
                        <div class="result-item">
                            <i class="fas fa-chart-line"></i>
                            <div>
                                <h5>40%</h5>
                                <p>Efficiency Improvement</p>
                            </div>
                        </div>
                        <div class="result-item">
                            <i class="fas fa-shield-alt"></i>
                            <div>
                                <h5>100%</h5>
                                <p>Security Compliance</p>
                            </div>
                        </div>
                        <div class="result-item">
                            <i class="fas fa-users"></i>
                            <div>
                                <h5>95%</h5>
                                <p>User Satisfaction</p>
                            </div>
                        </div>
                        <div class="result-item">
                            <i class="fas fa-money-bill-wave"></i>
                            <div>
                                <h5>KES 1.5M</h5>
                                <p>Cost Savings</p>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="project-technologies">
                    <h4>Technologies Used</h4>
                    <div class="tech-tags">
                        ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                    </div>
                </div>
            </div>
            
            <div class="project-actions">
                <a href="${project.link}" class="btn-primary">
                    <i class="fas fa-file-alt"></i>
                    View Full Case Study
                </a>
                <button class="btn-secondary" onclick="closeModal('projectModal')">
                    <i class="fas fa-times"></i>
                    Close
                </button>
            </div>
        </div>
    `;
    
    // Show modal
    modal.style.display = 'flex';
    setTimeout(() => {
        modal.style.opacity = '1';
    }, 10);
}

function initializeTestimonialSlider() {
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.slider-dots .dot');
    const prevBtn = document.querySelector('.slider-prev');
    const nextBtn = document.querySelector('.slider-next');
    
    let currentSlide = 0;
    
    function showSlide(index) {
        // Hide all slides
        slides.forEach(slide => {
            slide.classList.remove('active');
        });
        
        // Remove active class from all dots
        dots.forEach(dot => {
            dot.classList.remove('active');
        });
        
        // Show current slide and activate dot
        slides[index].classList.add('active');
        dots[index].classList.add('active');
        currentSlide = index;
    }
    
    // Next slide
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            const nextIndex = (currentSlide + 1) % slides.length;
            showSlide(nextIndex);
        });
    }
    
    // Previous slide
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            const prevIndex = (currentSlide - 1 + slides.length) % slides.length;
            showSlide(prevIndex);
        });
    }
    
    // Dot navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
        });
    });
    
    // Auto slide every 5 seconds
    setInterval(() => {
        const nextIndex = (currentSlide + 1) % slides.length;
        showSlide(nextIndex);
    }, 5000);
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.opacity = '0';
        setTimeout(() => {
            modal.style.display = 'none';
        }, 300);
    }
}

// Export functions
window.initializePortfolio = initializePortfolio;
window.viewProjectDetails = viewProjectDetails;
window.closeModal = closeModal;