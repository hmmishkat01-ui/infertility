/* =============================================
   বন্ধ্যাত্ব চিকিৎসা - ডা. মুহা. মুশফিকুর রহমান
   script.js
   ============================================= */

/* ===== MODAL ===== */
function openModal(id) {
    document.getElementById(id).classList.add('active');
    document.body.style.overflow = 'hidden';
}
function closeModal(id) {
    document.getElementById(id).classList.remove('active');
    document.body.style.overflow = '';
}
function closeOnOverlay(e, id) {
    if (e.target === e.currentTarget) closeModal(id);
}
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal-overlay.active').forEach(function(m) {
            m.classList.remove('active');
            document.body.style.overflow = '';
        });
    }
});

/* ===== FAQ ===== */
function toggleFaq(btn) {
    var item   = btn.closest('.faq-item');
    var answer = btn.nextElementSibling;
    var icon   = btn.querySelector('.faq-toggle i');
    var isOpen = item.classList.contains('open');

    document.querySelectorAll('.faq-item.open').forEach(function(i) {
        i.classList.remove('open');
        i.querySelector('.faq-answer').style.maxHeight = null;
        i.querySelector('.faq-toggle i').className = 'fas fa-plus';
    });

    if (!isOpen) {
        item.classList.add('open');
        answer.style.maxHeight = answer.scrollHeight + 'px';
        icon.className = 'fas fa-times';
    }
}

/* ===== SCROLL REVEAL ===== */
var revealEls = document.querySelectorAll('.reveal');
var revealObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry, i) {
        if (entry.isIntersecting) {
            setTimeout(function() { entry.target.classList.add('visible'); }, i * 100);
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });
revealEls.forEach(function(el) { revealObserver.observe(el); });

/* ===== COUNTER ===== */
function animateCounter(el) {
    var target   = parseInt(el.getAttribute('data-target'));
    var duration = 2000;
    var start    = performance.now();
    function update(now) {
        var progress = Math.min((now - start) / duration, 1);
        var ease     = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(ease * target).toLocaleString('bn-BD');
        if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
}
var counterObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });
document.querySelectorAll('[data-target]').forEach(function(el) { counterObserver.observe(el); });


document.querySelectorAll('.service-detail-card').forEach(function(card) {
    card.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            var modalId = card.getAttribute('onclick').match(/'([^']+)'/);
            if (modalId && modalId[1]) openModal(modalId[1]);
        }
    });
});




/* ===== HERO GALLERY ===== */
(function () {
    var galleryImages = document.querySelectorAll('.hero-gallery-track img');
    var galleryDots = document.querySelectorAll('.hero-gallery-dot');
    if (!galleryImages.length) return;

    var currentIndex = 0;
    var intervalId;

    function showSlide(index) {
        galleryImages.forEach(function (img, i) {
            img.classList.toggle('active', i === index);
        });
        galleryDots.forEach(function (dot, i) {
            dot.classList.toggle('active', i === index);
        });
        currentIndex = index;
    }

    function nextSlide() {
        showSlide((currentIndex + 1) % galleryImages.length);
    }

    function startAutoplay() {
        intervalId = setInterval(nextSlide, 2800);
    }

    function stopAutoplay() {
        clearInterval(intervalId);
    }

    galleryDots.forEach(function (dot, index) {
        dot.addEventListener('click', function () {
            showSlide(index);
            stopAutoplay();
            startAutoplay();
        });
    });

    var wrap = document.querySelector('.hero-gallery-wrap');
    if (wrap) {
        wrap.addEventListener('mouseenter', stopAutoplay);
        wrap.addEventListener('mouseleave', startAutoplay);
    }

    showSlide(0);
    startAutoplay();
})();
