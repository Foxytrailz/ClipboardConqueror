document.addEventListener('DOMContentLoaded', function() {
    loadStats();
    
    setInterval(loadStats, 30000);
});

async function loadStats() {
    try {
        const response = await fetch('/api/stats');
        const data = await response.json();
        
        const pageViewsEl = document.getElementById('pageViews');
        const adImpressionsEl = document.getElementById('adImpressions');
        const revenueEl = document.getElementById('revenue');
        
        if (pageViewsEl) {
            animateValue(pageViewsEl, 0, data.pageViews, 1000);
        }
        if (adImpressionsEl) {
            animateValue(adImpressionsEl, 0, data.adImpressions, 1000);
        }
        if (revenueEl) {
            animateValue(revenueEl, 0, parseFloat(data.revenue), 1000, true);
        }
    } catch (error) {
        console.error('Error loading stats:', error);
    }
}

function animateValue(element, start, end, duration, isDecimal = false) {
    const startTime = performance.now();
    const range = end - start;
    
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        const easeOutQuad = progress * (2 - progress);
        const current = start + (range * easeOutQuad);
        
        if (isDecimal) {
            element.textContent = current.toFixed(2);
        } else {
            element.textContent = Math.floor(current).toLocaleString();
        }
        
        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }
    
    requestAnimationFrame(update);
}

const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', function() {
        const navLinks = document.querySelector('.nav-links');
        navLinks.classList.toggle('active');
    });
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
    } else {
        header.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
    }
});

console.log('💰 AdRevenue Web App Loaded');
console.log('📊 Ready to monetize your content!');
