document.addEventListener('DOMContentLoaded', function() {
    // Video data for different categories
    const videoData = {
        'main-demo': {
            title: 'Complete AI Solution Overview',
            description: 'Watch how Solver AI transforms business operations through intelligent automation, from initial setup to advanced AI agent deployment.',
            duration: '8:00'
        },
        'workflow-automation': {
            title: 'Workflow Automation Setup',
            description: 'Learn how to create intelligent workflows that handle complex business processes automatically.',
            duration: '3:45'
        },
        'data-processing': {
            title: 'Intelligent Data Processing',
            description: 'See how AI agents process, analyze, and transform large datasets in real-time.',
            duration: '5:20'
        },
        'decision-making': {
            title: 'AI Decision Making Engine',
            description: 'Discover how AI agents make intelligent decisions based on complex business rules.',
            duration: '4:15'
        },
        'integration-demo': {
            title: 'System Integration',
            description: 'Watch seamless integration with popular business tools and platforms.',
            duration: '6:30'
        },
        'customer-analysis': {
            title: 'Customer Behavior Analysis',
            description: 'Understand how AI analyzes customer interactions and predicts behavior patterns.',
            duration: '4:25'
        },
        'personalization': {
            title: 'Personalized Experiences',
            description: 'See how AI creates unique, personalized experiences for each customer.',
            duration: '3:50'
        },
        'support-automation': {
            title: '24/7 AI Support',
            description: 'Experience intelligent customer support that never sleeps.',
            duration: '5:10'
        },
        'predictive-models': {
            title: 'Predictive Models in Action',
            description: 'Watch AI predict market trends and business outcomes with high accuracy.',
            duration: '6:15'
        },
        'dashboard-demo': {
            title: 'Analytics Dashboard',
            description: 'Explore our comprehensive analytics dashboard with real-time insights.',
            duration: '4:40'
        },
        'risk-analysis': {
            title: 'Risk Analysis & Mitigation',
            description: 'See how AI identifies and helps mitigate business risks proactively.',
            duration: '5:30'
        },
        'text-analysis': {
            title: 'Advanced Text Analysis',
            description: 'Discover how AI understands context, sentiment, and meaning in text.',
            duration: '3:35'
        },
        'chatbot-demo': {
            title: 'Intelligent Chatbots',
            description: 'Experience natural conversations with AI-powered chatbots.',
            duration: '4:50'
        },
        'content-generation': {
            title: 'AI Content Generation',
            description: 'Watch AI create high-quality content tailored to your brand voice.',
            duration: '5:05'
        }
    };

    // Category switching functionality
    const categoryCards = document.querySelectorAll('.category-card');
    const videoGrids = document.querySelectorAll('.videos-grid');

    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            
            // Update active category
            categoryCards.forEach(c => c.classList.remove('active'));
            this.classList.add('active');
            
            // Show corresponding video grid
            videoGrids.forEach(grid => {
                grid.classList.add('hidden');
            });
            
            const targetGrid = document.getElementById(`${category}-videos`);
            if (targetGrid) {
                targetGrid.classList.remove('hidden');
            }
            
            // Add selection animation
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });

    // Video modal functionality
    function createVideoModal() {
        const modal = document.createElement('div');
        modal.className = 'video-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <button class="modal-close">&times;</button>
                <div class="modal-video">
                    <div class="video-placeholder-content">
                        <p>Demo video would play here</p>
                        <div class="simulated-controls">
                            <button class="play-pause-btn">⏸️ Pause</button>
                            <div class="progress-bar">
                                <div class="progress"></div>
                            </div>
                            <span class="time-display">0:00 / 0:00</span>
                        </div>
                    </div>
                </div>
                <div class="modal-info">
                    <h3></h3>
                    <p></p>
                </div>
            </div>
        `;

        // Style the modal video content
        const videoContent = modal.querySelector('.video-placeholder-content');
        videoContent.style.cssText = `
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            height: 100%;
            gap: 2rem;
        `;

        const simulatedControls = modal.querySelector('.simulated-controls');
        simulatedControls.style.cssText = `
            display: flex;
            align-items: center;
            gap: 1rem;
            background: rgba(0, 0, 0, 0.8);
            padding: 1rem 2rem;
            border-radius: 8px;
        `;

        const progressBar = modal.querySelector('.progress-bar');
        progressBar.style.cssText = `
            width: 200px;
            height: 4px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 2px;
            overflow: hidden;
        `;

        const progress = modal.querySelector('.progress');
        progress.style.cssText = `
            width: 0%;
            height: 100%;
            background: var(--accent-pink);
            transition: width 0.3s ease;
        `;

        document.body.appendChild(modal);
        return modal;
    }

    // Video play functionality
    document.querySelectorAll('.play-button').forEach(button => {
        button.addEventListener('click', function() {
            const videoId = this.getAttribute('data-video');
            const video = videoData[videoId];
            
            if (video) {
                const modal = createVideoModal();
                const modalTitle = modal.querySelector('.modal-info h3');
                const modalDescription = modal.querySelector('.modal-info p');
                const timeDisplay = modal.querySelector('.time-display');
                const progress = modal.querySelector('.progress');
                
                modalTitle.textContent = video.title;
                modalDescription.textContent = video.description;
                timeDisplay.textContent = `0:00 / ${video.duration}`;
                
                // Show modal
                setTimeout(() => {
                    modal.classList.add('active');
                }, 100);
                
                // Simulate video playback
                let currentTime = 0;
                const totalTime = parseFloat(video.duration.replace(':', '.'));
                const interval = setInterval(() => {
                    currentTime += 0.1;
                    const progressPercent = (currentTime / totalTime) * 100;
                    progress.style.width = `${Math.min(progressPercent, 100)}%`;
                    
                    const minutes = Math.floor(currentTime);
                    const seconds = Math.floor((currentTime % 1) * 60);
                    timeDisplay.textContent = `${minutes}:${seconds.toString().padStart(2, '0')} / ${video.duration}`;
                    
                    if (currentTime >= totalTime) {
                        clearInterval(interval);
                    }
                }, 1000);
                
                // Close modal functionality
                const closeModal = () => {
                    clearInterval(interval);
                    modal.classList.remove('active');
                    setTimeout(() => {
                        if (modal.parentNode) {
                            modal.parentNode.removeChild(modal);
                        }
                    }, 300);
                };
                
                modal.querySelector('.modal-close').addEventListener('click', closeModal);
                modal.addEventListener('click', (e) => {
                    if (e.target === modal) {
                        closeModal();
                    }
                });
                
                // Play/pause functionality
                const playPauseBtn = modal.querySelector('.play-pause-btn');
                let isPlaying = true;
                playPauseBtn.addEventListener('click', function() {
                    if (isPlaying) {
                        clearInterval(interval);
                        this.textContent = '▶️ Play';
                        isPlaying = false;
                    } else {
                        // Resume interval (simplified)
                        this.textContent = '⏸️ Pause';
                        isPlaying = true;
                    }
                });
            }
        });
    });

    // Case study functionality
    document.querySelectorAll('.watch-case-study').forEach(button => {
        button.addEventListener('click', function() {
            const caseStudy = this.getAttribute('data-case');
            
            const caseStudyData = {
                'techcorp': {
                    title: 'TechCorp Solutions: 75% Processing Time Reduction',
                    description: 'See how TechCorp Solutions transformed their document processing workflow with AI automation, achieving 75% time reduction and 99.2% accuracy.',
                    duration: '12:30'
                },
                'retailmax': {
                    title: 'RetailMax: 150% Customer Satisfaction Increase',
                    description: 'Discover how RetailMax used AI-powered customer intelligence to deliver personalized experiences and boost satisfaction by 150%.',
                    duration: '10:45'
                },
                'financeglobal': {
                    title: 'FinanceGlobal: 90% Faster Fraud Detection',
                    description: 'Learn how FinanceGlobal improved fraud detection by 90% while reducing false positives by 60% using predictive analytics AI.',
                    duration: '14:20'
                }
            };
            
            const data = caseStudyData[caseStudy];
            if (data) {
                // Create and show case study modal (similar to video modal)
                const modal = createVideoModal();
                const modalTitle = modal.querySelector('.modal-info h3');
                const modalDescription = modal.querySelector('.modal-info p');
                
                modalTitle.textContent = data.title;
                modalDescription.textContent = data.description;
                
                setTimeout(() => {
                    modal.classList.add('active');
                }, 100);
                
                // Close functionality
                const closeModal = () => {
                    modal.classList.remove('active');
                    setTimeout(() => {
                        if (modal.parentNode) {
                            modal.parentNode.removeChild(modal);
                        }
                    }, 300);
                };
                
                modal.querySelector('.modal-close').addEventListener('click', closeModal);
                modal.addEventListener('click', (e) => {
                    if (e.target === modal) {
                        closeModal();
                    }
                });
            }
        });
    });

    // Schedule demo functionality
    document.querySelectorAll('#schedule-demo, #schedule-personal-demo').forEach(button => {
        button.addEventListener('click', function() {
            showScheduleModal();
        });
    });

    function showScheduleModal() {
        const modal = document.createElement('div');
        modal.className = 'schedule-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>Schedule Your Personal Demo</h3>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body">
                    <p>Choose your preferred time for a personalized demo session with our AI experts.</p>
                    <form class="schedule-form">
                        <div class="form-row">
                            <div class="form-group">
                                <label for="demo-name">Full Name *</label>
                                <input type="text" id="demo-name" name="name" required>
                            </div>
                            <div class="form-group">
                                <label for="demo-email">Email Address *</label>
                                <input type="email" id="demo-email" name="email" required>
                            </div>
                        </div>
                        <div class="form-row">
                            <div class="form-group">
                                <label for="demo-company">Company Name</label>
                                <input type="text" id="demo-company" name="company">
                            </div>
                            <div class="form-group">
                                <label for="demo-phone">Phone Number</label>
                                <input type="tel" id="demo-phone" name="phone">
                            </div>
                        </div>
                        <div class="form-group">
                            <label for="demo-interest">Areas of Interest</label>
                            <select id="demo-interest" name="interest" multiple>
                                <option value="automation">Process Automation</option>
                                <option value="customer">Customer Intelligence</option>
                                <option value="analytics">Predictive Analytics</option>
                                <option value="nlp">Natural Language Processing</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label for="demo-message">Additional Notes</label>
                            <textarea id="demo-message" name="message" rows="3" placeholder="Tell us about your specific use case or questions..."></textarea>
                        </div>
                        <div class="demo-times">
                            <h4>Preferred Time Slots</h4>
                            <div class="time-slots">
                                <label class="time-slot">
                                    <input type="radio" name="time" value="morning">
                                    <span>Morning (9AM - 12PM)</span>
                                </label>
                                <label class="time-slot">
                                    <input type="radio" name="time" value="afternoon">
                                    <span>Afternoon (1PM - 5PM)</span>
                                </label>
                                <label class="time-slot">
                                    <input type="radio" name="time" value="evening">
                                    <span>Evening (6PM - 8PM)</span>
                                </label>
                            </div>
                        </div>
                    </form>
                    <div class="modal-actions">
                        <button class="btn-primary" id="confirm-demo">Schedule Demo</button>
                        <button class="btn-secondary modal-close">Cancel</button>
                    </div>
                </div>
            </div>
        `;
        
        // Modal styles
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 10000;
            opacity: 0;
            transition: opacity 0.3s ease;
            overflow-y: auto;
        `;

        const modalContent = modal.querySelector('.modal-content');
        modalContent.style.cssText = `
            background: white;
            border-radius: 16px;
            padding: 0;
            max-width: 600px;
            width: 90%;
            max-height: 90vh;
            overflow-y: auto;
            transform: translateY(50px);
            transition: transform 0.3s ease;
        `;

        const modalHeader = modal.querySelector('.modal-header');
        modalHeader.style.cssText = `
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 2rem 2rem 1rem;
            border-bottom: 1px solid var(--gray-200);
        `;

        const modalBody = modal.querySelector('.modal-body');
        modalBody.style.cssText = `
            padding: 2rem;
        `;

        const formRow = modal.querySelectorAll('.form-row');
        formRow.forEach(row => {
            row.style.cssText = `
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 1rem;
                margin-bottom: 1rem;
            `;
        });

        const formGroups = modal.querySelectorAll('.form-group');
        formGroups.forEach(group => {
            group.style.cssText = `
                display: flex;
                flex-direction: column;
                margin-bottom: 1rem;
            `;
        });

        const inputs = modal.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.style.cssText = `
                padding: 12px;
                border: 2px solid var(--gray-200);
                border-radius: 8px;
                font-size: 1rem;
                transition: border-color 0.3s ease;
            `;
        });

        const timeSlots = modal.querySelector('.time-slots');
        timeSlots.style.cssText = `
            display: flex;
            flex-direction: column;
            gap: 0.5rem;
            margin-top: 1rem;
        `;

        const timeSlotLabels = modal.querySelectorAll('.time-slot');
        timeSlotLabels.forEach(label => {
            label.style.cssText = `
                display: flex;
                align-items: center;
                padding: 12px;
                border: 2px solid var(--gray-200);
                border-radius: 8px;
                cursor: pointer;
                transition: border-color 0.3s ease;
            `;
        });

        const modalActions = modal.querySelector('.modal-actions');
        modalActions.style.cssText = `
            display: flex;
            gap: 1rem;
            justify-content: center;
            margin-top: 2rem;
        `;

        document.body.appendChild(modal);

        // Animate in
        setTimeout(() => {
            modal.style.opacity = '1';
            modalContent.style.transform = 'translateY(0)';
        }, 100);

        // Form submission
        modal.querySelector('#confirm-demo').addEventListener('click', function() {
            const form = modal.querySelector('.schedule-form');
            const formData = new FormData(form);
            
            // Simple validation
            const name = formData.get('name');
            const email = formData.get('email');
            
            if (!name || !email) {
                showNotification('Please fill in all required fields.', 'error');
                return;
            }
            
            // Simulate form submission
            this.textContent = 'Scheduling...';
            this.disabled = true;
            
            setTimeout(() => {
                showNotification('Demo scheduled successfully! You\'ll receive a confirmation email shortly.', 'success');
                closeModal();
            }, 2000);
        });

        // Close modal functionality
        const closeModal = () => {
            modal.style.opacity = '0';
            modalContent.style.transform = 'translateY(50px)';
            setTimeout(() => {
                if (modal.parentNode) {
                    modal.parentNode.removeChild(modal);
                }
            }, 300);
        };

        modal.querySelectorAll('.modal-close').forEach(closeBtn => {
            closeBtn.addEventListener('click', closeModal);
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });
    }

    // Notification system
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 20px;
            border-radius: 8px;
            color: white;
            font-weight: 500;
            z-index: 10000;
            transform: translateX(400px);
            transition: transform 0.3s ease;
            max-width: 300px;
        `;

        if (type === 'success') {
            notification.style.background = '#10B981';
        } else if (type === 'error') {
            notification.style.background = '#EF4444';
        } else {
            notification.style.background = '#6B46C1';
        }

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);

        setTimeout(() => {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 4000);
    }

    // Intersection Observer for video card animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe video cards for scroll animations
    document.querySelectorAll('.video-card, .case-study-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });

    console.log('Watch Demo page loaded successfully! 🎬');
});