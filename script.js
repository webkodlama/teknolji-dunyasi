/**
 * TEKNOLOJİ DÜNYASI - ANA JAVASCRIPT DOSYASI
 * 
 * İçerik:
 * 1. Mobil Menü İşlemleri
 * 2. Scroll Animasyonları (AOS benzeri)
 * 3. Sayı Sayaçları
 * 4. Smooth Scroll
 * 5. Geri Dönüş Butonu
 * 6. Header Scroll Efekti
 */

// =====================================================
// 1. DOM Yüklendiğinde Çalışacak Fonksiyonlar
// =====================================================
document.addEventListener('DOMContentLoaded', function() {
    initMobileMenu();
    initScrollAnimations();
    initCounters();
    initSmoothScroll();
    initBackToTop();
    initHeaderScroll();
    initNewsletterForm();
});


// =====================================================
// 2. MOBİL MENÜ İŞLEMLERİ
// =====================================================
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
    
    if (!mobileMenuBtn || !mobileMenu) return;
    
    // Menü aç/kapat
    mobileMenuBtn.addEventListener('click', function() {
        this.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        
        // Body scroll'u engelle
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });
    
    // Menü linklerine tıklandığında menüyü kapat
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenuBtn.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
    
    // Sayfa dışına tıklandığında menüyü kapat
    document.addEventListener('click', function(e) {
        if (!mobileMenu.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
            mobileMenuBtn.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}


// =====================================================
// 3. SCROLL ANİMASYONLARI (AOS Benzeri)
// =====================================================
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('[data-aos]');
    
    if (animatedElements.length === 0) return;
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const delay = element.getAttribute('data-aos-delay') || 0;
                
                setTimeout(() => {
                    element.classList.add('aos-animate');
                }, parseInt(delay));
                
                // Bir kez çalıştır
                observer.unobserve(element);
            }
        });
    }, observerOptions);
    
    animatedElements.forEach(element => {
        observer.observe(element);
    });
}


// =====================================================
// 4. SAYI SAYAÇLARI
// Hero bölümündeki istatistik sayılarını animasyonlu artırır
// =====================================================
function initCounters() {
    const counters = document.querySelectorAll('.stat-number[data-count]');
    
    if (counters.length === 0) return;
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-count'));
                const duration = 2000; // 2 saniye
                const step = target / (duration / 16); // 60fps
                
                let current = 0;
                const updateCounter = () => {
                    current += step;
                    if (current < target) {
                        counter.textContent = Math.floor(current).toLocaleString('tr-TR');
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target.toLocaleString('tr-TR');
                    }
                };
                
                updateCounter();
                observer.unobserve(counter);
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => {
        observer.observe(counter);
    });
}


// =====================================================
// 5. SMOOTH SCROLL (Yumuşak Kaydırma)
// Tüm iç linkler için yumuşak kaydırma
// =====================================================
function initSmoothScroll() {
    // Tüm bağlantıları seç
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Sadece geçerli hedefleri işle
            if (href === '#') return;
            
            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                
                // Header yüksekliğini hesaba kat
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Aktif menü linkini güncelle
                updateActiveNavLink(href);
            }
        });
    });
}

// Aktif navigasyon linkini güncelle
function updateActiveNavLink(activeHref) {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === activeHref) {
            link.classList.add('active');
        }
    });
}


// =====================================================
// 6. GERİ DÖNÜŞ BUTONU (Back to Top)
// Sayfanın sonuna inince görünür
// =====================================================
function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    
    if (!backToTopBtn) return;
    
    // Scroll event listener
    window.addEventListener('scroll', throttle(() => {
        if (window.pageYOffset > 500) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    }, 100));
    
    // Tıklama eventi
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}


// =====================================================
// 7. HEADER SCROLL EFEKTİ
// Sayfa aşağı kaydırıldığında header'a stil ekler
// =====================================================
function initHeaderScroll() {
    const header = document.getElementById('header');
    
    if (!header) return;
    
    window.addEventListener('scroll', throttle(() => {
        if (window.pageYOffset > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }, 50));
}


// =====================================================
// 8. NEWSLETTER FORMU
// Form gönderimini işler
// =====================================================
function initNewsletterForm() {
    const form = document.getElementById('newsletterForm');
    
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = this.querySelector('input[type="email"]').value;
        const submitBtn = this.querySelector('.btn-submit');
        const originalText = submitBtn.innerHTML;
        
        // Buton durumunu güncelle
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Gönderiliyor...';
        submitBtn.disabled = true;
        
        // Simüle edilmiş gönderim (gerçek projede API çağrısı yapılır)
        setTimeout(() => {
            submitBtn.innerHTML = '<i class="fas fa-check"></i> Abone Olundu!';
            submitBtn.style.background = 'var(--color-success)';
            
            // Başarılı mesaj göster
            showNotification('Bültenimize başarıyla abone oldunuz!', 'success');
            
            // Formu sıfırla
            this.reset();
            
            // Butonu eski haline getir
            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.style.background = '';
                submitBtn.disabled = false;
            }, 3000);
        }, 1500);
    });
}


// =====================================================
// 9. BİLDİRİM SİSTEMİ
// Kullanıcıya geri bildirim gösterir
// =====================================================
function showNotification(message, type = 'info') {
    // Mevcut bildirimleri kaldır
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(n => n.remove());
    
    // Yeni bildirim oluştur
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    const icon = type === 'success' ? 'fa-check-circle' : 
                 type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle';
    
    notification.innerHTML = `
        <i class="fas ${icon}"></i>
        <span>${message}</span>
    `;
    
    // Stil ekle
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#6366f1'};
        color: white;
        padding: 16px 24px;
        border-radius: 12px;
        display: flex;
        align-items: center;
        gap: 12px;
        font-weight: 500;
        box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.3);
        z-index: 9999;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Otomatik kapat
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}


// =====================================================
// 10. YARDIMCI FONKSİYONLAR
// =====================================================

// Throttle fonksiyonu - Performans için scroll event'lerini sınırlar
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// CSS Animasyonları ekle
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);


// =====================================================
// 11. SEKTİYON GÖZLEMİ (Aktif Menü Linki)
// Hangi bölümde olduğunu tespit eder
// =====================================================
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            if (id) {
                updateActiveNavLink(`#${id}`);
            }
        }
    });
}, {
    rootMargin: '-50% 0px -50% 0px',
    threshold: 0
});

// Tüm section'ları gözlemle
document.querySelectorAll('section[id]').forEach(section => {
    sectionObserver.observe(section);
});
