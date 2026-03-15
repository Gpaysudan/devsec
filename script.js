// تهيئة AOS
AOS.init({
    duration: 800,
    once: true,
    offset: 100,
    easing: 'ease-in-out'
});

// نظام إدارة الثيم (الوضع الليلي/النهاري)
class ThemeManager {
    constructor() {
        this.theme = localStorage.getItem('theme') || 'light';
        this.init();
    }

    init() {
        // تطبيق الثيم المحفوظ
        document.documentElement.setAttribute('data-theme', this.theme);
        
        // تحديث الأيقونات
        this.updateIcons();
        
        // إضافة مستمعي الأحداث للأزرار
        this.setupEventListeners();
    }

    toggleTheme() {
        this.theme = this.theme === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', this.theme);
        localStorage.setItem('theme', this.theme);
        this.updateIcons();
        this.showNotification(`الوضع ${this.theme === 'light' ? 'النهاري' : 'الليلي'} مفعل`, 'info');
    }

    updateIcons() {
        const icons = document.querySelectorAll('.theme-toggle-btn i, .floating-theme-toggle i');
        icons.forEach(icon => {
            icon.className = this.theme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
        });
    }

    setupEventListeners() {
        // أزرار تغيير الثيم
        document.querySelectorAll('.theme-toggle-btn, .floating-theme-toggle').forEach(btn => {
            btn.addEventListener('click', () => this.toggleTheme());
        });
    }

    showNotification(message, type) {
        if (typeof window.showNotification === 'function') {
            window.showNotification(message, type);
        } else {
            alert(message);
        }
    }
}

// تهيئة مدير الثيم
const themeManager = new ThemeManager();

// تهيئة Typed.js للألقاب
let typed;
if (document.querySelector('.typed-text')) {
    typed = new Typed('.typed-text', {
        strings: [
            'خبير أمن سيبراني',
            'مطور تطبيقات',
            'باحث في الثغرات الأمنية',
            'محقق جنائي رقمي',
            'Bug Hunter',
            'Penetration Tester',
            'تطبيقات جوال',
            'تطبيقات ويب',
            'تطبيقات سطح المكتب',
            'أنظمة متكاملة'
        ],
        typeSpeed: 100,
        backSpeed: 60,
        loop: true,
        rtl: true
    });
}

// تغيير شريط التنقل عند التمرير
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('navbar');
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    
    // تحديث الروابط النشطة
    updateActiveNavLink();
    
    // تأثير parallax للخلفية
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        heroSection.style.backgroundPositionY = window.scrollY * 0.5 + 'px';
    }
    
    // إظهار/إخفاء زر العودة للأعلى
    const scrollTopBtn = document.getElementById('scroll-to-top');
    if (scrollTopBtn) {
        if (window.scrollY > 500) {
            scrollTopBtn.style.display = 'flex';
        } else {
            scrollTopBtn.style.display = 'none';
        }
    }
});

// تحديث الرابط النشط في شريط التنقل
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (!sections.length || !navLinks.length) return;
    
    let current = '';
    const scrollPosition = window.scrollY + 100;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionBottom = sectionTop + section.offsetHeight;
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href && href.includes(current) && current) {
            link.classList.add('active');
        }
    });
}

// تمرير سلس عند النقر على الروابط
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const target = document.querySelector(targetId);
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// تأثيرات hover لبطاقات المشاريع
const projectCards = document.querySelectorAll('.project-card, .cyber-card, .forensics-case');
projectCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// تأثير حركي لبطاقات الأمن السيبراني
document.querySelectorAll('.cyber-card, .forensics-case').forEach(card => {
    card.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const angleX = (y - centerY) / 20;
        const angleY = (centerX - x) / 20;
        
        this.style.transform = `perspective(1000px) rotateX(${angleX}deg) rotateY(${angleY}deg) translateY(-10px)`;
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
});

// إحصائيات متحركة
function animateStats() {
    const stats = document.querySelectorAll('.stat-number');
    stats.forEach(stat => {
        const targetText = stat.textContent;
        const target = parseInt(targetText);
        if (isNaN(target)) return;
        
        let current = 0;
        const increment = target / 50;
        const updateStat = () => {
            if (current < target) {
                current += increment;
                stat.textContent = Math.ceil(current) + '+';
                requestAnimationFrame(updateStat);
            } else {
                stat.textContent = target + '+';
            }
        };
        updateStat();
    });
}

