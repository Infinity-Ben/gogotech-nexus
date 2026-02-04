// Projects Page JavaScript

const projectsData = [
    {
        id: 1,
        title: "Banking Security Platform",
        category: "cybersecurity",
        status: "completed",
        year: "2023",
        description: "Implemented comprehensive security measures for a leading financial institution.",
        technologies: ["Network Security", "Data Encryption", "Compliance", "Firewall"],
        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        industry: "finance",
        duration: "4 months",
        client: "Confidential Financial Institution"
    },
    {
        id: 2,
        title: "Hotel Wi-Fi Network",
        category: "wifi",
        status: "completed",
        year: "2023",
        description: "Deployed secure Wi-Fi network across 5 hotel locations with voucher system.",
        technologies: ["Wi-Fi", "Hotspot", "M-Pesa", "Analytics"],
        image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        industry: "hospitality",
        duration: "2 months",
        client: "Hotel Chain"
    },
    {
        id: 3,
        title: "University Management System",
        category: "development",
        status: "completed",
        year: "2022",
        description: "Developed comprehensive system for student management and administration.",
        technologies: ["Java", "MySQL", "JavaFX", "Reporting"],
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        industry: "education",
        duration: "6 months",
        client: "Private University"
    },
    {
        id: 4,
        title: "Healthcare CRM System",
        category: "development",
        status: "ongoing",
        year: "2024",
        description: "Building custom CRM system for healthcare provider management.",
        technologies: ["React", "Node.js", "MongoDB", "API"],
        image: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        industry: "healthcare",
        duration: "5 months",
        client: "Healthcare Provider"
    },
    {
        id: 5,
        title: "Manufacturing Security Audit",
        category: "cybersecurity",
        status: "completed",
        year: "2024",
        description: "Comprehensive security audit and compliance assessment.",
        technologies: ["Security Audit", "Compliance", "Risk Assessment"],
        image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        industry: "manufacturing",
        duration: "1 month",
        client: "Industrial Manufacturer"
    },
    {
        id: 6,
        title: "Retail Chain Wi-Fi",
        category: "wifi",
        status: "ongoing",
        year: "2024",
        description: "Wi-Fi network installation for retail chain with analytics.",
        technologies: ["Wi-Fi", "Analytics", "Marketing", "Management"],
        image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        industry: "retail",
        duration: "3 months",
        client: "Retail Chain"
    },
    {
        id: 7,
        title: "Digital Transformation Strategy",
        category: "consulting",
        status: "completed",
        year: "2022",
        description: "Developed digital transformation roadmap for manufacturing company.",
        technologies: ["Strategy", "Process Automation", "Cloud", "Training"],
        image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        industry: "manufacturing",
        duration: "3 months",
        client: "Manufacturing Company"
    },
    {
        id: 8,
        title: "E-commerce Security",
        category: "cybersecurity",
        status: "completed",
        year: "2023",
        description: "Enhanced security for online retail platform.",
        technologies: ["Payment Security", "Fraud Detection", "SSL", "Encryption"],
        image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        industry: "retail",
        duration: "2 months",
        client: "E-commerce Platform"
    }
];

let currentCategory = 'all';
let currentStatus = 'all';
let currentYear = 'all';
let currentSort = 'newest';
let currentView = 'grid';

function initializeProjects() {
    renderProjects();
    setupEventListeners();
    updateProjectsCount();
}

function renderProjects() {
    const container = document.getElementById('projectsContainer');
    if (!container) return;
    
    // Filter projects
    let filteredProjects = projectsData.filter(project => {
        const matchesCategory = currentCategory === 'all' || project.category === currentCategory;
        const matchesStatus = currentStatus === 'all' || project.status === currentStatus;
        const matchesYear = currentYear === 'all' || project.year === currentYear;
        
        return matchesCategory && matchesStatus && matchesYear;
    });
    
    // Sort projects
    filteredProjects.sort((a, b) => {
        switch(currentSort) {
            case 'newest':
                return parseInt(b.year) - parseInt(a.year);
            case 'oldest':
                return parseInt(a.year) - parseInt(b.year);
            case 'name':
                return a.title.localeCompare(b.title);
            case 'category':
                return a.category.localeCompare(b.category);
            default:
                return 0;
        }
    });
    
    // Clear container
    container.innerHTML = '';
    
    // Update view mode
    container.className = `projects-container ${currentView}-view`;
    
    // Render projects
    filteredProjects.forEach(project => {
        const projectElement = createProjectElement(project);
        container.appendChild(projectElement);
    });
    
    // Update count
    updateProjectsCount(filteredProjects.length);
}

