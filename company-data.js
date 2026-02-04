// ===== GogoTech Nexus - Company Data =====

const GogoTechNexusData = {
    // Company Information
    company: {
        name: "GogoTech Nexus",
        tagline: "Building Africa's Tech Future",
        description: "A Kenyan technology company focused on creating innovative solutions that solve real African problems through technology, cybersecurity, and digital transformation.",
        mission: "To empower African businesses and communities through accessible, secure, and innovative technology solutions.",
        vision: "To become East Africa's leading provider of cybersecurity and digital transformation solutions by 2030.",
        values: [
            "Innovation with Purpose",
            "Security First",
            "Community Impact",
            "Continuous Learning",
            "Excellence in Execution"
        ],
        founded: "2022",
        location: "Nairobi, Kenya",
        contact: {
            email: "contact@gogotechnexus.com",
            phone: "+254 700 000 000",
            address: "Nairobi, Kenya"
        }
    },
    
    // Team Members
    team: [
        {
            id: "benson-gogo",
            name: "Benson Gogo",
            role: "Founder & Lead Developer",
            bio: "Computer science student, cybersecurity enthusiast, and full-stack developer with expertise in Java, Python, and web technologies.",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80",
            skills: ["Java", "Python", "JavaScript", "Cybersecurity", "UI/UX"],
            social: {
                twitter: "#",
                linkedin: "#",
                github: "#"
            }
        },
        {
            id: "placeholder-1",
            name: "Position Available",
            role: "Cybersecurity Specialist",
            bio: "Join our team to help build secure systems for African businesses.",
            image: "https://images.unsplash.com/photo-1557862921-37829c790f19?ixlib=rb-1.2.1&auto=format&fit=crop&w-400&q=80",
            skills: ["Security", "Networking", "Penetration Testing"],
            hiring: true
        },
        {
            id: "placeholder-2",
            name: "Position Available",
            role: "Frontend Developer",
            bio: "Help us create beautiful, responsive interfaces for our products.",
            image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80",
            skills: ["React", "Vue.js", "UI Design"],
            hiring: true
        }
    ],
    
    // Services
    services: [
        {
            id: "cybersecurity",
            title: "Cybersecurity Solutions",
            description: "Comprehensive security services to protect your digital assets",
            icon: "fas fa-shield-alt",
            features: [
                "Security Audits & Vulnerability Assessment",
                "Network Security Configuration",
                "Penetration Testing",
                "Security Policy Development",
                "Employee Security Training",
                "Incident Response Planning"
            ],
            packages: [
                {
                    name: "Basic Security Audit",
                    price: "KES 25,000",
                    features: ["Basic vulnerability scan", "Security report", "Recommendations"]
                },
                {
                    name: "Comprehensive Security Package",
                    price: "KES 75,000",
                    features: ["Full penetration test", "Security training", "Policy development", "3-month support"]
                }
            ]
        },
        {
            id: "development",
            title: "Custom Software Development",
            description: "Tailored software solutions for your business needs",
            icon: "fas fa-code",
            features: [
                "Web Application Development",
                "Mobile App Development",
                "Business Management Systems",
                "E-commerce Solutions",
                "API Development & Integration",
                "Legacy System Modernization"
            ],
            packages: [
                {
                    name: "Basic Website",
                    price: "KES 35,000",
                    features: ["5-page website", "Responsive design", "Contact form", "1-year hosting"]
                },
                {
                    name: "Custom Web Application",
                    price: "Custom Quote",
                    features: ["Full requirements analysis", "Custom development", "Testing & deployment", "6-month support"]
                }
            ]
        },
        {
            id: "wifi-solutions",
            title: "Wi-Fi & Network Solutions",
            description: "Reliable internet access solutions for businesses",
            icon: "fas fa-wifi",
            features: [
                "Voucher-based Hotspot Systems",
                "Business Wi-Fi Setup",
                "Network Monitoring & Management",
                "Guest Network Solutions",
                "Bandwidth Management",
                "Network Security"
            ],
            packages: [
                {
                    name: "Small Business Wi-Fi",
                    price: "KES 50,000",
                    features: ["Equipment setup", "Basic network configuration", "1-month support"]
                },
                {
                    name: "Voucher Hotspot System",
                    price: "KES 150,000",
                    features: ["Complete hotspot system", "Admin dashboard", "M-Pesa integration", "3-month support"]
                }
            ]
        },
        {
            id: "consulting",
            title: "Technology Consulting",
            description: "Strategic guidance for your technology journey",
            icon: "fas fa-chart-line",
            features: [
                "Digital Transformation Strategy",
                "Technology Stack Selection",
                "IT Infrastructure Planning",
                "Cloud Migration Consulting",
                "Budget Planning & ROI Analysis",
                "Vendor Selection Assistance"
            ],
            packages: [
                {
                    name: "Strategy Session",
                    price: "KES 15,000",
                    features: ["2-hour consultation", "Technology assessment", "Strategic recommendations"]
                },
                {
                    name: "Digital Transformation Plan",
                    price: "KES 50,000",
                    features: ["Comprehensive assessment", "3-year roadmap", "Implementation plan", "Budget analysis"]
                }
            ]
        }
    ],
    
    // Portfolio Projects
    projects: [
        {
            id: "gogotech-wifi",
            title: "GogoTech Wi-Fi Hotspot System",
            category: "Network Solution",
            description: "A complete voucher-based internet access system for businesses and institutions",
            fullDescription: "This system allows businesses to monetize their internet connection by selling time-based vouchers to customers. Features include M-Pesa integration, real-time usage analytics, and a comprehensive admin dashboard.",
            status: "Live",
            date: "2023",
            technologies: ["Firebase", "JavaScript", "HTML/CSS", "Node.js", "M-Pesa API"],
            features: [
                "Voucher generation and management",
                "M-Pesa payment integration",
                "Real-time usage monitoring",
                "Admin dashboard with analytics",
                "Multi-venue support",
                "Customer management system"
            ],
            demoUrl: "https://demo.gogotechnexus.com/wifi",
            githubUrl: "#",
            image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
            gradient: "linear-gradient(135deg, #0066ff, #00d4ff)"
        },
        {
            id: "student-management",
            title: "Student Management System",
            category: "Education Software",
            description: "Comprehensive system for managing student records, grades, and reporting",
            fullDescription: "Built for educational institutions, this system streamlines student administration, grading, reporting, and communication between teachers, students, and parents.",
            status: "Completed",
            date: "2022",
            technologies: ["Java", "MySQL", "JavaFX", "Spring Boot"],
            features: [
                "Student records management",
                "Gradebook and transcript generation",
                "Attendance tracking",
                "Fee management",
                "Parent-teacher communication portal",
                "Report generation"
            ],
            demoUrl: "#",
            githubUrl: "#",
            image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
            gradient: "linear-gradient(135deg, #7b61ff, #a991ff)"
        },
        {
            id: "art-gallery",
            title: "Art Gallery Management System",
            category: "E-commerce",
            description: "Online platform for artists to showcase and sell their work",
            fullDescription: "A digital marketplace connecting artists with art lovers. Features include artist portfolios, secure payments, M-Pesa integration, and admin tools for gallery management.",
            status: "In Development",
            date: "2024",
            technologies: ["React", "Node.js", "MongoDB", "M-Pesa API"],
            features: [
                "Artist portfolio management",
                "Online art gallery",
                "Secure payment processing",
                "M-Pesa integration",
                "Order management system",
                "Artist commission tracking"
            ],
            demoUrl: "#",
            githubUrl: "#",
            image: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
            gradient: "linear-gradient(135deg, #ff4d8d, #ff7eb3)"
        },
        {
            id: "cyber-lab",
            title: "Cybersecurity Training Lab",
            category: "Education Platform",
            description: "Interactive platform for learning cybersecurity concepts",
            fullDescription: "A hands-on learning environment where users can practice cybersecurity skills in safe, simulated environments. Includes tutorials, challenges, and progress tracking.",
            status: "Planning",
            date: "2024",
            technologies: ["Python", "Django", "Docker", "Kali Linux"],
            features: [
                "Interactive cybersecurity challenges",
                "Virtual lab environments",
                "Progress tracking",
                "Skill assessment",
                "Community forums",
                "Certification preparation"
            ],
            demoUrl: "#",
            githubUrl: "#",
            image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
            gradient: "linear-gradient(135deg, #2ed573, #7bed9f)"
        }
    ],
    
    // Products (Current & Future)
    products: [
        {
            id: "wifi-pro",
            name: "GogoTech Wi-Fi Pro",
            category: "SaaS",
            description: "Enterprise-grade Wi-Fi management solution",
            status: "Live",
            launchDate: "2023",
            pricing: {
                monthly: "KES 5,000",
                annual: "KES 50,000"
            },
            features: [
                "Unlimited voucher generation",
                "Advanced analytics dashboard",
                "Multi-location management",
                "API access",
                "Priority support"
            ],
            roadmap: [
                { date: "Q2 2024", feature: "WhatsApp integration" },
                { date: "Q3 2024", feature: "Bulk SMS notifications" },
                { date: "Q4 2024", feature: "Advanced reporting" }
            ]
        },
        {
            id: "secureflow-cms",
            name: "SecureFlow CMS",
            category: "CMS",
            description: "Security-focused content management system",
            status: "In Development",
            launchDate: "Q4 2024",
            pricing: {
                starter: "KES 15,000",
                business: "KES 45,000",
                enterprise: "Custom"
            },
            features: [
                "Built-in security features",
                "Localized for Kenyan market",
                "Easy content management",
                "Mobile-responsive",
                "Regular security updates"
            ],
            roadmap: [
                { date: "July 2024", feature: "Beta release" },
                { date: "September 2024", feature: "Security audit" },
                { date: "November 2024", feature: "Public launch" }
            ]
        },
        {
            id: "jiranipay",
            name: "JiraniPay",
            category: "Fintech",
            description: "Localized mobile payment solution",
            status: "Planning",
            launchDate: "2025",
            fundingRequired: "KES 2,000,000",
            features: [
                "USSD and app-based payments",
                "Offline transaction support",
                "Zero transaction fees for small amounts",
                "Community savings features",
                "Business analytics"
            ],
            impact: "Aims to serve 10,000 users in first year, focusing on underserved communities"
        }
    ],
    
    // Investment Opportunities
    investments: [
        {
            id: "seed-round",
            name: "Seed Funding Round",
            type: "Equity",
            target: "KES 5,000,000",
            raised: "KES 500,000",
            deadline: "December 2024",
            description: "Funding for product development and team expansion",
            useOfFunds: [
                "Product development: 40%",
                "Marketing & sales: 30%",
                "Team expansion: 20%",
                "Operational costs: 10%"
            ],
            terms: "10-15% equity for seed investors",
            roi: "Projected 5x return in 5 years"
        },
        {
            id: "product-grant",
            name: "Product Development Grant",
            type: "Grant",
            target: "KES 1,000,000",
            raised: "KES 200,000",
            deadline: "Ongoing",
            description: "Funding specifically for JiraniPay development",
            useOfFunds: [
                "Development team: 50%",
                "Infrastructure: 30%",
                "Compliance & licensing: 20%"
            ],
            terms: "Non-equity based, impact-focused",
            benefits: "Recognition as development partner, impact reports"
        }
    ],
    
    // Statistics & Metrics
    metrics: {
        revenue2023: "KES 250,000",
        revenue2024Target: "KES 1,000,000",
        clientsServed: 25,
        projectsCompleted: 15,
        teamSize: 3,
        customerSatisfaction: "95%",
        growthRate: "300% YoY"
    },
    
    // Partnerships
    partnerships: [
        {
            name: "Local ISP Partner",
            type: "Technology",
            description: "Infrastructure partnership for Wi-Fi deployment"
        },
        {
            name: "Cybersecurity Training Institute",
            type: "Education",
            description: "Joint training programs and certification"
        },
        {
            name: "M-Pesa Integration",
            type: "Payment",
            description: "Official integration partner for payment solutions"
        }
    ]
};

// Export data for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = GogoTechNexusData;
} else {
    window.GogoTechNexusData = GogoTechNexusData;
}