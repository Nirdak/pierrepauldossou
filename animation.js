/* ============================================
   ANIMATION.JS - Pierre Paul DOSSOU
   Animations avancées (typing, compteurs, etc.)
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    'use strict';
    
    // ========== TYPING EFFECT ==========
    const typedElement = document.getElementById('typedText');
    
    if (typedElement) {
        const words = [
            'UI/UX Designer',
            'Graphiste',
            'Développeur Web',
            'Électronicien',
            'Maintenance Informatique'
        ];
        
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let isTypingPaused = false;
        
        function typeEffect() {
            const currentWord = words[wordIndex];
            
            if (isDeleting) {
                // Suppression
                typedElement.textContent = currentWord.substring(0, charIndex - 1);
                charIndex--;
                
                if (charIndex === 0) {
                    isDeleting = false;
                    wordIndex = (wordIndex + 1) % words.length;
                    setTimeout(typeEffect, 500);
                    return;
                }
                
                setTimeout(typeEffect, 50);
            } else {
                // Écriture
                typedElement.textContent = currentWord.substring(0, charIndex + 1);
                charIndex++;
                
                if (charIndex === currentWord.length) {
                    isDeleting = true;
                    setTimeout(typeEffect, 2000);
                    return;
                }
                
                setTimeout(typeEffect, 100);
            }
        }
        
        // Démarrer le typing après un court délai
        setTimeout(typeEffect, 500);
    }
    
    // ========== COUNTER ANIMATION ==========
    const counters = document.querySelectorAll('.stat-number');
    
    if (counters.length > 0) {
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = parseInt(entry.target.dataset.target);
                    animateCounter(entry.target, target);
                    counterObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        counters.forEach(counter => {
            counterObserver.observe(counter);
        });
    }
    
    function animateCounter(element, target) {
        let current = 0;
        const increment = target / 60;
        const duration = 2000;
        const steps = 60;
        const stepTime = duration / steps;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current);
        }, stepTime);
    }
    
    // ========== SKILL BARS ANIMATION ==========
    const skillBars = document.querySelectorAll('.skill-bar-fill');
    
    if (skillBars.length > 0) {
        const skillObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const width = parseInt(entry.target.dataset.width);
                    entry.target.style.width = width + '%';
                    skillObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });
        
        skillBars.forEach(bar => {
            skillObserver.observe(bar);
        });
    }
});