function createProjectElement(project) {
    const element = document.createElement('div');
    element.className = 'project-card';
    element.setAttribute('data-id', project.id);
    
    // Determine category details
    let categoryDetails = {
        icon: 'fas fa-code',
        text: 'Development',
        color: '#0066ff'
    };
    
    switch(project.category) {
        case 'cybersecurity':
            categoryDetails = {
                icon: 'fas fa-shield-alt',
                text: 'Cybersecurity',
                color: '#2ed573'
            };
            break;
        case 'wifi':
            categoryDetails = {
                icon: 'fas fa-wifi',
                text: 'Wi-Fi Solutions',
                color: '#7b61ff'
            };
            break;
        case 'consulting':
            categoryDetails = {
                icon: 'fas fa-chart-line',
                text: 'Consulting',
                color: '#ffa502'
            };
            break;
    }
    
    element.innerHTML = `
        <div class="project-image">
            <img src="${project.image}" alt="${project.title}">
            <div class="project-category-badge" style="background: ${categoryDetails.color}">
                <i class="${categoryDetails.icon}"></i>
                ${categoryDetails.text}
            </div>
        </div>
        <div class="project-content">
            <h3>${project.title}</h3>
            <p class="project-description">${project.description}</p>
            
            <div class="project-meta">
                <span class="project-date">
                    <i class="fas fa-calendar"></i>
                    ${project.year} • ${project.duration}
                </span>
                <span class="project-status ${project.status}">${project.status.charAt(0).toUpperCase() + project.status.slice(1)}</span>
            </div>
            
            <div class="project-tech">
                ${project.technologies.map(tech => `<span>${tech}</span>`).join('')}
            </div>
            
            <div class="project-actions">
                <button class="btn-primary" onclick="viewProject(${project.id})">
                    <i class="fas fa-eye"></i>
                    View Details
                </button>
                <button class="btn-secondary" onclick="viewCaseStudy(${project.id})">
                    <i class="fas fa-file-alt"></i>
                    Case Study
                </button>
            </div>
        </div>
    `;
    
    return element;
}

function setupEventListeners() {
    // Category filter
    const categoryFilter = document.getElementById('categoryFilter');
    if (categoryFilter) {
        categoryFilter.addEventListener('change', (e) => {
            currentCategory = e.target.value;
            renderProjects();
        });
    }
    
    // Status filter
    const statusFilter = document.getElementById('statusFilter');
    if (statusFilter) {
        statusFilter.addEventListener('change', (e) => {
            currentStatus = e.target.value;
            renderProjects();
        });
    }
    
    // Year filter
    const yearFilter = document.getElementById('yearFilter');
    if (yearFilter) {
        yearFilter.addEventListener('change', (e) => {
            currentYear = e.target.value;
            renderProjects();
        });
    }
    
    // Clear filters
    const clearFiltersBtn = document.getElementById('clearFilters');
    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', () => {
            currentCategory = 'all';
            currentStatus = 'all';
            currentYear = 'all';
            
            if (categoryFilter) categoryFilter.value = 'all';
            if (statusFilter) statusFilter.value = 'all';
            if (yearFilter) yearFilter.value = 'all';
            
            renderProjects();
        });
    }
    
    // Sort options
    const sortBy = document.getElementById('sortBy');
    if (sortBy) {
        sortBy.addEventListener('change', (e) => {
            currentSort = e.target.value;
            renderProjects();
        });
    }
    
    // View toggle
    const viewButtons = document.querySelectorAll('.view-btn');
    viewButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active button
            viewButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Update view
            currentView = button.getAttribute('data-view');
            renderProjects();
        });
    });
    
    // Pagination buttons
    const paginationButtons = document.querySelectorAll('.pagination-btn:not(:disabled)');
    paginationButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active button
            document.querySelectorAll('.pagination-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            
            if (!button.querySelector('i')) {
                button.classList.add('active');
            }
            
            // In a real application, this would load the corresponding page
            // For now, we'll just show a message
            console.log('Loading page:', button.textContent);
        });
    });
}