// مراقبة ظهور الإحصائيات
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateStats();
            statsObserver.unobserve(entry.target);
        }
    });
});

const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
    statsObserver.observe(heroStats);
}

// نموذج التواصل المحسن
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري الإرسال...';
        submitBtn.disabled = true;
        
        // جمع البيانات
        const formData = new FormData(this);
        const data = Object.fromEntries(formData);
        
        // محاكاة إرسال النموذج
        setTimeout(() => {
            window.showNotification('تم إرسال الرسالة بنجاح! سنتواصل معك قريباً.', 'success');
            this.reset();
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 2000);
    });
}

// دالة عرض الإشعارات المحسنة
function showNotification(message, type = 'info') {
    // إزالة أي إشعار سابق
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    let icon = 'fa-info-circle';
    if (type === 'success') icon = 'fa-check-circle';
    if (type === 'error') icon = 'fa-exclamation-circle';
    
    notification.innerHTML = `
        <i class="fas ${icon}"></i>
        <span>${message}</span>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: ${type === 'success' ? 'linear-gradient(135deg, #00b894, #00cec9)' : 
                    type === 'error' ? 'linear-gradient(135deg, #d63031, #e17055)' : 
                    'linear-gradient(135deg, #6c5ce7, #a363d9)'};
        color: white;
        padding: 15px 30px;
        border-radius: 50px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        z-index: 9999;
        display: flex;
        align-items: center;
        gap: 10px;
        font-weight: 500;
        animation: slideDown 0.3s ease;
        direction: rtl;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideUp 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// دالة لنسخ النص إلى الحافظة
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showNotification('تم النسخ إلى الحافظة!', 'success');
    }).catch(err => {
        console.error('فشل النسخ:', err);
        showNotification('فشل النسخ. الرجاء المحاولة مرة أخرى.', 'error');
    });
}

// إضافة حدث النسخ لعناصر التواصل
document.querySelectorAll('.contact-item').forEach(item => {
    item.addEventListener('click', function() {
        const textElement = this.querySelector('p');
        if (textElement) {
            const text = textElement.textContent;
            copyToClipboard(text);
        }
    });
});

// دالة للتمرير إلى الأعلى
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// إضافة زر العودة للأعلى
function addScrollToTopButton() {
    if (document.getElementById('scroll-to-top')) return;
    
    const button = document.createElement('button');
    button.id = 'scroll-to-top';
    button.innerHTML = '<i class="fas fa-arrow-up"></i>';
    button.setAttribute('aria-label', 'العودة للأعلى');
    button.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        border: none;
        cursor: pointer;
        display: none;
        align-items: center;
        justify-content: center;
        font-size: 1.2rem;
        box-shadow: 0 10px 30px rgba(0,0,0,0.1);
        z-index: 999;
        transition: all 0.3s ease;
    `;
    
    button.onclick = scrollToTop;
    document.body.appendChild(button);
}

// دالة للبحث في المحتوى
function searchContent(query) {
    const results = [];
    const cards = document.querySelectorAll('.project-card, .cyber-card, .forensics-case');
    
    if (!query || query.length < 2) {
        cards.forEach(card => {
            card.style.display = 'block';
        });
        return results;
    }
    
    const searchTerm = query.toLowerCase();
    
    cards.forEach(card => {
        const text = card.textContent.toLowerCase();
        if (text.includes(searchTerm)) {
            results.push(card);
            card.style.display = 'block';
            card.style.animation = 'pulse 0.5s';
        } else {
            card.style.display = 'none';
        }
    });
    
    return results;
}

