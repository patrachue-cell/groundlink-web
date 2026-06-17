document.addEventListener('DOMContentLoaded', () => {

    // ==========================================================================
    // 1. Sticky Navigation Scroll Effect
    // ==========================================================================
    const header = document.getElementById('main-header');
    
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    // ==========================================================================
    // 2. Mobile Menu Toggle
    // ==========================================================================
    const mobileToggle = document.getElementById('btn-mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-item');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when a link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // ==========================================================================
    // 3. Active Nav Link Intersection Observer
    // ==========================================================================
    const sections = document.querySelectorAll('section');
    
    if (sections.length > 0 && navLinks.length > 0) {
        const navObserverOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.3
        };

        const navObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const activeId = entry.target.getAttribute('id');
                    
                    navLinks.forEach(link => {
                        const href = link.getAttribute('href');
                        if (href === `#${activeId}` || href.endsWith(`#${activeId}`)) {
                            link.classList.add('active');
                        } else {
                            link.classList.remove('active');
                        }
                    });
                }
            });
        }, navObserverOptions);

        sections.forEach(section => {
            navObserver.observe(section);
        });
    }

    // ==========================================================================
    // 4. Operations Dashboard Tab Switching Logic
    // ==========================================================================
    const tabButtons = document.querySelectorAll('#dashboard-tabs .tab-btn');
    const tabPanes = document.querySelectorAll('.dashboard-body .tab-pane');

    if (tabButtons.length > 0 && tabPanes.length > 0) {
        tabButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const targetTab = btn.getAttribute('data-tab');

                // Deactivate all buttons
                tabButtons.forEach(b => b.classList.remove('active'));
                // Activate current button
                btn.classList.add('active');

                // Deactivate all panes
                tabPanes.forEach(pane => pane.classList.remove('active'));
                // Activate target pane
                const targetPane = document.getElementById(`tab-content-${targetTab}`);
                if (targetPane) {
                    targetPane.classList.add('active');
                }
            });
        });
    }

    // ==========================================================================
    // 5. Scroll Reveal Animation
    // ==========================================================================
    const rawRevealElements = [
        ...document.querySelectorAll('.content-card'),
        document.getElementById('solutions-visual-container'),
        document.getElementById('solutions-text'),
        document.getElementById('warden-details-content'),
        document.getElementById('vision-card'),
        document.getElementById('contact-text'),
        document.getElementById('contact-form-wrapper')
    ];

    // Filter out null elements
    const revealElements = rawRevealElements.filter(el => el !== null && el !== undefined);

    if (revealElements.length > 0) {
        // Add styles dynamically for reveal elements
        const style = document.createElement('style');
        style.innerHTML = `
            .reveal-element {
                opacity: 0;
                transform: translateY(30px);
                transition: opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1), 
                            transform 0.8s cubic-bezier(0.4, 0, 0.2, 1);
            }
            .reveal-element.reveal-active {
                opacity: 1;
                transform: translateY(0);
            }
        `;
        document.head.appendChild(style);

        revealElements.forEach(el => {
            el.classList.add('reveal-element');
        });

        const revealObserverOptions = {
            root: null,
            threshold: 0.1
        };

        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('reveal-active');
                    revealObserver.unobserve(entry.target); // Animate only once
                }
            });
        }, revealObserverOptions);

        revealElements.forEach(el => {
            revealObserver.observe(el);
        });
    }

    // ==========================================================================
    // 6. Contact Form Submission Handler
    // ==========================================================================
    const contactForm = document.getElementById('form-contact');
    const submitBtn = document.getElementById('btn-submit-contact');

    if (contactForm && submitBtn) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const nameInput = document.getElementById('input-name');
            const emailInput = document.getElementById('input-email');
            const name = nameInput ? nameInput.value : '';
            const email = emailInput ? emailInput.value : '';

            // Disable button and show loading state
            submitBtn.disabled = true;
            const originalText = submitBtn.innerText;
            submitBtn.innerText = '신청을 처리하고 있습니다...';

            // Simulate API call delay
            setTimeout(() => {
                // Success response popup
                alert('그라운드링크 비즈니스 상담 문의가 접수되었습니다. 곧 담당 전문가가 연락드리겠습니다.');
                
                // Log new activity to the Consulting tab log list dynamically
                const consultingPane = document.getElementById('tab-content-aiconsulting');
                if (consultingPane) {
                    const logList = consultingPane.querySelector('.recent-logs');
                    if (logList) {
                        const newLog = document.createElement('p');
                        newLog.className = 'log-line';
                        newLog.innerHTML = `✓ [Inquiry] ${name}님 (${email.substring(0, 3)}***) 상담 신청이 실시간 연동되었습니다.`;
                        
                        // Prepend log to the list (insert right under log title)
                        const title = logList.querySelector('.log-title');
                        if (title && title.nextSibling) {
                            logList.insertBefore(newLog, title.nextSibling);
                        } else {
                            logList.appendChild(newLog);
                        }
                    }
                }

                // Reset form
                contactForm.reset();
                submitBtn.disabled = false;
                submitBtn.innerText = originalText;
                
            }, 1200);
        });
    }

    // ==========================================================================
    // 7. SaaS Warden Interactive Demo Playground Logic
    // ==========================================================================
    const kpiTotal = document.getElementById('warden-kpi-total');
    const kpiWasted = document.getElementById('warden-kpi-wasted');
    const kpiOptimized = document.getElementById('warden-kpi-optimized');
    const kpiCount = document.getElementById('warden-kpi-count');
    const celebrateBanner = document.getElementById('warden-celebrate-banner');
    const toastContainer = document.getElementById('warden-toast-container');
    const applyButtons = document.querySelectorAll('.btn-apply-rec');

    if (kpiTotal && kpiWasted && kpiOptimized && kpiCount && toastContainer && applyButtons.length > 0) {
        let totalSpend = 10120;
        let wastedSpend = 3810;
        let optimizedSpend = 6310;
        let activeRecs = applyButtons.length;

        applyButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const recItem = btn.closest('.warden-rec-item');
                if (!recItem || recItem.classList.contains('applied')) return;

                const savings = parseInt(recItem.getAttribute('data-savings'), 10);
                const appName = recItem.getAttribute('data-app');

                // 1. Update State
                wastedSpend -= savings;
                optimizedSpend += savings;
                activeRecs -= 1;

                // 2. Update UI Metrics with transition animation
                animateKpiChange(kpiWasted, `$${wastedSpend.toLocaleString()}`);
                animateKpiChange(kpiOptimized, `$${optimizedSpend.toLocaleString()}`);
                kpiCount.innerText = `${activeRecs} 건`;

                // 3. Mark Recommendation as Applied
                recItem.classList.add('applied');
                btn.innerText = '적용됨';
                btn.disabled = true;

                // 4. Strikethrough corresponding ghost accounts
                const ghostRows = document.querySelectorAll(`.ghost-row[data-app="${appName}"]`);
                ghostRows.forEach(row => {
                    row.classList.add('resolved');
                });

                // 5. Show Success Toast Notification
                showWardenToast(`🎉 ${appName} 최적화 완료! 월 $${savings} (연 $${(savings * 12).toLocaleString()}) 절감`);

                // 6. Check if all recommendations are applied
                if (activeRecs === 0) {
                    setTimeout(() => {
                        if (celebrateBanner) {
                            celebrateBanner.classList.remove('hidden');
                        }
                        kpiWasted.classList.remove('text-red');
                        kpiWasted.classList.add('text-green');
                        kpiWasted.innerText = '$0';
                        showWardenToast('🚀 축하합니다! 모든 SaaS 비용 최적화가 완성되었습니다!');
                    }, 400);
                }
            });
        });

        function animateKpiChange(element, newValue) {
            element.innerText = newValue;
            element.style.transform = 'scale(1.15)';
            element.style.display = 'inline-block';
            element.style.transition = 'transform 0.15s ease-out';
            
            setTimeout(() => {
                element.style.transform = 'scale(1)';
            }, 150);
        }

        function showWardenToast(message) {
            const toast = document.createElement('div');
            toast.className = 'warden-toast';
            toast.innerHTML = `
                <span class="warden-toast-icon">🛡️</span>
                <span class="warden-toast-message">${message}</span>
            `;
            
            toastContainer.appendChild(toast);

            // Slide out after 3.5 seconds
            setTimeout(() => {
                toast.classList.add('fade-out');
                setTimeout(() => {
                    toast.remove();
                }, 400);
            }, 3500);
        }
    }
});
