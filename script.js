
        // Initialize animations with delays
        document.addEventListener('DOMContentLoaded', function() {
            
            // Create particle background
            createParticles();
            
            // Typing animation
            typeText();
            
            // Interactive box animations
            setupInteractiveSection();
            
            // Scroll reveal animations
            setupScrollAnimations();
            
            // Button click animation
            document.getElementById('trigger-animation').addEventListener('click', function() {
                this.classList.add('clicked');
                this.innerHTML = '<i class="fas fa-check"></i> Triggered!';
                this.style.background = 'linear-gradient(45deg, #4cc9b0, #36d1dc)';
                
                setTimeout(() => {
                    this.classList.remove('clicked');
                    this.innerHTML = 'Trigger Animation';
                    this.style.background = 'linear-gradient(45deg, #6c63ff, #ff6584)';
                }, 1500);
            });
            
            // Animated button hover effect enhancement
            const animatedButton = document.getElementById('animated-button');
            animatedButton.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-10px) scale(1.1)';
            });
            
            animatedButton.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
            });
            
            // Add click effect to all animated buttons
            document.querySelectorAll('.animated-button').forEach(button => {
                button.addEventListener('click', function() {
                    this.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        this.style.transform = '';
                    }, 200);
                });
            });
        });

        // Create particle background
        function createParticles() {
            const particlesContainer = document.getElementById('particles');
            const particleCount = 50;
            
            for (let i = 0; i < particleCount; i++) {
                const particle = document.createElement('div');
                particle.classList.add('particle');
                
                // Random properties
                const size = Math.random() * 5 + 2;
                const posX = Math.random() * 100;
                const posY = Math.random() * 100;
                const delay = Math.random() * 5;
                const duration = Math.random() * 10 + 10;
                const color = Math.random() > 0.5 ? '#6c63ff' : '#36d1dc';
                
                // Apply styles
                particle.style.width = `${size}px`;
                particle.style.height = `${size}px`;
                particle.style.left = `${posX}%`;
                particle.style.top = `${posY}%`;
                particle.style.background = color;
                particle.style.animation = `float ${duration}s ease-in-out ${delay}s infinite`;
                particle.style.opacity = '0.7';
                
                particlesContainer.appendChild(particle);
            }
        }

        // Typing text animation
        function typeText() {
            const textElement = document.getElementById('typing-text');
            const texts = [
                "CSS Animations!",
                "JavaScript Effects!",
                "Interactive UI!",
                "Smooth Transitions!"
            ];
            let textIndex = 0;
            let charIndex = 0;
            let isDeleting = false;
            let typingSpeed = 100;
            
            function type() {
                const currentText = texts[textIndex];
                
                if (isDeleting) {
                    // Deleting text
                    textElement.textContent = currentText.substring(0, charIndex - 1);
                    charIndex--;
                    typingSpeed = 50;
                } else {
                    // Typing text
                    textElement.textContent = currentText.substring(0, charIndex + 1);
                    charIndex++;
                    typingSpeed = 100;
                }
                
                // Check if we've finished typing a word
                if (!isDeleting && charIndex === currentText.length) {
                    // Pause at the end of typing
                    typingSpeed = 1500;
                    isDeleting = true;
                } else if (isDeleting && charIndex === 0) {
                    // Move to next word
                    isDeleting = false;
                    textIndex = (textIndex + 1) % texts.length;
                    typingSpeed = 500;
                }
                
                setTimeout(type, typingSpeed);
            }
            
            // Start the typing effect after a delay
            setTimeout(type, 1000);
        }

        // Setup interactive section
        function setupInteractiveSection() {
            const colorOptions = document.querySelectorAll('.color-option');
            const interactiveBox = document.getElementById('interactive-box');
            const bounceBtn = document.getElementById('bounce-btn');
            const spinBtn = document.getElementById('spin-btn');
            const shakeBtn = document.getElementById('shake-btn');
            
            // Color picker
            colorOptions.forEach(option => {
                option.addEventListener('click', function() {
                    // Remove active class from all options
                    colorOptions.forEach(opt => opt.classList.remove('active'));
                    
                    // Add active class to clicked option
                    this.classList.add('active');
                    
                    // Get color from data attribute
                    const color = this.getAttribute('data-color');
                    
                    // Apply color with animation
                    interactiveBox.style.transform = 'scale(1.1)';
                    setTimeout(() => {
                        interactiveBox.style.background = color;
                        interactiveBox.style.transform = 'scale(1)';
                    }, 300);
                });
            });
            
            // Bounce animation
            bounceBtn.addEventListener('click', function() {
                interactiveBox.style.animation = 'none';
                void interactiveBox.offsetWidth; // Trigger reflow
                interactiveBox.style.animation = 'bounce 1s ease-in-out';
                
                setTimeout(() => {
                    interactiveBox.style.animation = '';
                }, 1000);
            });
            
            // Spin animation
            spinBtn.addEventListener('click', function() {
                interactiveBox.style.animation = 'none';
                void interactiveBox.offsetWidth;
                interactiveBox.style.animation = 'spin 1.5s linear';
                
                setTimeout(() => {
                    interactiveBox.style.animation = '';
                }, 1500);
            });
            
            // Shake animation
            shakeBtn.addEventListener('click', function() {
                interactiveBox.style.animation = 'none';
                void interactiveBox.offsetWidth;
                
                // Create shake keyframes
                const shakeFrames = [
                    { transform: 'translateX(0)' },
                    { transform: 'translateX(-10px)' },
                    { transform: 'translateX(10px)' },
                    { transform: 'translateX(-10px)' },
                    { transform: 'translateX(10px)' },
                    { transform: 'translateX(-10px)' },
                    { transform: 'translateX(10px)' },
                    { transform: 'translateX(0)' }
                ];
                
                const shakeTiming = {
                    duration: 500,
                    iterations: 1
                };
                
                interactiveBox.animate(shakeFrames, shakeTiming);
            });
        }

        // Scroll reveal animations
        function setupScrollAnimations() {
            const revealElements = document.querySelectorAll('.reveal');
            
            function checkScroll() {
                const windowHeight = window.innerHeight;
                const revealPoint = 150;
                
                revealElements.forEach(element => {
                    const elementTop = element.getBoundingClientRect().top;
                    
                    if (elementTop < windowHeight - revealPoint) {
                        element.classList.add('active');
                    } else {
                        element.classList.remove('active');
                    }
                });
            }
            
            // Initial check
            checkScroll();
            
            // Check on scroll
            window.addEventListener('scroll', checkScroll);
            
            // Smooth scrolling for navigation links
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function(e) {
                    e.preventDefault();
                    
                    const targetId = this.getAttribute('href');
                    if (targetId === '#') return;
                    
                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        window.scrollTo({
                            top: targetElement.offsetTop - 100,
                            behavior: 'smooth'
                        });
                    }
                });
            });
        }

        // Add a floating animation to the logo on hover
        document.querySelector('.logo').addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        document.querySelector('.logo').addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
