// Advanced 3D Team Page Implementation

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
    
    // Initialize team animations
    initTeamAnimations();
    
    // Initialize team filtering
    initTeamFiltering();
    
    // Initialize interactive team cards
    initInteractiveCards();
    
    // Initialize GSAP animations
    if (typeof gsap !== 'undefined') {
      initGSAPAnimations();
    }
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
    camera.position.z = 20;
    camera.position.y = 5;
    
    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ 
      canvas: canvas,
      alpha: true,
      antialias: true 
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    
    // Add OrbitControls for interactive rotation
    let controls;
    if (typeof THREE.OrbitControls !== 'undefined') {
      controls = new THREE.OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.05;
      controls.enableZoom = false;
      controls.autoRotate = true;
      controls.autoRotateSpeed = 0.3;
      controls.maxPolarAngle = Math.PI / 2;
    }
    
    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);
    
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(10, 20, 5);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    scene.add(directionalLight);
    
    // Create floating team avatars (3D spheres with faces)
    createFloatingAvatars(scene);
    
    // Create connection lines between avatars (team network)
    createTeamNetwork(scene);
    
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
      
      // Animate floating avatars
      animateFloatingAvatars();
      
      // Animate particles
      animateParticles();
      
      // Render scene
      renderer.render(scene, camera);
    }
    
    // Start animation
    animate();
    
    // Store references for animation
    let floatingAvatars = [];
    let particles = null;
    let teamConnections = [];
    
    // Create floating 3D avatars
    function createFloatingAvatars(scene) {
      const avatarCount = 8;
      const colors = [
        0x3a86ff, // Primary blue
        0x8338ec, // Secondary purple
        0xff006e, // Accent pink
        0x06d6a0, // Success green
        0xffbe0b, // Warning yellow
        0xfb5607  // Orange
      ];
      
      // Create avatars
      for (let i = 0; i < avatarCount; i++) {
        // Create a sphere for the head
        const headGeometry = new THREE.SphereGeometry(1, 32, 32);
        const headMaterial = new THREE.MeshPhongMaterial({
          color: colors[Math.floor(Math.random() * colors.length)],
          shininess: 100,
          transparent: true,
          opacity: 0.9
        });
        
        const head = new THREE.Mesh(headGeometry, headMaterial);
        head.castShadow = true;
        
        // Create simple face features
        // Eyes
        const eyeGeometry = new THREE.SphereGeometry(0.15, 16, 16);
        const eyeMaterial = new THREE.MeshBasicMaterial({ color: 0x000000 });
        
        const leftEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
        leftEye.position.set(0.3, 0.2, 0.9);
        
        const rightEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
        rightEye.position.set(-0.3, 0.2, 0.9);
        
        // Smile
        const smileCurve = new THREE.EllipseCurve(
          0, 0, // ax, aY
          0.4, 0.2, // xRadius, yRadius
          0, Math.PI, // aStartAngle, aEndAngle
          false, // aClockwise
          0 // aRotation
        );
        
        const smilePoints = smileCurve.getPoints(20);
        const smileGeometry = new THREE.BufferGeometry().setFromPoints(smilePoints);
        const smileMaterial = new THREE.LineBasicMaterial({ color: 0x000000 });
        const smile = new THREE.Line(smileGeometry, smileMaterial);
        smile.position.set(0, -0.2, 0.9);
        smile.rotation.z = Math.PI;
        
        // Create a group for the avatar
        const avatar = new THREE.Group();
        avatar.add(head);
        avatar.add(leftEye);
        avatar.add(rightEye);
        avatar.add(smile);
        
        // Random position in a sphere
        const radius = 15 + Math.random() * 5;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.random() * Math.PI;
        
        avatar.position.x = radius * Math.sin(phi) * Math.cos(theta);
        avatar.position.y = radius * Math.sin(phi) * Math.sin(theta);
        avatar.position.z = radius * Math.cos(phi);
        
        // Random rotation
        avatar.rotation.x = Math.random() * Math.PI;
        avatar.rotation.y = Math.random() * Math.PI;
        
        // Random scale
        const scale = 0.5 + Math.random() * 0.5;
        avatar.scale.set(scale, scale, scale);
        
        // Store animation properties
        avatar.userData = {
          speed: 0.1 + Math.random() * 0.2,
          rotationSpeedX: (Math.random() - 0.5) * 0.005,
          rotationSpeedY: (Math.random() - 0.5) * 0.005,
          rotationSpeedZ: (Math.random() - 0.5) * 0.005,
          floatAmplitude: 0.3 + Math.random() * 0.7,
          floatSpeed: 0.5 + Math.random() * 1,
          originalY: avatar.position.y,
          originalPosition: avatar.position.clone()
        };
        
        scene.add(avatar);
        floatingAvatars.push(avatar);
      }
    }
    
    // Animate floating avatars
    function animateFloatingAvatars() {
      const time = Date.now() * 0.001;
      
      floatingAvatars.forEach(avatar => {
        // Float up and down
        avatar.position.y = avatar.userData.originalY + 
          Math.sin(time * avatar.userData.floatSpeed) * avatar.userData.floatAmplitude;
        
        // Rotate
        avatar.rotation.x += avatar.userData.rotationSpeedX;
        avatar.rotation.y += avatar.userData.rotationSpeedY;
        avatar.rotation.z += avatar.userData.rotationSpeedZ;
        
        // Gentle orbit around center
        const angle = time * avatar.userData.speed;
        const radius = Math.sqrt(
          avatar.userData.originalPosition.x * avatar.userData.originalPosition.x + 
          avatar.userData.originalPosition.z * avatar.userData.originalPosition.z
        );
        
        avatar.position.x = avatar.userData.originalPosition.x * Math.cos(angle) - 
                           avatar.userData.originalPosition.z * Math.sin(angle);
        avatar.position.z = avatar.userData.originalPosition.x * Math.sin(angle) + 
                           avatar.userData.originalPosition.z * Math.cos(angle);
      });
    }
    
    // Create team network connections
    function createTeamNetwork(scene) {
      const lineMaterial = new THREE.LineBasicMaterial({
        color: 0x3a86ff,
        transparent: true,
        opacity: 0.2,
        linewidth: 1
      });
      
      // Create connections between avatars
      for (let i = 0; i < floatingAvatars.length; i++) {
        for (let j = i + 1; j < floatingAvatars.length; j++) {
          // Randomly connect avatars (40% chance)
          if (Math.random() > 0.6) {
            const points = [
              floatingAvatars[i].position,
              floatingAvatars[j].position
            ];
            
            const geometry = new THREE.BufferGeometry().setFromPoints(points);
            const line = new THREE.Line(geometry, lineMaterial);
            scene.add(line);
            teamConnections.push({ line, start: i, end: j });
          }
        }
      }
    }
    
    // Create particle system for background
    function createParticleSystem(scene) {
      const particleCount = 800;
      const particleGeometry = new THREE.BufferGeometry();
      const positions = new Float32Array(particleCount * 3);
      const colors = new Float32Array(particleCount * 3);
      const sizes = new Float32Array(particleCount);
      
      for (let i = 0; i < particleCount; i++) {
        // Random position in a large sphere
        const radius = 25 + Math.random() * 15;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        
        positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
        positions[i * 3 + 2] = radius * Math.cos(phi);
        
        // Random color (theme colors)
        const colorChoices = [
          new THREE.Color(0x3a86ff),
          new THREE.Color(0x8338ec),
          new THREE.Color(0xff006e),
          new THREE.Color(0x06d6a0),
          new THREE.Color(0xffbe0b)
        ];
        
        const color = colorChoices[Math.floor(Math.random() * colorChoices.length)];
        
        colors[i * 3] = color.r;
        colors[i * 3 + 1] = color.g;
        colors[i * 3 + 2] = color.b;
        
        // Random size
        sizes[i] = Math.random() * 0.2 + 0.1;
      }
      
      particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      particleGeometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
      
      const particleMaterial = new THREE.PointsMaterial({
        size: 0.1,
        vertexColors: true,
        transparent: true,
        opacity: 0.6,
        sizeAttenuation: true
      });
      
      particles = new THREE.Points(particleGeometry, particleMaterial);
      scene.add(particles);
      
      // Store particle positions for animation
      particles.userData = {
        originalPositions: positions.slice(),
        speeds: new Float32Array(particleCount)
      };
      
      // Initialize random speeds
      for (let i = 0; i < particleCount; i++) {
        particles.userData.speeds[i] = Math.random() * 0.01 + 0.005;
      }
    }
    
    // Animate particles
    function animateParticles() {
      if (!particles) return;
      
      const positions = particles.geometry.attributes.position.array;
      const time = Date.now() * 0.001;
      
      for (let i = 0; i < positions.length / 3; i++) {
        const idx = i * 3;
        const speed = particles.userData.speeds[i];
        
        // Gentle floating motion
        positions[idx + 1] += Math.sin(time + i) * speed;
        
        // Reset position if too far
        if (positions[idx + 1] > 30) {
          positions[idx + 1] = -30;
        }
      }
      
      particles.geometry.attributes.position.needsUpdate = true;
      
      // Update team connection lines
      teamConnections.forEach(conn => {
        const startPos = floatingAvatars[conn.start].position;
        const endPos = floatingAvatars[conn.end].position;
        
        conn.line.geometry.attributes.position.array[0] = startPos.x;
        conn.line.geometry.attributes.position.array[1] = startPos.y;
        conn.line.geometry.attributes.position.array[2] = startPos.z;
        conn.line.geometry.attributes.position.array[3] = endPos.x;
        conn.line.geometry.attributes.position.array[4] = endPos.y;
        conn.line.geometry.attributes.position.array[5] = endPos.z;
        
        conn.line.geometry.attributes.position.needsUpdate = true;
        
        // Pulsing opacity
        conn.line.material.opacity = 0.1 + Math.sin(time * 2) * 0.1;
      });
    }
  }
  
  // Team animations
  function initTeamAnimations() {
    // Animate team count numbers
    animateCounters();
    
    // Initialize hover effects for team cards
    initCardHoverEffects();
    
    // Initialize scroll animations
    initScrollAnimations();
  }
  
  // Animate number counters
  function animateCounters() {
    const teamCountElement = document.getElementById('teamCount');
    const expCountElement = document.getElementById('expCount');
    
    if (teamCountElement) {
      animateCounter(teamCountElement, 12, 2000);
    }
    
    if (expCountElement) {
      animateCounter(expCountElement, 75, 2500);
    }
    
    function animateCounter(element, target, duration) {
      let start = 0;
      const increment = target / (duration / 30);
      const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
          start = target;
          clearInterval(timer);
        }
        element.textContent = Math.floor(start);
      }, 30);
    }
  }
  
  // Initialize card hover effects
  function initCardHoverEffects() {
    const teamCards = document.querySelectorAll('.team-member-card, .leader-card');
    
    teamCards.forEach(card => {
      // 3D tilt effect on mouse move
      card.addEventListener('mousemove', function(e) {
        if (window.innerWidth < 768) return; // Disable on mobile
        
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateY = ((x - centerX) / centerX) * 5;
        const rotateX = ((centerY - y) / centerY) * 5;
        
        this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        this.style.transition = 'transform 0.1s ease';
      });
      
      card.addEventListener('mouseleave', function() {
        this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
        this.style.transition = 'transform 0.5s ease';
        
        // Reset after transition
        setTimeout(() => {
          this.style.transform = '';
          this.style.transition = '';
        }, 500);
      });
    });
  }
  
  // Initialize team filtering
  function initTeamFiltering() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const teamCards = document.querySelectorAll('.team-member-card');
    
    filterButtons.forEach(button => {
      button.addEventListener('click', function() {
        // Update active button
        filterButtons.forEach(btn => btn.classList.remove('active'));
        this.classList.add('active');
        
        const filter = this.getAttribute('data-filter');
        
        // Filter team cards
        teamCards.forEach(card => {
          const category = card.getAttribute('data-category');
          
          if (filter === 'all' || filter === category) {
            // Show with animation
            card.style.display = 'block';
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
            }, 10);
          } else {
            // Hide with animation
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            setTimeout(() => {
              card.style.display = 'none';
            }, 300);
          }
        });
      });
    });
  }
  
  // Initialize interactive team cards
  function initInteractiveCards() {
    // Add click event to view profile buttons
    const viewProfileButtons = document.querySelectorAll('.btn-view-profile');
    
    viewProfileButtons.forEach(button => {
      button.addEventListener('click', function(e) {
        e.stopPropagation();
        const card = this.closest('.leader-card');
        if (card) {
          card.querySelector('.leader-card-inner').style.transform = 'rotateY(180deg)';
        }
      });
    });
    
    // Add click event to connect buttons
    const connectButtons = document.querySelectorAll('.btn-connect');
    
    connectButtons.forEach(button => {
      button.addEventListener('click', function(e) {
        e.stopPropagation();
        
        // Create a ripple effect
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
        
        // Show connection message
        const memberName = this.closest('.member-details').querySelector('h3').textContent;
        alert(`Connecting you with ${memberName}...\n\nThis feature would open a direct messaging interface in a real application.`);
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
    
    // Allow clicking cards to flip them back
    const cards = document.querySelectorAll('.leader-card, .team-member-card');
    
    cards.forEach(card => {
      card.addEventListener('click', function(e) {
        // Don't flip if clicking on a button
        if (e.target.tagName === 'BUTTON' || e.target.closest('button')) {
          return;
        }
        
        const inner = this.querySelector('.leader-card-inner, .member-3d-container');
        if (inner) {
          const currentTransform = window.getComputedStyle(inner).transform;
          
          if (currentTransform === 'matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1)' || 
              currentTransform === 'none') {
            inner.style.transform = 'rotateY(180deg)';
          } else {
            inner.style.transform = 'rotateY(0deg)';
          }
        }
      });
    });
  }
  
  // Initialize GSAP animations
  function initGSAPAnimations() {
    // Animate hero section elements
    gsap.from('.hero-title', {
      duration: 1,
      y: 50,
      opacity: 0,
      delay: 0.3,
      ease: 'power3.out'
    });
    
    gsap.from('.hero-subtitle', {
      duration: 1,
      y: 30,
      opacity: 0,
      delay: 0.5,
      ease: 'power3.out'
    });
    
    gsap.from('.stat-item', {
      duration: 1,
      y: 40,
      opacity: 0,
      delay: 0.7,
      stagger: 0.2,
      ease: 'power3.out'
    });
    
    // Animate floating avatars
    gsap.to('.avatar', {
      y: '+=20',
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      stagger: 0.5
    });
    
    // Animate section headers on scroll
    if (typeof ScrollTrigger !== 'undefined') {
      // Animate section headers
      gsap.utils.toArray('.section-header').forEach(header => {
        gsap.from(header, {
          scrollTrigger: {
            trigger: header,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          },
          y: 50,
          opacity: 0,
          duration: 1,
          ease: 'power3.out'
        });
      });
      
      // Animate team cards on scroll
      gsap.utils.toArray('.leader-card, .team-member-card, .culture-card, .career-card').forEach(card => {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
          },
          y: 50,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
          stagger: 0.1
        });
      });
      
      // Parallax effect for hero section
      gsap.to('.hero-content', {
        scrollTrigger: {
          trigger: '.team-hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true
        },
        y: 100,
        ease: 'none'
      });
    }
  }
  
  // Initialize scroll animations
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
          
          // Stop observing after animation
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);
    
    // Observe elements for animation
    const elementsToAnimate = document.querySelectorAll(
      '.culture-card, .career-card, .team-cta, .career-cta'
    );
    
    elementsToAnimate.forEach(element => {
      observer.observe(element);
    });
    
    // Parallax effect on scroll
    window.addEventListener('scroll', function() {
      const scrolled = window.pageYOffset;
      
      // Parallax for floating avatars
      const avatars = document.querySelectorAll('.avatar');
      avatars.forEach((avatar, index) => {
        const speed = 0.1 + (index * 0.05);
        const yPos = scrolled * speed;
        avatar.style.transform = `translateY(${yPos}px)`;
      });
      
      // Parallax for hero content
      const heroContent = document.querySelector('.hero-content');
      if (heroContent) {
        const heroYPos = scrolled * 0.2;
        heroContent.style.transform = `translateY(${heroYPos}px) translateZ(${scrolled * 0.02}px)`;
      }
    });
  }