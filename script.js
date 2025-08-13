/**
 * Financial Readiness Gate Evidence Ledger - Interactive Script
 * Basic client-side functionality for the GitHub Pages demo site
 */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('Financial Readiness Gate Evidence Ledger - Demo Site Loaded');
    
    // Initialize interactive elements
    initializeDemoButton();
    addSmoothScrolling();
    addPageLoadAnimation();
});

/**
 * Initialize the demo button functionality
 */
function initializeDemoButton() {
    const demoButton = document.getElementById('demo-button');
    
    if (demoButton) {
        demoButton.addEventListener('click', function() {
            // Demo functionality
            showDemoModal();
        });
    }
}

/**
 * Show demo modal with information about the system
 */
function showDemoModal() {
    const modalContent = `
        <div id="demo-modal" style="
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0,0,0,0.8);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 1000;
        ">
            <div style="
                background: white;
                padding: 2rem;
                border-radius: 10px;
                max-width: 500px;
                width: 90%;
                box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            ">
                <h2 style="color: #667eea; margin-bottom: 1rem;">🚀 Demo Information</h2>
                <p style="margin-bottom: 1rem;">This is a demonstration of the Financial Readiness Gate Evidence Ledger static site hosted on GitHub Pages.</p>
                
                <div style="background-color: #f8f9fa; padding: 1rem; border-radius: 5px; margin: 1rem 0;">
                    <h3 style="color: #495057; margin-bottom: 0.5rem;">Key Features:</h3>
                    <ul style="margin: 0; padding-left: 1.5rem;">
                        <li>Metadata-only evidence storage</li>
                        <li>Cryptographic verification</li>
                        <li>RBAC & Safety Mode</li>
                        <li>Privacy-first architecture</li>
                    </ul>
                </div>
                
                <p style="margin-bottom: 1.5rem;"><strong>Note:</strong> This is a static demonstration site. The full application would include secure backend services and compliance frameworks.</p>
                
                <div style="text-align: center;">
                    <button onclick="closeDemoModal()" style="
                        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                        color: white;
                        border: none;
                        padding: 0.8rem 2rem;
                        border-radius: 5px;
                        cursor: pointer;
                        font-size: 1rem;
                    ">Close</button>
                </div>
            </div>
        </div>
    `;
    
    // Add modal to page
    document.body.insertAdjacentHTML('beforeend', modalContent);
    
    // Add click handler to close modal when clicking outside
    document.getElementById('demo-modal').addEventListener('click', function(e) {
        if (e.target.id === 'demo-modal') {
            closeDemoModal();
        }
    });
}

/**
 * Close the demo modal
 */
function closeDemoModal() {
    const modal = document.getElementById('demo-modal');
    if (modal) {
        modal.remove();
    }
}

/**
 * Add smooth scrolling for internal links
 */
function addSmoothScrolling() {
    // Add smooth scrolling to any internal links that might be added
    document.addEventListener('click', function(e) {
        if (e.target.tagName === 'A' && e.target.getAttribute('href')?.startsWith('#')) {
            e.preventDefault();
            const targetId = e.target.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
}

/**
 * Add subtle page load animations
 */
function addPageLoadAnimation() {
    // Add fade-in animation to sections
    const sections = document.querySelectorAll('section');
    sections.forEach((section, index) => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        
        // Stagger the animations
        setTimeout(() => {
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }, 200 * (index + 1));
    });
    
    // Add animation to header
    const header = document.querySelector('header');
    if (header) {
        header.style.opacity = '0';
        header.style.transform = 'translateY(-20px)';
        header.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        
        setTimeout(() => {
            header.style.opacity = '1';
            header.style.transform = 'translateY(0)';
        }, 100);
    }
}

/**
 * Add some interactive hover effects
 */
document.addEventListener('DOMContentLoaded', function() {
    // Add hover effect for sections (already handled by CSS, but we can add JS enhancements)
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 8px 16px rgba(0,0,0,0.15)';
        });
        
        section.addEventListener('mouseleave', function() {
            this.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
        });
    });
});

// Global error handler for demo purposes
window.addEventListener('error', function(e) {
    console.warn('Demo site error handled:', e.message);
});

// Add some console styling for fun
console.log('%c🔒 Financial Readiness Gate Evidence Ledger', 'color: #667eea; font-size: 18px; font-weight: bold;');
console.log('%cPrivacy-first • Metadata-only • Cryptographically verified', 'color: #764ba2; font-style: italic;');
