// Advanced 3D Vision Page Implementation

document.addEventListener('DOMContentLoaded', function() {
    // Initialize mobile menu
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuBtn) {
      mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        mobileMenuBtn.innerHTML = navMenu.classList.contains('active') 
          ? '<i class="fas fa-times"></i>' 
          : '<i class="fas fa-bars"></i>';
      });
    }
    
    // Set current year in footer
    document.getElementById('currentYear').textContent = new Date().getFullYear();
    
    // Initialize 3D scene
    init3DScene();
    
    // Initialize scroll animations
    initScrollAnimations();
    
    // Initialize interactive elements
    initInteractiveElements();
  });
  
  // 3D Scene with Three.js
  function init3DScene() {
    // Check if Three.js is available
    if (typeof THREE === 'undefined') {
      console.warn('Three.js not loaded, skipping 3D scene initialization');
      return;
    }
    
    // Get canvas element
    const canvas = document.getElementById('threeCanvas');
    if (!canvas) return;
    
    // Scene setup
    const scene = new THREE.Scene();
    
    // Camera setup
    const camera = new THREE.PerspectiveCamera(
      75, // Field of view
      window.innerWidth / window.innerHeight, // Aspect ratio
      0.1, // Near clipping plane
      1000 // Far clipping plane
    );
    camera.position.z = 15;
    camera.position.y = 5;
    
    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ 
      canvas: canvas,
      alpha: true,
      antialias: true 
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    
    // Add OrbitControls for interactive rotation
    let controls;
    if (typeof THREE.OrbitControls !== 'undefined') {
      controls = new THREE.OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.05;
      controls.enableZoom = false;
      controls.autoRotate = true;
      controls.autoRotateSpeed = 0.5;
    }
    
    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);
    
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(10, 20, 5);
    scene.add(directionalLight);
    
    // Create a tech-themed 3D scene with floating elements
    createFloatingElements(scene);
    
    // Create a central globe representing Africa's tech future
    createGlobe(scene);
    
    // Create particle system for background
    createParticleSystem(scene);
    
    // Handle window resize
    window.addEventListener('resize', function() {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });
    
    // Animation loop
    function animate() {
      requestAnimationFrame(animate);
      
      // Update controls if available
      if (controls) controls.update();
      
      // Animate floating elements
      animateFloatingElements();
      
      // Render scene
      renderer.render(scene, camera);
    }
    
    // Start animation
    animate();
    
    // Store references for animation
    let floatingElements = [];
    let particles;
    
    // Create floating geometric elements
    function createFloatingElements(scene) {
      const geometries = [
        new THREE.IcosahedronGeometry(0.8, 0),
        new THREE.BoxGeometry(1.2, 1.2, 1.2),
        new THREE.ConeGeometry(0.8, 1.5, 8),
        new THREE.TorusGeometry(1, 0.3, 8, 12),
        new THREE.OctahedronGeometry(0.9, 0),
        new THREE.TetrahedronGeometry(1, 0)
      ];
      
      const colors = [
        0x3a86ff, // Primary blue
        0x8338ec, // Secondary purple
        0xff006e, // Accent pink
        0x06d6a0, // Success green
        0xffbe0b, // Warning yellow
        0xfb5607  // Orange
      ];
      
      // Create 15 floating elements
      for (let i = 0; i < 15; i++) {
        const geometry = geometries[Math.floor(Math.random() * geometries.length)];
        const material = new THREE.MeshPhongMaterial({
          color: colors[Math.floor(Math.random() * colors.length)],
          shininess: 100,
          transparent: true,
          opacity: 0.7
        });
        
        const element = new THREE.Mesh(geometry, material);
        
        // Random position in a sphere
        const radius = 12 + Math.random() * 8;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.random() * Math.PI;
        
        element.position.x = radius * Math.sin(phi) * Math.cos(theta);
        element.position.y = radius * Math.sin(phi) * Math.sin(theta);
        element.position.z = radius * Math.cos(phi);
        
        // Random rotation
        element.rotation.x = Math.random() * Math.PI;
        element.rotation.y = Math.random() * Math.PI;
        
        // Random scale
        const scale = 0.5 + Math.random() * 0.8;
        element.scale.set(scale, scale, scale);
        
        // Store animation properties
        element.userData = {
          speed: 0.2 + Math.random() * 0.3,
          rotationSpeedX: (Math.random() - 0.5) * 0.01,
          rotationSpeedY: (Math.random() - 0.5) * 0.01,
          rotationSpeedZ: (Math.random() - 0.5) * 0.01,
          floatAmplitude: 0.5 + Math.random() * 1,
          floatSpeed: 0.5 + Math.random() * 1,
          originalY: element.position.y
        };
        
        scene.add(element);
        floatingElements.push(element);
      }
    }
    
    // Animate floating elements
    function animateFloatingElements() {
      const time = Date.now() * 0.001;
      
      floatingElements.forEach(element => {
        // Float up and down
        element.position.y = element.userData.originalY + 
          Math.sin(time * element.userData.floatSpeed) * element.userData.floatAmplitude;
        
        // Rotate
        element.rotation.x += element.userData.rotationSpeedX;
        element.rotation.y += element.userData.rotationSpeedY;
        element.rotation.z += element.userData.rotationSpeedZ;
        
        // Orbit around center
        const angle = time * element.userData.speed;
        const radius = Math.sqrt(
          element.position.x * element.position.x + 
          element.position.z * element.position.z
        );
        
        element.position.x = Math.cos(angle) * radius;
        element.position.z = Math.sin(angle) * radius;
      });
    }
    
    // Create a globe with tech network connections
    function createGlobe(scene) {
      // Create globe (sphere)
      const globeGeometry = new THREE.SphereGeometry(4, 32, 32);
      const globeMaterial = new THREE.MeshPhongMaterial({
        color: 0x1e3a8a,
        transparent: true,
        opacity: 0.2,
        wireframe: true,
        wireframeLinewidth: 1
      });
      
      const globe = new THREE.Mesh(globeGeometry, globeMaterial);
      scene.add(globe);
      
      // Add inner glow
      const innerGlowGeometry = new THREE.SphereGeometry(3.9, 32, 32);
      const innerGlowMaterial = new THREE.MeshBasicMaterial({
        color: 0x3a86ff,
        transparent: true,
        opacity: 0.1
      });
      
      const innerGlow = new THREE.Mesh(innerGlowGeometry, innerGlowMaterial);
      scene.add(innerGlow);
      
      // Create connection lines (tech network)
      const linesMaterial = new THREE.LineBasicMaterial({
        color: 0x3a86ff,
        transparent: true,
        opacity: 0.3
      });
      
      // Create 30 random connection points on the globe
      const connectionPoints = [];
      for (let i = 0; i < 30; i++) {
        const phi = Math.acos(-1 + (2 * i) / 30);
        const theta = Math.sqrt(30 * Math.PI) * phi;
        
        const x = 4 * Math.sin(phi) * Math.cos(theta);
        const y = 4 * Math.sin(phi) * Math.sin(theta);
        const z = 4 * Math.cos(phi);
        
        connectionPoints.push(new THREE.Vector3(x, y, z));
      }
      
      // Create connections between points
      for (let i = 0; i < connectionPoints.length; i++) {
        for (let j = i + 1; j < connectionPoints.length; j++) {
          // Randomly connect points (30% chance)
          if (Math.random() > 0.7) {
            const points = [
              connectionPoints[i],
              connectionPoints[j]
            ];
            
            const geometry = new THREE.BufferGeometry().setFromPoints(points);
            const line = new THREE.Line(geometry, linesMaterial);
            scene.add(line);
          }
        }
      }
      
      // Store globe for animation
      globe.userData = {
        rotationSpeed: 0.001
      };
      
      // Animate globe rotation
      function animateGlobe() {
        globe.rotation.y += globe.userData.rotationSpeed;
        innerGlow.rotation.y += globe.userData.rotationSpeed * 1.5;
      }
      
      // Add to animation loop
      const originalAnimate = animateFloatingElements;
      animateFloatingElements = function() {
        originalAnimate();
        animateGlobe();
      };
    }
    
    // Create particle system for background
    function createParticleSystem(scene) {
      const particleCount = 1000;
      const particles = new THREE.BufferGeometry();
      const positions = new Float32Array(particleCount * 3);
      const colors = new Float32Array(particleCount * 3);
      
      for (let i = 0; i < particleCount; i++) {
        // Random position in a large sphere
        const radius = 30 + Math.random() * 20;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        
        positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
        positions[i * 3 + 2] = radius * Math.cos(phi);
        
        // Random color (blue/purple theme)
        const color = new THREE.Color(
          Math.random() > 0.5 ? 0x3a86ff : 0x8338ec
        );
        
        colors[i * 3] = color.r;
        colors[i * 3 + 1] = color.g;
        colors[i * 3 + 2] = color.b;
      }
      
      particles.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      particles.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      
      const particleMaterial = new THREE.PointsMaterial({
        size: 0.1,
        vertexColors: true,
        transparent: true,
        opacity: 0.5
      });
      
      const particleSystem = new THREE.Points(particles, particleMaterial);
      scene.add(particleSystem);
    }
  }
  
  // Scroll animations
  function initScrollAnimations() {
    // Create Intersection Observer for scroll animations
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animated');
          
          // Special handling for progress bars
          if (entry.target.querySelector('.progress')) {
            animateProgressBar(entry.target.querySelector('.progress'));
          }
          
          // Special handling for timeline items
          if (entry.target.classList.contains('timeline-item')) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateZ(10px)';
          }
          
          // Stop observing after animation
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);
    
    // Observe elements for animation
    const elementsToAnimate = document.querySelectorAll(
      '.stat-item, .value-item, .pillar-card, .impact-card, .value-card, .join-option, .timeline-item'
    );
    
    elementsToAnimate.forEach(element => {
      observer.observe(element);
    });
    
    // Animate progress bars
    function animateProgressBar(progressBar) {
      const targetWidth = progressBar.style.width;
      progressBar.style.width = '0%';
      
      setTimeout(() => {
        progressBar.style.transition = 'width 1.5s ease-out';
        progressBar.style.width = targetWidth;
      }, 300);
    }
    
    // Parallax effect on scroll
    window.addEventListener('scroll', function() {
      const scrolled = window.pageYOffset;
      const parallaxElements = document.querySelectorAll('[data-parallax]');
      
      parallaxElements.forEach(element => {
        const speed = element.dataset.parallaxSpeed || 0.5;
        const yPos = -(scrolled * speed);
        element.style.transform = `translateY(${yPos}px) translateZ(0)`;
      });
      
      // Add parallax to hero section
      const heroContent = document.querySelector('.hero-content');
      if (heroContent) {
        const heroYPos = scrolled * 0.3;
        heroContent.style.transform = `translateY(${heroYPos}px) translateZ(${scrolled * 0.05}px)`;
      }
    });
  }
  
  // Interactive elements
  function initInteractiveElements() {
    // Add hover 3D effect to cards
    const interactiveCards = document.querySelectorAll('.pillar-card, .impact-card, .value-card, .join-option');
    
    interactiveCards.forEach(card => {
      card.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateY = ((x - centerX) / centerX) * 3;
        const rotateX = ((centerY - y) / centerY) * 3;
        
        this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(20px)`;
      });
      
      card.addEventListener('mouseleave', function() {
        this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
        setTimeout(() => {
          this.style.transform = '';
        }, 300);
      });
    });
    
    // Add click effect to buttons
    const buttons = document.querySelectorAll('.btn-primary, .btn-secondary, .btn-tertiary, .btn-support');
    
    buttons.forEach(button => {
      button.addEventListener('click', function(e) {
        // Create ripple effect
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
          position: absolute;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.7);
          transform: scale(0);
          animation: ripple-animation 0.6s linear;
          width: ${size}px;
          height: ${size}px;
          top: ${y}px;
          left: ${x}px;
          pointer-events: none;
        `;
        
        this.appendChild(ripple);
        
        // Remove ripple after animation
        setTimeout(() => {
          ripple.remove();
        }, 600);
      });
    });
    
    // Add CSS for ripple animation
    const style = document.createElement('style');
    style.textContent = `
      @keyframes ripple-animation {
        to {
          transform: scale(4);
          opacity: 0;
        }
      }
    `;
    document.head.appendChild(style);
    
    // Animate stats counter
    const statNumbers = document.querySelectorAll('.stat-item h3');
    
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const statItem = entry.target.closest('.stat-item');
          const numberElement = statItem.querySelector('h3');
          const targetNumber = parseInt(numberElement.textContent);
          
          animateCounter(numberElement, targetNumber);
          statsObserver.unobserve(statItem);
        }
      });
    }, { threshold: 0.5 });
    
    document.querySelectorAll('.stat-item').forEach(item => {
      statsObserver.observe(item);
    });
    
    function animateCounter(element, target) {
      let current = 0;
      const increment = target / 50;
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        element.textContent = Math.floor(current);
      }, 30);
    }
    
    // Timeline interaction
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    timelineItems.forEach(item => {
      item.addEventListener('click', function() {
        timelineItems.forEach(i => i.classList.remove('active'));
        this.classList.add('active');
        
        // Animate the active item
        this.style.transform = 'translateZ(20px)';
        setTimeout(() => {
          this.style.transform = 'translateZ(10px)';
        }, 300);
      });
    });
  }