/* ============================================
   CONTACT.JS - Pierre Paul DOSSOU
   Validation et gestion du formulaire de contact
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    'use strict';
    
    const form = document.getElementById('contactForm');
    const messageContainer = document.getElementById('formMessage');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Récupération des champs
            const firstName = document.getElementById('firstName');
            const lastName = document.getElementById('lastName');
            const email = document.getElementById('email');
            const subject = document.getElementById('subject');
            const message = document.getElementById('message');
            
            // Validation
            const errors = [];
            
            if (!firstName.value.trim()) {
                errors.push('Le prénom est requis');
                firstName.style.borderColor = '#ff4444';
            } else {
                firstName.style.borderColor = '';
            }
            
            if (!lastName.value.trim()) {
                errors.push('Le nom est requis');
                lastName.style.borderColor = '#ff4444';
            } else {
                lastName.style.borderColor = '';
            }
            
            if (!email.value.trim()) {
                errors.push('L\'email est requis');
                email.style.borderColor = '#ff4444';
            } else if (!isValidEmail(email.value)) {
                errors.push('Veuillez entrer un email valide');
                email.style.borderColor = '#ff4444';
            } else {
                email.style.borderColor = '';
            }
            
            if (!subject.value.trim()) {
                errors.push('Le sujet est requis');
                subject.style.borderColor = '#ff4444';
            } else {
                subject.style.borderColor = '';
            }
            
            if (!message.value.trim()) {
                errors.push('Le message est requis');
                message.style.borderColor = '#ff4444';
            } else if (message.value.trim().length < 10) {
                errors.push('Le message doit contenir au moins 10 caractères');
                message.style.borderColor = '#ff4444';
            } else {
                message.style.borderColor = '';
            }
            
            // Affichage des erreurs
            if (errors.length > 0) {
                showMessage('❌ ' + errors.join('<br>'), 'error');
                return;
            }
            
            // Simulation d'envoi
            const submitBtn = form.querySelector('.btn-submit');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.innerHTML = '⏳ Envoi en cours...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                // Succès
                showMessage('✅ Votre message a été envoyé avec succès ! Je vous répondrai dans les plus brefs délais.', 'success');
                
                // Réinitialisation
                form.reset();
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                
                // Nettoyer les bordures
                document.querySelectorAll('.form-group input, .form-group textarea').forEach(input => {
                    input.style.borderColor = '';
                });
                
            }, 1500);
        });
        
        // Réinitialisation des bordures au focus
        document.querySelectorAll('.form-group input, .form-group textarea').forEach(input => {
            input.addEventListener('focus', function() {
                this.style.borderColor = '';
            });
        });
    }
    
    // ========== VALIDATION EMAIL ==========
    function isValidEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }
    
    // ========== AFFICHAGE MESSAGE ==========
    function showMessage(text, type) {
        messageContainer.innerHTML = text;
        messageContainer.className = 'form-message ' + type;
        messageContainer.style.display = 'block';
        
        // Masquer après 8 secondes
        clearTimeout(messageContainer._timer);
        messageContainer._timer = setTimeout(() => {
            messageContainer.style.display = 'none';
        }, 8000);
    }
});