document.addEventListener('DOMContentLoaded', function() {

    // --- Script para animaciones de scroll (ScrollReveal) ---
    if (typeof ScrollReveal !== 'undefined') {
        const sr = ScrollReveal({ distance: '60px', duration: 1800, easing: 'ease-out', reset: false });
        sr.reveal('.reveal', { origin: 'bottom', interval: 150, viewFactor: 0.2 });
    }

    // ==========================================================
    // --- LÓGICA GENÉRICA PARA MANEJAR MÚLTIPLES MODALES ---
    // ==========================================================
    const openModalButtons = document.querySelectorAll('[data-modal-target]');
    const closeModalButtons = document.querySelectorAll('[data-modal-close]');
    
    const openModal = (modal) => {
        if (modal == null) return;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    const closeModal = (modal) => {
        if (modal == null) return;
        modal.classList.remove('active');
        document.body.style.overflow = '';
    };

    openModalButtons.forEach(button => {
        button.addEventListener('click', () => {
            const modal = document.querySelector(button.dataset.modalTarget);
            openModal(modal);
        });
    });

    closeModalButtons.forEach(button => {
        button.addEventListener('click', () => {
            const modal = button.closest('.modal');
            closeModal(modal);
        });
    });
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const activeModal = document.querySelector('.modal.active');
            closeModal(activeModal);
        }
    });
});