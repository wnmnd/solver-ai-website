document.addEventListener('DOMContentLoaded', function() {
    let currentStep = 1;
    const totalSteps = 4;
    const selectedSolutions = new Set();
    
    // Progress bar management
    function updateProgressBar() {
        const progressBar = document.querySelector('.progress-bar');
        const steps = document.querySelectorAll('.step');
        
        // Update progress bar class
        progressBar.className = `progress-bar step-${currentStep}`;
        
        // Update step indicators
        steps.forEach((step, index) => {
            const stepNumber = index + 1;
            step.classList.remove('active', 'completed');
            
            if (stepNumber === currentStep) {
                step.classList.add('active');
            } else if (stepNumber < currentStep) {
                step.classList.add('completed');
            }
        });
    }
    
    // Show specific step
    function showStep(stepNumber) {
        // Hide all steps
        document.querySelectorAll('.form-step').forEach(step => {
            step.classList.remove('active');
        });
        
        // Show current step
        const targetStep = document.getElementById(`step-${stepNumber}`);
        if (targetStep) {
            targetStep.classList.add('active');
        }
        
        currentStep = stepNumber;
        updateProgressBar();
        
        // Scroll to top of form
        document.querySelector('.onboarding-form').scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }
    
    // Form validation
    function validateStep(stepNumber) {
        const step = document.getElementById(`step-${stepNumber}`);
        
        switch(stepNumber) {
            case 1:
                const requiredFields = step.querySelectorAll('input[required], select[required], textarea[required]');
                for (let field of requiredFields) {
                    if (!field.value.trim()) {
                        field.focus();
                        showNotification('Please fill in all required fields.', 'error');
                        return false;
                    }
                }
                break;
                
            case 2:
                if (selectedSolutions.size === 0) {
                    showNotification('Please select at least one AI solution.', 'error');
                    return false;
                }
                break;
                
            case 3:
                // Step 3 validation (optional fields)
                break;
                
            default:
                break;
        }
        
        return true;
    }
    
    // Next step functionality
    document.querySelectorAll('.next-step').forEach(button => {
        button.addEventListener('click', function() {
            const nextStep = parseInt(this.getAttribute('data-next'));
            
            if (validateStep(currentStep)) {
                if (nextStep === 4) {
                    generateImplementationPlan();
                }
                showStep(nextStep);
            }
        });
    });
    
    // Previous step functionality
    document.querySelectorAll('.prev-step').forEach(button => {
        button.addEventListener('click', function() {
            const prevStep = parseInt(this.getAttribute('data-prev'));
            showStep(prevStep);
        });
    });
    
    // Solution card selection
    document.querySelectorAll('.solution-card').forEach(card => {
        card.addEventListener('click', function() {
            const solution = this.getAttribute('data-solution');
            
            if (this.classList.contains('selected')) {
                this.classList.remove('selected');
                selectedSolutions.delete(solution);
            } else {
                this.classList.add('selected');
                selectedSolutions.add(solution);
            }
            
            // Add selection animation
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
    
    // Generate implementation plan based on selections
    function generateImplementationPlan() {
        const companySize = document.getElementById('company-size').value;
        const industry = document.getElementById('industry').value;
        const budget = document.getElementById('budget').value;
        
        // Update timeline based on selections
        updateTimelineEstimate(companySize, selectedSolutions.size);
        updatePricingEstimate(selectedSolutions.size, budget);
    }
    
    function updateTimelineEstimate(companySize, solutionCount) {
        const timelineItems = document.querySelectorAll('.timeline-item');
        let baseWeeks = 8; // Base implementation time
        
        // Adjust timeline based on company size
        if (companySize === '201-1000' || companySize === '1000+') {
            baseWeeks += 4;
        }
        
        // Adjust timeline based on number of solutions
        baseWeeks += (solutionCount - 1) * 2;
        
        // Update timeline text
        if (timelineItems.length >= 2) {
            const developmentPhase = timelineItems[1].querySelector('p');
            developmentPhase.textContent = `Week 3-${baseWeeks}: Build and configure your AI solutions with your existing systems.`;
        }
        
        if (timelineItems.length >= 3) {
            const testingPhase = timelineItems[2].querySelector('p');
            testingPhase.textContent = `Week ${baseWeeks + 1}-${baseWeeks + 2}: Comprehensive testing, performance optimization, and user training.`;
        }
        
        if (timelineItems.length >= 4) {
            const launchPhase = timelineItems[3].querySelector('p');
            launchPhase.textContent = `Week ${baseWeeks + 3}+: Go live with ongoing monitoring, support, and continuous improvement.`;
        }
    }
    
    function updatePricingEstimate(solutionCount, budget) {
        const priceElement = document.querySelector('.price span');
        let basePrice = 15000;
        
        // Adjust price based on number of solutions
        basePrice += (solutionCount - 1) * 8000;
        
        // Format price
        const formattedPrice = new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0
        }).format(basePrice);
        
        priceElement.textContent = formattedPrice;
    }
    
    // Schedule consultation functionality
    document.querySelectorAll('.schedule-consultation').forEach(button => {
        button.addEventListener('click', function() {
            // Collect form data
            const formData = collectFormData();
            
            // Show success message
            showConsultationModal(formData);
        });
    });
    
    function collectFormData() {
        return {
            companyName: document.getElementById('company-name')?.value || '',
            industry: document.getElementById('industry')?.value || '',
            companySize: document.getElementById('company-size')?.value || '',
            budget: document.getElementById('budget')?.value || '',
            challenges: document.getElementById('current-challenges')?.value || '',
            solutions: Array.from(selectedSolutions),
            integrations: Array.from(document.querySelectorAll('input[name="integrations"]:checked')).map(cb => cb.value),
            deployment: document.querySelector('input[name="deployment"]:checked')?.value || 'cloud'
        };
    }
    
    function showConsultationModal(formData) {
        // Create modal
        const modal = document.createElement('div');
        modal.className = 'consultation-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>Consultation Scheduled!</h3>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="success-icon">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                        </svg>
                    </div>
                    <p>Thank you for your interest in Solver AI! We've received your information and will contact you within 24 hours to schedule your free consultation.</p>
                    <div class="next-steps">
                        <h4>What happens next:</h4>
                        <ul>
                            <li>Our AI consultant will review your requirements</li>
                            <li>We'll schedule a 30-minute discovery call</li>
                            <li>You'll receive a customized solution proposal</li>
                            <li>We'll discuss implementation timeline and pricing</li>
                        </ul>
                    </div>
                    <div class="modal-actions">
                        <button class="btn-primary modal-close">Got it!</button>
                        <a href="watch-demo.html" class="btn-secondary">Watch Demo</a>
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
        `;
        
        const modalContent = modal.querySelector('.modal-content');
        modalContent.style.cssText = `
            background: white;
            border-radius: 16px;
            padding: 2rem;
            max-width: 500px;
            width: 90%;
            max-height: 80vh;
            overflow-y: auto;
            transform: translateY(50px);
            transition: transform 0.3s ease;
        `;
        
        const modalHeader = modal.querySelector('.modal-header');
        modalHeader.style.cssText = `
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1.5rem;
            padding-bottom: 1rem;
            border-bottom: 1px solid var(--gray-200);
        `;
        
        const successIcon = modal.querySelector('.success-icon');
        successIcon.style.cssText = `
            width: 60px;
            height: 60px;
            background: #10B981;
            color: white;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto 1rem;
        `;
        
        const successIconSvg = successIcon.querySelector('svg');
        successIconSvg.style.cssText = `
            width: 30px;
            height: 30px;
        `;
        
        const nextSteps = modal.querySelector('.next-steps');
        nextSteps.style.cssText = `
            background: var(--gray-100);
            padding: 1rem;
            border-radius: 8px;
            margin: 1rem 0;
        `;
        
        const modalActions = modal.querySelector('.modal-actions');
        modalActions.style.cssText = `
            display: flex;
            gap: 1rem;
            justify-content: center;
            margin-top: 1.5rem;
        `;
        
        document.body.appendChild(modal);
        
        // Animate in
        setTimeout(() => {
            modal.style.opacity = '1';
            modalContent.style.transform = 'translateY(0)';
        }, 100);
        
        // Close modal functionality
        modal.querySelectorAll('.modal-close').forEach(closeBtn => {
            closeBtn.addEventListener('click', () => {
                modal.style.opacity = '0';
                modalContent.style.transform = 'translateY(50px)';
                setTimeout(() => {
                    if (modal.parentNode) {
                        modal.parentNode.removeChild(modal);
                    }
                }, 300);
            });
        });
        
        // Close on backdrop click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.querySelector('.modal-close').click();
            }
        });
    }
    
    // Notification system (reuse from main script)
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
    
    // Auto-save form data to localStorage
    function saveFormData() {
        const formData = collectFormData();
        localStorage.setItem('solverAiOnboarding', JSON.stringify(formData));
    }
    
    function loadFormData() {
        const savedData = localStorage.getItem('solverAiOnboarding');
        if (savedData) {
            try {
                const data = JSON.parse(savedData);
                
                // Restore form values
                if (data.companyName) document.getElementById('company-name').value = data.companyName;
                if (data.industry) document.getElementById('industry').value = data.industry;
                if (data.companySize) document.getElementById('company-size').value = data.companySize;
                if (data.budget) document.getElementById('budget').value = data.budget;
                if (data.challenges) document.getElementById('current-challenges').value = data.challenges;
                
                // Restore solution selections
                data.solutions.forEach(solution => {
                    selectedSolutions.add(solution);
                    const card = document.querySelector(`[data-solution="${solution}"]`);
                    if (card) card.classList.add('selected');
                });
                
                // Restore integration checkboxes
                data.integrations.forEach(integration => {
                    const checkbox = document.querySelector(`input[name="integrations"][value="${integration}"]`);
                    if (checkbox) checkbox.checked = true;
                });
                
                // Restore deployment selection
                if (data.deployment) {
                    const radio = document.querySelector(`input[name="deployment"][value="${data.deployment}"]`);
                    if (radio) radio.checked = true;
                }
            } catch (e) {
                console.error('Error loading saved form data:', e);
            }
        }
    }
    
    // Save form data on input changes
    document.addEventListener('input', saveFormData);
    document.addEventListener('change', saveFormData);
    
    // Load saved data on page load
    loadFormData();
    
    // Initialize progress bar
    updateProgressBar();
    
    console.log('Get Started page loaded successfully! 🚀');
});