// دالة التصفية
function filterItems(category) {
    const allCards = document.querySelectorAll('.project-card, .cyber-card, .forensics-case');
    
    allCards.forEach(card => {
        if (category === 'all') {
            card.style.display = 'block';
        } else if (
            (category === 'cyber' && card.classList.contains('cyber-card')) ||
            (category === 'pentest' && card.classList.contains('pentest-card')) ||
            (category === 'forensics' && card.classList.contains('forensics-case')) ||
            (category === 'mobile' && card.classList.contains('mobile-card')) ||
            (category === 'web' && card.classList.contains('web-card')) ||
            (category === 'desktop' && card.classList.contains('desktop-card'))
        ) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// إضافة شريط البحث المتقدم
function addAdvancedSearch() {
    if (document.querySelector('.advanced-search')) return;
    
    const homeSection = document.querySelector('#home');
    if (!homeSection) return;
    
    const searchContainer = document.createElement('div');
    searchContainer.className = 'advanced-search';
    searchContainer.style.cssText = `
        position: sticky;
        top: 80px;
        z-index: 100;
        background: var(--bg-primary);
        padding: 1rem;
        box-shadow: var(--shadow);
        margin-bottom: 2rem;
        border-bottom: 1px solid var(--border-color);
    `;
    
    searchContainer.innerHTML = `
        <div class="container">
            <div class="row">
                <div class="col-md-8 mx-auto">
                    <div class="input-group">
                        <input type="text" class="form-control" placeholder="🔍 ابحث عن مشاريع، ثغرات، قضايا..." id="advancedSearch">
                        <button class="btn btn-primary" type="button" id="searchBtn">
                            <i class="fas fa-search"></i>
                        </button>
                    </div>
                    <div class="search-filters mt-2 text-center">
                        <span class="filter-chip active" data-filter="all">الكل</span>
                        <span class="filter-chip" data-filter="cyber">🔐 أمن سيبراني</span>
                        <span class="filter-chip" data-filter="pentest">🕵️ اختراق</span>
                        <span class="filter-chip" data-filter="forensics">🔍 تحليل جنائي</span>
                        <span class="filter-chip" data-filter="mobile">📱 جوال</span>
                        <span class="filter-chip" data-filter="web">💻 ويب</span>
                        <span class="filter-chip" data-filter="desktop">🖥️ سطح مكتب</span>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    homeSection.parentNode.insertBefore(searchContainer, homeSection);
    
    // إضافة فعاليات البحث
    const searchInput = document.getElementById('advancedSearch');
    const searchBtn = document.getElementById('searchBtn');
    
    if (searchInput && searchBtn) {
        function performSearch() {
            const query = searchInput.value;
            searchContent(query);
        }
        
        searchInput.addEventListener('keyup', (e) => {
            if (e.key === 'Enter') performSearch();
        });
        
        searchBtn.addEventListener('click', performSearch);
    }
    
    // إضافة فعاليات التصفية
    document.querySelectorAll('.filter-chip').forEach(chip => {
        chip.addEventListener('click', function() {
            document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
            this.classList.add('active');
            
            const filter = this.dataset.filter;
            filterItems(filter);
        });
    });
}

// إضافة تأثير الطرفية للأقسام الأمنية
function addTerminalEffect() {
    const cyberCards = document.querySelectorAll('.cyber-card');
    
    cyberCards.forEach(card => {
        if (card.querySelector('.terminal-effect')) return;
        
        const terminal = document.createElement('div');
        terminal.className = 'terminal-effect';
        terminal.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: linear-gradient(45deg, transparent 50%, rgba(108,92,231,0.1) 50%);
            background-size: 4px 4px;
            pointer-events: none;
            opacity: 0;
            transition: opacity 0.3s ease;
            z-index: 2;
        `;
        
        card.style.position = 'relative';
        card.appendChild(terminal);
        
        card.addEventListener('mouseenter', () => {
            terminal.style.opacity = '1';
        });
        
        card.addEventListener('mouseleave', () => {
            terminal.style.opacity = '0';
        });
    });
}

// عرض إحصائيات الموقع في الكونسول
function showAdvancedStats() {
    const stats = {
        projects: document.querySelectorAll('.project-card').length,
        cyberCards: document.querySelectorAll('.cyber-card').length,
        forensicsCases: document.querySelectorAll('.forensics-case').length,
        skills: document.querySelectorAll('.skill-item').length,
        contactMethods: document.querySelectorAll('.contact-item').length
    };
    
    console.group('📊 إحصائيات الموقع');
    console.log(`📱 إجمالي المشاريع: ${stats.projects}`);
    console.log(`🔐 بطاقات الأمن السيبراني: ${stats.cyberCards}`);
    console.log(`🔍 قضايا التحليل الجنائي: ${stats.forensicsCases}`);
    console.log(`📚 المهارات المعروضة: ${stats.skills}`);
    console.log(`📞 طرق التواصل: ${stats.contactMethods}`);
    console.groupEnd();
    
    return stats;
}

// تحديث عدد الثغرات
function updateBugCount() {
    const bugCountElement = document.querySelector('.stat-number');
    if (bugCountElement && bugCountElement.textContent.includes('50+')) {
        console.log('✅ تم تحديث إحصائيات الثغرات');
    }
}

// تحميل شاشة البداية
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
    
    const loader = document.querySelector('.loader');
    if (loader) {
        loader.classList.add('hidden');
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500);
    }
    
    // إضافة العناصر الديناميكية
    addScrollToTopButton();
    addAdvancedSearch();
    addTerminalEffect();
    
    // عرض الإحصائيات
    showAdvancedStats();
    updateBugCount();
});