function updateProjectsCount(count) {
    const countElement = document.getElementById('projectsCount');
    if (countElement) {
        const totalCount = count || projectsData.length;
        countElement.textContent = `Showing ${totalCount} Projects`;
    }
}

function viewProject(projectId) {
    const project = projectsData.find(p => p.id === projectId);
    if (!project) return;
    
    const modal = document.getElementById('projectModal');
    const content = document.getElementById('projectModalContent');
    
    // Determine industry icon
    let industryIcon = 'fas fa-building';
    switch(project.industry) {
        case 'finance':
            industryIcon = 'fas fa-university';
            break;
        case 'education':
            industryIcon = 'fas fa-graduation-cap';
            break;
        case 'healthcare':
            industryIcon = 'fas fa-heartbeat';
            break;
        case 'manufacturing':
            industryIcon = 'fas fa-industry';
            break;
        case 'retail':
            industryIcon = 'fas fa-store';
            break;
        case 'hospitality':
            industryIcon = 'fas fa-hotel';
            break;
    }
    
    content.innerHTML = `
        <div class="project-detail-modal">
            <div class="project-header">
                <div class="project-badges">
                    <span class="project-category">${project.category}</span>
                    <span class="project-status ${project.status}">${project.status}</span>
                </div>
                <h2>${project.title}</h2>
                <div class="project-meta-details">
                    <span><i class="fas fa-calendar"></i> ${project.year}</span>
                    <span><i class="fas fa-clock"></i> ${project.duration}</span>
                    <span><i class="${industryIcon}"></i> ${project.industry}</span>
                    <span><i class="fas fa-user-tie"></i> ${project.client}</span>
                </div>
            </div>
            
            <div class="project-content-detail">
                <div class="project-image-detail">
                    <img src="${project.image}" alt="${project.title}">
                </div>
                
                <div class="project-description-detail">
                    <h3>Project Overview</h3>
                    <p>${project.description}</p>
                    
                    <div class="project-objectives">
                        <h4>Objectives</h4>
                        <ul>
                            <li>Enhance security and compliance measures</li>
                            <li>Improve operational efficiency</li>
                            <li>Ensure scalability for future growth</li>
                            <li>Provide comprehensive training and support</li>
                        </ul>
                    </div>
                    
                    <div class="project-technologies-detail">
                        <h4>Technologies Used</h4>
                        <div class="tech-tags-detail">
                            ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                        </div>
                    </div>
                    
                    <div class="project-results-detail">
                        <h4>Key Results</h4>
                        <div class="results-grid-detail">
                            <div class="result-item">
                                <i class="fas fa-shield-alt"></i>
                                <div>
                                    <h5>100%</h5>
                                    <p>Security Compliance</p>
                                </div>
                            </div>
                            <div class="result-item">
                                <i class="fas fa-chart-line"></i>
                                <div>
                                    <h5>40%</h5>
                                    <p>Efficiency Improvement</p>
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
                </div>
            </div>
            
            <div class="project-actions-detail">
                <button class="btn-primary" onclick="viewCaseStudy(${project.id})">
                    <i class="fas fa-file-alt"></i>
                    View Full Case Study
                </button>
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

function viewCaseStudy(projectId) {
    // In a real application, this would navigate to the case study page
    // For now, we'll show an alert
    alert(`Case study for project ${projectId} would open in a new page.`);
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
window.initializeProjects = initializeProjects;
window.viewProject = viewProject;
window.viewCaseStudy = viewCaseStudy;
window.closeModal = closeModal;