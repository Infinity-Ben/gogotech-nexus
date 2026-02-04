// ===== Three.js 3D Scene =====

class ThreeScene {
    constructor() {
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.controls = null;
        this.particles = null;
        this.isActive = true;
        
        this.init();
    }
    
    init() {
        // Create scene
        this.scene = new THREE.Scene();
        
        // Create camera
        this.camera = new THREE.PerspectiveCamera(
            75,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        );
        this.camera.position.z = 5;
        
        // Create renderer
        this.renderer = new THREE.WebGLRenderer({
            canvas: document.getElementById('threeCanvas'),
            alpha: true,
            antialias: true
        });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.setClearColor(0x000000, 0);
        
        // Add controls
        this.controls = new THREE.OrbitControls(this.camera, this.renderer.domElement);
        this.controls.enableZoom = false;
        this.controls.enablePan = false;
        this.controls.autoRotate = true;
        this.controls.autoRotateSpeed = 0.5;
        
        // Add lighting
        this.addLights();
        
        // Add 3D objects
        this.addGeometricObjects();
        
        // Add particle system
        this.createParticles();
        
        // Start animation loop
        this.animate();
        
        // Handle window resize
        window.addEventListener('resize', () => this.onResize());
    }
    
    addLights() {
        // Ambient light
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
        this.scene.add(ambientLight);
        
        // Directional light
        const directionalLight = new THREE.DirectionalLight(0x00d4ff, 0.8);
        directionalLight.position.set(5, 5, 5);
        this.scene.add(directionalLight);
        
        // Point lights
        const pointLight1 = new THREE.PointLight(0x7b61ff, 0.6, 100);
        pointLight1.position.set(-5, -5, 5);
        this.scene.add(pointLight1);
        
        const pointLight2 = new THREE.PointLight(0xff4d8d, 0.6, 100);
        pointLight2.position.set(5, 5, -5);
        this.scene.add(pointLight2);
    }
    
    addGeometricObjects() {
        // Create a central geometric structure
        const geometry = new THREE.IcosahedronGeometry(1, 0);
        const material = new THREE.MeshPhongMaterial({
            color: 0x00d4ff,
            emissive: 0x0077ff,
            shininess: 100,
            transparent: true,
            opacity: 0.6,
            wireframe: true
        });
        
        this.mainObject = new THREE.Mesh(geometry, material);
        this.scene.add(this.mainObject);
        
        // Add smaller orbiting objects
        for (let i = 0; i < 6; i++) {
            const geometry = new THREE.TetrahedronGeometry(0.3, 0);
            const material = new THREE.MeshPhongMaterial({
                color: i % 2 === 0 ? 0x7b61ff : 0xff4d8d,
                emissive: i % 2 === 0 ? 0x4d3bb0 : 0xff2d6f,
                shininess: 50,
                transparent: true,
                opacity: 0.8
            });
            
            const object = new THREE.Mesh(geometry, material);
            
            // Position in a circle
            const angle = (i / 6) * Math.PI * 2;
            object.position.x = Math.cos(angle) * 3;
            object.position.y = Math.sin(angle) * 3;
            object.position.z = Math.sin(angle) * 1.5;
            
            object.userData = {
                angle: angle,
                radius: 3,
                speed: 0.5 + Math.random() * 0.5,
                height: 1.5
            };
            
            this.scene.add(object);
            this.orbitingObjects = this.orbitingObjects || [];
            this.orbitingObjects.push(object);
        }
    }
    
    createParticles() {
        const particleCount = 1000;
        const particles = new THREE.BufferGeometry();
        const positions = new Float32Array(particleCount * 3);
        const colors = new Float32Array(particleCount * 3);
        
        for (let i = 0; i < particleCount; i++) {
            // Positions
            positions[i * 3] = (Math.random() - 0.5) * 50;
            positions[i * 3 + 1] = (Math.random() - 0.5) * 50;
            positions[i * 3 + 2] = (Math.random() - 0.5) * 50;
            
            // Colors
            colors[i * 3] = 0.0;     // R
            colors[i * 3 + 1] = 0.8; // G
            colors[i * 3 + 2] = 1.0; // B
        }
        
        particles.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        particles.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        
        const particleMaterial = new THREE.PointsMaterial({
            size: 0.1,
            transparent: true,
            opacity: 0.6,
            vertexColors: true,
            blending: THREE.AdditiveBlending
        });
        
        this.particles = new THREE.Points(particles, particleMaterial);
        this.scene.add(this.particles);
    }
    
    animate() {
        if (!this.isActive) return;
        
        requestAnimationFrame(() => this.animate());
        
        // Rotate main object
        if (this.mainObject) {
            this.mainObject.rotation.x += 0.005;
            this.mainObject.rotation.y += 0.005;
        }
        
        // Update orbiting objects
        if (this.orbitingObjects) {
            this.orbitingObjects.forEach(obj => {
                const data = obj.userData;
                data.angle += 0.01 * data.speed;
                
                obj.position.x = Math.cos(data.angle) * data.radius;
                obj.position.y = Math.sin(data.angle) * data.radius;
                obj.position.z = Math.sin(data.angle) * data.height;
                
                obj.rotation.x += 0.01;
                obj.rotation.y += 0.01;
            });
        }
        
        // Rotate particles
        if (this.particles) {
            this.particles.rotation.x += 0.0005;
            this.particles.rotation.y += 0.0005;
        }
        
        this.controls.update();
        this.renderer.render(this.scene, this.camera);
    }
    
    onResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }
    
    enable() {
        this.isActive = true;
        this.renderer.domElement.style.display = 'block';
        this.animate();
    }
    
    disable() {
        this.isActive = false;
        this.renderer.domElement.style.display = 'none';
    }
    
    changeTheme(theme) {
        if (theme === 'light') {
            this.scene.background = new THREE.Color(0xf8faff);
        } else {
            this.scene.background = new THREE.Color(0x000000);
        }
    }
}

// Initialize Three.js scene when page loads
window.addEventListener('load', () => {
    window.threeScene = new ThreeScene();
});