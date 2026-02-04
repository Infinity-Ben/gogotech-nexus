// Advanced 3D Investment Page Implementation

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
    
    // Initialize investment calculator
    initInvestmentCalculator();
    
    // Initialize charts
    initCharts();
    
    // Initialize investment form
    initInvestmentForm();
    
    // Initialize FAQ accordion
    initFAQAccordion();
    
    // Initialize investment opportunities
    initInvestmentOpportunities();
    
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
      controls.autoRotateSpeed = 0.2;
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
    
    // Create 3D financial visualizations
    createFinancialChart3D(scene);
    
    // Create floating coins
    createFloatingCoins(scene);
    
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
      
      // Animate 3D chart
      animateFinancialChart();
      
      // Animate floating coins
      animateFloatingCoins();
      
      // Animate particles
      animateParticles();
      
      // Render scene
      renderer.render(scene, camera);
    }
    
    // Start animation
    animate();
    
    // Store references for animation
    let financialChart = null;
    let floatingCoins = [];
    let particles = null;
    
    // Create 3D financial chart
    function createFinancialChart3D(scene) {
      // Create a 3D bar chart for financial growth
      const chartGroup = new THREE.Group();
      
      // Chart parameters
      const barCount = 12;
      const barWidth = 1;
      const barDepth = 0.5;
      const barSpacing = 1.2;
      
      // Generate random growth data
      const growthData = [];
      let currentValue = 5;
      
      for (let i = 0; i < barCount; i++) {
        // Simulate growth with some randomness
        const growth = 1 + (Math.random() * 0.3);
        currentValue *= growth;
        growthData.push(currentValue);
      }
      
      // Find max value for scaling
      const maxValue = Math.max(...growthData);
      const scaleFactor = 10 / maxValue;
      
      // Create bars
      for (let i = 0; i < barCount; i++) {
        const barHeight = growthData[i] * scaleFactor;
        
        // Create bar geometry
        const barGeometry = new THREE.BoxGeometry(barWidth, barHeight, barDepth);
        
        // Create gradient material based on height
        const color = new THREE.Color();
        const hue = 0.6 + (barHeight / 15) * 0.3; // Blue to purple gradient
        color.setHSL(hue, 0.8, 0.6);
        
        const barMaterial = new THREE.MeshPhongMaterial({
          color: color,
          shininess: 100,
          transparent: true,
          opacity: 0.9
        });
        
        const bar = new THREE.Mesh(barGeometry, barMaterial);
        bar.castShadow = true;
        
        // Position the bar
        bar.position.x = (i - barCount / 2) * barWidth * barSpacing;
        bar.position.y = barHeight / 2;
        bar.position.z = 0;
        
        // Add glow effect
        const glowGeometry = new THREE.BoxGeometry(barWidth * 1.1, barHeight * 1.02, barDepth * 1.1);
        const glowMaterial = new THREE.MeshBasicMaterial({
          color: 0x3a86ff,
          transparent: true,
          opacity: 0.2,
          side: THREE.BackSide
        });
        
        const glow = new THREE.Mesh(glowGeometry, glowMaterial);
        glow.position.y = barHeight / 2;
        bar.add(glow);
        
        chartGroup.add(bar);
      }
      
      // Create base plane
      const planeGeometry = new THREE.PlaneGeometry(barCount * barWidth * barSpacing * 1.2, 15);
      const planeMaterial = new THREE.MeshPhongMaterial({
        color: 0x1e3a8a,
        transparent: true,
        opacity: 0.1,
        side: THREE.DoubleSide
      });
      
      const plane = new THREE.Mesh(planeGeometry, planeMaterial);
      plane.rotation.x = -Math.PI / 2;
      plane.position.y = -0.5;
      chartGroup.add(plane);
      
      // Position the chart
      chartGroup.position.y = -5;
      chartGroup.position.z = -5;
      chartGroup.rotation.y = Math.PI / 6;
      
      scene.add(chartGroup);
      financialChart = chartGroup;
      
      // Store animation properties
      financialChart.userData = {
        rotationSpeed: 0.002,
        floatSpeed: 0.5,
        floatAmplitude: 0.5,
        originalY: chartGroup.position.y,
        pulsePhase: 0
      };
    }
    
    // Animate financial chart
    function animateFinancialChart() {
      if (!financialChart) return;
      
      const time = Date.now() * 0.001;
      
      // Gentle floating motion
      financialChart.position.y = financialChart.userData.originalY + 
        Math.sin(time * financialChart.userData.floatSpeed) * financialChart.userData.floatAmplitude;
      
      // Slow rotation
      financialChart.rotation.y += financialChart.userData.rotationSpeed;
      
      // Pulsing glow effect
      financialChart.userData.pulsePhase += 0.05;
      const pulse = Math.sin(financialChart.userData.pulsePhase) * 0.1 + 0.2;
      
      // Update bar glows
      financialChart.children.forEach((child, index) => {
        if (child.children.length > 0) {
          const glow = child.children[0];
          glow.material.opacity = pulse;
        }
      });
    }
    
    // Create floating 3D coins
    function createFloatingCoins(scene) {
      const coinCount = 10;
      
      for (let i = 0; i < coinCount; i++) {
        // Create coin (cylinder)
        const coinGeometry = new THREE.CylinderGeometry(0.8, 0.8, 0.2, 32);
        const coinMaterial = new THREE.MeshPhongMaterial({
          color: 0xffd700,
          shininess: 100,
          emissive: 0xffaa00,
          emissiveIntensity: 0.2
        });
        
        const coin = new THREE.Mesh(coinGeometry, coinMaterial);
        coin.castShadow = true;
        
        // Random position in a sphere
        const radius = 15 + Math.random() * 10;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        
        coin.position.x = radius * Math.sin(phi) * Math.cos(theta);
        coin.position.y = radius * Math.sin(phi) * Math.sin(theta);
        coin.position.z = radius * Math.cos(phi);
        
        // Random rotation
        coin.rotation.x = Math.random() * Math.PI;
        coin.rotation.z = Math.random() * Math.PI;
        
        // Random scale
        const scale = 0.5 + Math.random() * 0.5;
        coin.scale.set(scale, scale, scale);
        
        // Store animation properties
        coin.userData = {
          speed: 0.1 + Math.random() * 0.2,
          rotationSpeed: (Math.random() - 0.5) * 0.02,
          floatAmplitude: 0.3 + Math.random() * 0.7,
          floatSpeed: 0.3 + Math.random() * 0.7,
          originalY: coin.position.y,
          originalPosition: coin.position.clone()
        };
        
        scene.add(coin);
        floatingCoins.push(coin);
      }
    }
    
    // Animate floating coins
    function animateFloatingCoins() {
      const time = Date.now() * 0.001;
      
      floatingCoins.forEach(coin => {
        // Float up and down
        coin.position.y = coin.userData.originalY + 
          Math.sin(time * coin.userData.floatSpeed) * coin.userData.floatAmplitude;
        
        // Rotate
        coin.rotation.y += coin.userData.speed;
        coin.rotation.x += coin.userData.rotationSpeed;
        
        // Gentle orbit around center
        const angle = time * coin.userData.speed * 0.5;
        const radius = Math.sqrt(
          coin.userData.originalPosition.x * coin.userData.originalPosition.x + 
          coin.userData.originalPosition.z * coin.userData.originalPosition.z
        );
        
        coin.position.x = coin.userData.originalPosition.x * Math.cos(angle) - 
                         coin.userData.originalPosition.z * Math.sin(angle);
        coin.position.z = coin.userData.originalPosition.x * Math.sin(angle) + 
                         coin.userData.originalPosition.z * Math.cos(angle);
      });
    }
    
    // Create particle system for background
    function createParticleSystem(scene) {
      const particleCount = 500;
      const particleGeometry = new THREE.BufferGeometry();
      const positions = new Float32Array(particleCount * 3);
      const colors = new Float32Array(particleCount * 3);
      const sizes = new Float32Array(particleCount);
      
      for (let i = 0; i < particleCount; i++) {
        // Random position in a large sphere
        const radius = 20 + Math.random() * 15;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        
        positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
        positions[i * 3 + 2] = radius * Math.cos(phi);
        
        // Random color (gold theme)
        const color = new THREE.Color(0xffd700);
        color.multiplyScalar(0.5 + Math.random() * 0.5);
        
        colors[i * 3] = color.r;
        colors[i * 3 + 1] = color.g;
        colors[i * 3 + 2] = color.b;
        
        // Random size
        sizes[i] = Math.random() * 0.15 + 0.05;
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
        particles.userData.speeds[i] = Math.random() * 0.02 + 0.01;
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
        if (positions[idx + 1] > 35) {
          positions[idx + 1] = -35;
        }
      }
      
      particles.geometry.attributes.position.needsUpdate = true;
    }
  }
  
  // Initialize investment calculator
  function initInvestmentCalculator() {
    // Get DOM elements
    const investmentAmount = document.getElementById('investmentAmount');
    const currentAmount = document.getElementById('currentAmount');
    const investmentTier = document.getElementById('investmentTier');
    const investmentPeriod = document.getElementById('investmentPeriod');
    const currentPeriod = document.getElementById('currentPeriod');
    const growthScenario = document.getElementById('growthScenario');
    const scenarioBadge = document.getElementById('scenarioBadge');
    const initialInvestment = document.getElementById('initialInvestment');
    const projectedReturn = document.getElementById('projectedReturn');
    const netProfit = document.getElementById('netProfit');
    const annualROI = document.getElementById('annualROI');
    const btnSimulate = document.querySelector('.btn-simulate');
    const returnsChart = document.getElementById('returnsChart');
    
    // Update amount display
    investmentAmount.addEventListener('input', function() {
      const amount = parseInt(this.value);
      currentAmount.textContent = formatCurrency(amount);
      updateInvestmentSummary();
    });
    
    // Update period display
    investmentPeriod.addEventListener('input', function() {
      const years = parseInt(this.value);
      currentPeriod.textContent = years;
      updateInvestmentSummary();
    });
    
    // Update scenario badge
    growthScenario.addEventListener('change', function() {
      scenarioBadge.textContent = this.options[this.selectedIndex].text.split(' ')[0];
      updateInvestmentSummary();
    });
    
    // Update investment summary when tier changes
    investmentTier.addEventListener('change', updateInvestmentSummary);
    
    // Run simulation button
    if (btnSimulate) {
      btnSimulate.addEventListener('click', function() {
        updateInvestmentSummary();
        animateSimulation();
      });
    }
    
    // Initialize Chart.js chart
    let returnsChartInstance = null;
    
    function initReturnsChart() {
      if (!returnsChart) return;
      
      const ctx = returnsChart.getContext('2d');
      
      returnsChartInstance = new Chart(ctx, {
        type: 'line',
        data: {
          labels: ['Year 0', 'Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'],
          datasets: [{
            label: 'Investment Value',
            data: [0, 0, 0, 0, 0, 0],
            borderColor: '#3a86ff',
            backgroundColor: 'rgba(58, 134, 255, 0.1)',
            borderWidth: 3,
            fill: true,
            tension: 0.4,
            pointBackgroundColor: '#3a86ff',
            pointBorderColor: '#ffffff',
            pointBorderWidth: 2,
            pointRadius: 6,
            pointHoverRadius: 8
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              display: false
            },
            tooltip: {
              mode: 'index',
              intersect: false,
              callbacks: {
                label: function(context) {
                  return `KES ${formatCurrency(context.raw)}`;
                }
              }
            }
          },
          scales: {
            x: {
              grid: {
                color: 'rgba(255, 255, 255, 0.1)'
              },
              ticks: {
                color: '#94a3b8'
              }
            },
            y: {
              grid: {
                color: 'rgba(255, 255, 255, 0.1)'
              },
              ticks: {
                color: '#94a3b8',
                callback: function(value) {
                  if (value >= 1000000) {
                    return 'KES ' + (value / 1000000) + 'M';
                  } else if (value >= 1000) {
                    return 'KES ' + (value / 1000) + 'K';
                  }
                  return 'KES ' + value;
                }
              }
            }
          }
        }
      });
      
      updateInvestmentSummary();
    }
    
    // Update investment summary
    function updateInvestmentSummary() {
      if (!investmentAmount || !investmentTier || !investmentPeriod || !growthScenario) return;
      
      const amount = parseInt(investmentAmount.value);
      const tier = investmentTier.value;
      const years = parseInt(investmentPeriod.value);
      const scenario = growthScenario.value;
      
      // Calculate ROI multiplier based on tier and scenario
      let baseMultiplier;
      switch(tier) {
        case 'angel':
          baseMultiplier = 3; // 2x-4x average
          break;
        case 'venture':
          baseMultiplier = 4.5; // 3x-6x average
          break;
        case 'strategic':
          baseMultiplier = 6; // 4x-8x average
          break;
        default:
          baseMultiplier = 4;
      }
      
      // Adjust multiplier based on scenario
      let scenarioMultiplier;
      switch(scenario) {
        case 'conservative':
          scenarioMultiplier = 0.7;
          break;
        case 'moderate':
          scenarioMultiplier = 1.0;
          break;
        case 'aggressive':
          scenarioMultiplier = 1.3;
          break;
        default:
          scenarioMultiplier = 1.0;
      }
      
      // Calculate final return
      const finalMultiplier = baseMultiplier * scenarioMultiplier;
      const projectedValue = amount * finalMultiplier;
      const netProfitValue = projectedValue - amount;
      const annualizedROI = (Math.pow(finalMultiplier, 1/years) - 1) * 100;
      
      // Update display
      if (initialInvestment) initialInvestment.textContent = `KES ${formatCurrency(amount)}`;
      if (projectedReturn) projectedReturn.textContent = `KES ${formatCurrency(projectedValue)}`;
      if (netProfit) netProfit.textContent = `KES ${formatCurrency(netProfitValue)}`;
      if (annualROI) annualROI.textContent = `${annualizedROI.toFixed(1)}%`;
      
      // Update chart
      if (returnsChartInstance) {
        const yearlyData = [amount];
        let currentValue = amount;
        
        for (let i = 1; i <= 5; i++) {
          if (i <= years) {
            const yearlyGrowth = Math.pow(finalMultiplier, 1/years);
            currentValue *= yearlyGrowth;
          }
          yearlyData.push(currentValue);
        }
        
        returnsChartInstance.data.datasets[0].data = yearlyData;
        returnsChartInstance.update();
      }
    }
    
    // Animate simulation
    function animateSimulation() {
      // Add visual feedback
      if (btnSimulate) {
        const originalText = btnSimulate.innerHTML;
        btnSimulate.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Simulating...';
        btnSimulate.disabled = true;
        
        setTimeout(() => {
          btnSimulate.innerHTML = originalText;
          btnSimulate.disabled = false;
          
          // Show success animation
          const successIcon = document.createElement('i');
          successIcon.className = 'fas fa-check success-animation';
          successIcon.style.position = 'absolute';
          successIcon.style.right = '20px';
          successIcon.style.color = '#06d6a0';
          successIcon.style.fontSize = '1.2rem';
          
          btnSimulate.appendChild(successIcon);
          
          setTimeout(() => {
            successIcon.remove();
          }, 2000);
        }, 800);
      }
    }
    
    // Format currency
    function formatCurrency(amount) {
      if (amount >= 1000000) {
        return (amount / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
      } else if (amount >= 1000) {
        return (amount / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
      }
      return amount.toLocaleString();
    }
    
    // Initialize funding progress
    function initFundingProgress() {
      const fundingProgress = document.getElementById('fundingProgress');
      const raisedAmount = document.getElementById('raisedAmount');
      
      if (fundingProgress && raisedAmount) {
        const targetAmount = 50000000; // KES 50M
        const currentAmount = 15200000; // KES 15.2M
        const progressPercentage = (currentAmount / targetAmount) * 100;
        
        fundingProgress.style.width = `${progressPercentage}%`;
        raisedAmount.textContent = `KES ${formatCurrency(currentAmount)}`;
        
        // Animate progress bar on load
        setTimeout(() => {
          fundingProgress.style.transition = 'width 2s ease-out';
        }, 500);
      }
    }
    
    // Initialize everything
    initReturnsChart();
    initFundingProgress();
    updateInvestmentSummary();
  }
  
  // Initialize charts
  function initCharts() {
    // Initialize revenue chart
    const revenueChart = document.getElementById('revenueChart');
    if (revenueChart) {
      const ctx = revenueChart.getContext('2d');
      
      new Chart(ctx, {
        type: 'bar',
        data: {
          labels: ['Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'],
          datasets: [{
            label: 'Revenue (KES)',
            data: [10000000, 25000000, 50000000, 90000000, 150000000],
            backgroundColor: [
              'rgba(58, 134, 255, 0.8)',
              'rgba(58, 134, 255, 0.8)',
              'rgba(58, 134, 255, 0.8)',
              'rgba(58, 134, 255, 0.8)',
              'rgba(58, 134, 255, 0.8)'
            ],
            borderColor: [
              '#3a86ff',
              '#3a86ff',
              '#3a86ff',
              '#3a86ff',
              '#3a86ff'
            ],
            borderWidth: 2,
            borderRadius: 5
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              display: false
            },
            tooltip: {
              callbacks: {
                label: function(context) {
                  const value = context.raw;
                  if (value >= 1000000) {
                    return `KES ${(value / 1000000).toFixed(1)}M`;
                  } else if (value >= 1000) {
                    return `KES ${(value / 1000).toFixed(1)}K`;
                  }
                  return `KES ${value}`;
                }
              }
            }
          },
          scales: {
            x: {
              grid: {
                color: 'rgba(255, 255, 255, 0.1)'
              },
              ticks: {
                color: '#94a3b8'
              }
            },
            y: {
              grid: {
                color: 'rgba(255, 255, 255, 0.1)'
              },
              ticks: {
                color: '#94a3b8',
                callback: function(value) {
                  if (value >= 100000000) {
                    return `KES ${(value / 100000000).toFixed(0)}00M`;
                  } else if (value >= 1000000) {
                    return `KES ${(value / 1000000).toFixed(0)}M`;
                  } else if (value >= 1000) {
                    return `KES ${(value / 1000).toFixed(0)}K`;
                  }
                  return `KES ${value}`;
                }
              }
            }
          }
        }
      });
    }
    
    // Initialize customer chart
    const customerChart = document.getElementById('customerChart');
    if (customerChart) {
      const ctx = customerChart.getContext('2d');
      
      new Chart(ctx, {
        type: 'line',
        data: {
          labels: ['Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'],
          datasets: [{
            label: 'Business Customers',
            data: [100, 250, 500, 900, 1500],
            borderColor: '#06d6a0',
            backgroundColor: 'rgba(6, 214, 160, 0.1)',
            borderWidth: 3,
            fill: true,
            tension: 0.4,
            pointBackgroundColor: '#06d6a0',
            pointBorderColor: '#ffffff',
            pointBorderWidth: 2,
            pointRadius: 6,
            pointHoverRadius: 8
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              display: false
            },
            tooltip: {
              callbacks: {
                label: function(context) {
                  return `${context.raw} businesses`;
                }
              }
            }
          },
          scales: {
            x: {
              grid: {
                color: 'rgba(255, 255, 255, 0.1)'
              },
              ticks: {
                color: '#94a3b8'
              }
            },
            y: {
              grid: {
                color: 'rgba(255, 255, 255, 0.1)'
              },
              ticks: {
                color: '#94a3b8'
              }
            }
          }
        }
      });
    }
  }
  
  // Initialize investment form
  function initInvestmentForm() {
    const investmentForm = document.getElementById('investmentForm');
    const amountSlider = document.getElementById('amountSlider');
    const selectedAmount = document.getElementById('selectedAmount');
    const investmentAmountInput = document.getElementById('investmentAmountInput');
    const investmentModal = document.getElementById('investmentModal');
    const modalClose = document.getElementById('modalClose');
    const modalCancel = document.getElementById('modalCancel');
    
    // Update selected amount display
    if (amountSlider && selectedAmount && investmentAmountInput) {
      amountSlider.addEventListener('input', function() {
        const amount = parseInt(this.value);
        selectedAmount.textContent = formatCurrency(amount);
        investmentAmountInput.value = amount;
      });
      
      investmentAmountInput.addEventListener('input', function() {
        const amount = parseInt(this.value) || 1000000;
        amountSlider.value = amount;
        selectedAmount.textContent = formatCurrency(amount);
      });
    }
    
    // Handle investment button clicks
    const investButtons = document.querySelectorAll('.btn-invest');
    investButtons.forEach(button => {
      button.addEventListener('click', function() {
        const tier = this.getAttribute('data-tier');
        openInvestmentModal(tier);
      });
    });
    
    // Open investment modal
    function openInvestmentModal(tier) {
      // Get investment details based on tier
      const tierDetails = getTierDetails(tier);
      const amount = parseInt(document.getElementById('investmentAmountInput')?.value) || 1000000;
      
      // Update modal content
      document.getElementById('modalTier').textContent = tierDetails.name;
      document.getElementById('modalAmount').textContent = `KES ${formatCurrency(amount)}`;
      document.getElementById('modalEquity').textContent = tierDetails.equity;
      document.getElementById('modalROI').textContent = tierDetails.roi;
      
      // Show modal
      investmentModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
    
    // Get tier details
    function getTierDetails(tier) {
      switch(tier) {
        case 'angel':
          return {
            name: 'Angel Investor',
            equity: '15%',
            roi: '3x in 4 years'
          };
        case 'venture':
          return {
            name: 'Venture Capital',
            equity: '25%',
            roi: '4.5x in 5 years'
          };
        case 'strategic':
          return {
            name: 'Strategic Partner',
            equity: '40%',
            roi: '6x in 7 years'
          };
        default:
          return {
            name: 'Venture Capital',
            equity: '25%',
            roi: '4.5x in 5 years'
          };
      }
    }
    
    // Close modal
    if (modalClose) {
      modalClose.addEventListener('click', closeInvestmentModal);
    }
    
    if (modalCancel) {
      modalCancel.addEventListener('click', closeInvestmentModal);
    }
    
    // Close modal when clicking outside
    investmentModal.addEventListener('click', function(e) {
      if (e.target === this) {
        closeInvestmentModal();
      }
    });
    
    function closeInvestmentModal() {
      investmentModal.classList.remove('active');
      document.body.style.overflow = '';
    }
    
    // Handle form submission
    if (investmentForm) {
      investmentForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = {
          name: document.getElementById('investorName').value,
          email: document.getElementById('investorEmail').value,
          phone: document.getElementById('investorPhone').value,
          type: document.getElementById('investorType').value,
          tier: document.getElementById('investmentTierSelect').value,
          amount: document.getElementById('investmentAmountInput').value,
          message: document.getElementById('investmentMessage').value
        };
        
        // Show loading state
        const submitButton = this.querySelector('.btn-submit-investment');
        const originalText = submitButton.innerHTML;
        submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
        submitButton.disabled = true;
        
        // Simulate form submission
        setTimeout(() => {
          // Show success message
          submitButton.innerHTML = '<i class="fas fa-check"></i> Inquiry Submitted!';
          submitButton.style.background = 'var(--gradient-success)';
          
          // Reset form
          setTimeout(() => {
            investmentForm.reset();
            submitButton.innerHTML = originalText;
            submitButton.disabled = false;
            submitButton.style.background = '';
            
            // Show success notification
            showNotification('Investment inquiry submitted successfully! Our team will contact you within 24 hours.');
          }, 2000);
        }, 1500);
      });
    }
    
    // Format currency helper
    function formatCurrency(amount) {
      amount = parseInt(amount);
      if (amount >= 1000000) {
        return (amount / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
      } else if (amount >= 1000) {
        return (amount / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
      }
      return amount.toLocaleString();
    }
  }
  
  // Initialize FAQ accordion
  function initFAQAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
      const question = item.querySelector('.faq-question');
      
      question.addEventListener('click', () => {
        // Close other items
        faqItems.forEach(otherItem => {
          if (otherItem !== item && otherItem.classList.contains('active')) {
            otherItem.classList.remove('active');
          }
        });
        
        // Toggle current item
        item.classList.toggle('active');
      });
    });
  }
  
  // Initialize investment opportunities
  function initInvestmentOpportunities() {
    // Add 3D hover effect to opportunity cards
    const opportunityCards = document.querySelectorAll('.opportunity-card');
    
    opportunityCards.forEach(card => {
      card.addEventListener('mousemove', function(e) {
        if (window.innerWidth < 768) return;
        
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateY = ((x - centerX) / centerX) * 3;
        const rotateX = ((centerY - y) / centerY) * 3;
        
        this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        this.style.transition = 'transform 0.1s ease';
      });
      
      card.addEventListener('mouseleave', function() {
        this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
        this.style.transition = 'transform 0.5s ease';
        
        setTimeout(() => {
          this.style.transform = '';
          this.style.transition = '';
        }, 500);
      });
    });
    
    // Add click effect to explore buttons
    const exploreButtons = document.querySelectorAll('.btn-explore');
    
    exploreButtons.forEach(button => {
      button.addEventListener('click', function(e) {
        e.stopPropagation();
        
        // Create ripple effect
        createRippleEffect(this, e);
        
        // Get parent card and trigger flip
        const card = this.closest('.opportunity-card');
        if (card) {
          const container = card.querySelector('.card-3d-container');
          if (container) {
            container.style.transform = 'rotateY(180deg)';
          }
        }
      });
    });
    
    // Create ripple effect
    function createRippleEffect(element, event) {
      const ripple = document.createElement('span');
      const rect = element.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = event.clientX - rect.left - size / 2;
      const y = event.clientY - rect.top - size / 2;
      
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
      
      element.appendChild(ripple);
      
      setTimeout(() => {
        ripple.remove();
      }, 600);
    }
    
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
    
    // Animate 3D coins
    gsap.to('.coin-3d', {
      rotationY: 360,
      duration: 3,
      repeat: -1,
      ease: 'none'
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
      
      // Animate opportunity cards on scroll
      gsap.utils.toArray('.opportunity-card, .projection-card, .process-step').forEach(card => {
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
          trigger: '.invest-hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true
        },
        y: 100,
        ease: 'none'
      });
    }
    
    // Animate market points
    const marketPoints = document.querySelectorAll('.market-point');
    marketPoints.forEach((point, index) => {
      gsap.to(point, {
        scale: 1.2,
        duration: 2,
        repeat: -1,
        yoyo: true,
        delay: index * 0.3,
        ease: 'sine.inOut'
      });
    });
  }
  
  // Show notification
  function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = `
      <i class="fas fa-check-circle"></i>
      <span>${message}</span>
    `;
    
    // Add styles
    notification.style.cssText = `
      position: fixed;
      top: 100px;
      right: 20px;
      background: var(--gradient-success);
      color: white;
      padding: 1rem 1.5rem;
      border-radius: 10px;
      display: flex;
      align-items: center;
      gap: 0.8rem;
      z-index: 10000;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
      transform: translateX(100%);
      opacity: 0;
      transition: all 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
      notification.style.transform = 'translateX(0)';
      notification.style.opacity = '1';
    }, 10);
    
    // Remove after 5 seconds
    setTimeout(() => {
      notification.style.transform = 'translateX(100%)';
      notification.style.opacity = '0';
      
      setTimeout(() => {
        notification.remove();
      }, 300);
    }, 5000);
  }