// حفظ تقدم المستخدم
function saveUserProgress() {
    const progress = {
        lastVisit: new Date().toISOString(),
        visitedProjects: [],
        theme: localStorage.getItem('theme'),
        scrollPosition: window.scrollY
    };
    
    document.querySelectorAll('.project-card').forEach(project => {
        const rect = project.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            const title = project.querySelector('h3');
            if (title) {
                progress.visitedProjects.push(title.textContent);
            }
        }
    });
    
    localStorage.setItem('userProgress', JSON.stringify(progress));
}

window.addEventListener('beforeunload', function() {
    saveUserProgress();
});

// استعادة آخر موضع تمرير
const savedProgress = localStorage.getItem('userProgress');
if (savedProgress) {
    try {
        const progress = JSON.parse(savedProgress);
        if (progress.scrollPosition && progress.scrollPosition < document.body.scrollHeight) {
            setTimeout(() => {
                window.scrollTo(0, progress.scrollPosition);
            }, 100);
        }
    } catch (e) {
        console.error('خطأ في استعادة التقدم:', e);
    }
}

// التعامل مع تغيير حجم النافذة
let resizeTimeout;
window.addEventListener('resize', function() {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(function() {
        if (typeof AOS !== 'undefined') {
            AOS.refresh();
        }
    }, 250);
});

// التعامل مع أخطاء تحميل الصور
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', function() {
        this.src = 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'100\' height=\'100\' viewBox=\'0 0 100 100\'%3E%3Crect width=\'100\' height=\'100\' fill=\'%236c5ce7\'/%3E%3Ctext x=\'50\' y=\'50\' font-size=\'50\' text-anchor=\'middle\' dy=\'.3em\' fill=\'%23ffffff\'%3E📷%3C/text%3E%3C/svg%3E';
        this.alt = 'الصورة غير متوفرة';
    });
});

// دالة لمشاركة المشروع
function shareProject(title, url) {
    if (navigator.share) {
        navigator.share({
            title: title,
            url: url
        }).then(() => {
            showNotification('تم المشاركة بنجاح!', 'success');
        }).catch(() => {
            showNotification('تم إلغاء المشاركة', 'info');
        });
    } else {
        copyToClipboard(url);
        showNotification('تم نسخ الرابط للمشاركة', 'success');
    }
}

// إضافة أزرار المشاركة للمشاريع
document.querySelectorAll('.project-card').forEach(project => {
    if (project.querySelector('.share-btn')) return;
    
    const shareBtn = document.createElement('button');
    shareBtn.className = 'share-btn';
    shareBtn.innerHTML = '<i class="fas fa-share-alt"></i>';
    shareBtn.setAttribute('aria-label', 'مشاركة المشروع');
    shareBtn.style.cssText = `
        position: absolute;
        top: 10px;
        left: 10px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        border: none;
        width: 35px;
        height: 35px;
        border-radius: 50%;
        cursor: pointer;
        z-index: 10;
        transition: all 0.3s ease;
        display: flex;
        align-items: center;
        justify-content: center;
    `;
    
    shareBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        const titleElement = project.querySelector('h3');
        if (titleElement) {
            shareProject(titleElement.textContent, window.location.href);
        }
    });
    
    shareBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1)';
    });
    
    shareBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
    
    if (getComputedStyle(project).position === 'static') {
        project.style.position = 'relative';
    }
    project.appendChild(shareBtn);
});

// تصدير الدوال للاستخدام العام
window.showNotification = showNotification;
window.copyToClipboard = copyToClipboard;
window.searchContent = searchContent;

// رسالة ترحيب في الكونسول
console.log('%c🔐 ABUHAFS-DEV - خبير أمن سيبراني', 'color: #6c5ce7; font-size: 20px; font-weight: bold;');
console.log('%c🕵️ اختبار اختراق | 🐛 Bug Hunting | 🔍 تحليل جنائي', 'color: #00cec9; font-size: 16px;');
console.log('%c📱 مطور تطبيقات | 💻 ويب | 🖥️ سطح مكتب', 'color: #fd79a8; font-size: 14px;');
console.log('%c✅ الموقع جاهز للعمل!', 'color: #00b894; font-size: 16px;');