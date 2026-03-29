// ===== Global State =====
let currentTheme = 'ayanokoji';

// ===== Custom Cursor =====
const cursor = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');

document.addEventListener('mousemove', (e) => {
    if (cursor && cursorFollower) {
        cursor.style.transform = `translate(${e.clientX - 6}px, ${e.clientY - 6}px)`;
        cursorFollower.style.transform = `translate(${e.clientX - 20}px, ${e.clientY - 20}px)`;
    }
});

// Cursor hover effects
document.querySelectorAll('a, button, .project-card, .skill-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
        if (cursor) cursor.style.transform += ' scale(1.5)';
        if (cursorFollower) cursorFollower.style.transform += ' scale(1.3)';
    });
    el.addEventListener('mouseleave', () => {
        if (cursor) cursor.style.transform = cursor.style.transform.replace(' scale(1.5)', '');
        if (cursorFollower) cursorFollower.style.transform = cursorFollower.style.transform.replace(' scale(1.3)', '');
    });
});

// ===== Loader =====
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.classList.add('hidden');
    }, 2500);
});

// ===== Split Landing Page =====
const landingSplit = document.getElementById('landingSplit');
const portfolioMain = document.getElementById('portfolioMain');
const ayanokojiBtn = document.querySelector('.ayanokoji-btn');
const lelouchBtn = document.querySelector('.lelouch-btn');

function enterPortfolio(theme) {
    currentTheme = theme;
    
    // Apply theme
    if (theme === 'lelouch') {
        document.body.classList.add('lelouch-theme');
    } else {
        document.body.classList.remove('lelouch-theme');
    }
    
    // Transition effect
    if (theme === 'ayanokoji') {
        // Cold fade transition
        landingSplit.style.transition = 'opacity 1s ease, filter 0.5s';
        landingSplit.style.filter = 'blur(10px)';
        landingSplit.style.opacity = '0';
    } else {
        // Dramatic zoom transition
        landingSplit.style.transition = 'transform 0.8s ease, opacity 0.8s';
        landingSplit.style.transform = 'scale(1.5)';
        landingSplit.style.opacity = '0';
    }
    
    setTimeout(() => {
        landingSplit.classList.add('hidden');
        portfolioMain.classList.add('active');
        initParticles();
        initAnimations();
        startTyping();
    }, 800);
}

if (ayanokojiBtn) {
    ayanokojiBtn.addEventListener('click', () => enterPortfolio('ayanokoji'));
}

if (lelouchBtn) {
    lelouchBtn.addEventListener('click', () => enterPortfolio('lelouch'));
}

// ===== Theme Switch =====
const themeSwitch = document.getElementById('themeSwitch');

if (themeSwitch) {
    themeSwitch.addEventListener('click', () => {
        currentTheme = currentTheme === 'ayanokoji' ? 'lelouch' : 'ayanokoji';
        document.body.classList.toggle('lelouch-theme');
        
        // Update particles
        if (typeof pJSDom !== 'undefined' && pJSDom.length > 0) {
            updateParticleColors();
        }
    });
}

// ===== Navigation =====
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

window.addEventListener('scroll', () => {
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    updateActiveNav();
    checkScrollTop();
});

if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (hamburger) hamburger.classList.remove('active');
        if (navMenu) navMenu.classList.remove('active');
    });
});

function updateActiveNav() {
    const sections = document.querySelectorAll('section');
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// ===== Particles.js =====
function initParticles() {
    if (typeof particlesJS === 'undefined') return;
    
    const color = currentTheme === 'lelouch' ? '#c0392b' : '#4a90a4';
    
    particlesJS('particles-js', {
        particles: {
            number: { value: 60, density: { enable: true, value_area: 800 } },
            color: { value: color },
            shape: { type: 'circle' },
            opacity: { value: 0.5, random: true, anim: { enable: true, speed: 1, opacity_min: 0.1 } },
            size: { value: 3, random: true, anim: { enable: true, speed: 2, size_min: 0.1 } },
            line_linked: { enable: true, distance: 150, color: color, opacity: 0.3, width: 1 },
            move: { enable: true, speed: 1.5, direction: 'none', random: true, straight: false, out_mode: 'out' }
        },
        interactivity: {
            detect_on: 'canvas',
            events: {
                onhover: { enable: true, mode: 'grab' },
                onclick: { enable: true, mode: 'push' },
                resize: true
            },
            modes: {
                grab: { distance: 140, line_linked: { opacity: 0.8 } },
                push: { particles_nb: 4 }
            }
        },
        retina_detect: true
    });
}

function updateParticleColors() {
    const color = currentTheme === 'lelouch' ? '#c0392b' : '#4a90a4';
    if (typeof pJSDom !== 'undefined' && pJSDom[0]) {
        pJSDom[0].pJS.particles.color.value = color;
        pJSDom[0].pJS.particles.line_linked.color = color;
        pJSDom[0].pJS.fn.particlesRefresh();
    }
}

// ===== Typing Animation =====
const typingText = document.querySelector('.typing-text');
const ayanokojiTexts = ['AI/ML Engineer', 'Silent Strategist', 'Problem Solver', 'NLP Specialist'];
const lelouchTexts = ['AI/ML Commander', 'Revolutionary Coder', 'Tech Conqueror', 'NLP Mastermind'];

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

function startTyping() {
    type();
}

function type() {
    if (!typingText) return;
    
    const texts = currentTheme === 'lelouch' ? lelouchTexts : ayanokojiTexts;
    const currentText = texts[textIndex];
    
    if (isDeleting) {
        typingText.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingText.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
    }
    
    if (!isDeleting && charIndex === currentText.length) {
        isDeleting = true;
        setTimeout(type, 2000);
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % texts.length;
        setTimeout(type, 500);
    } else {
        setTimeout(type, isDeleting ? 50 : 100);
    }
}

// ===== Animations =====
function initAnimations() {
    animateStats();
    observeSections();
}

function animateStats() {
    const statValues = document.querySelectorAll('.stat-value');
    statValues.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-count'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const updateStat = () => {
            current += increment;
            if (current < target) {
                stat.textContent = Math.ceil(current);
                requestAnimationFrame(updateStat);
            } else {
                stat.textContent = target + (stat.closest('.stat-card').querySelector('.stat-label').textContent.includes('%') ? '%' : '+');
            }
        };
        
        updateStat();
    });
}

function observeSections() {
    const observerOptions = { threshold: 0.2 };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (entry.target.classList.contains('skills')) {
                    animateSkillBars();
                }
                if (entry.target.classList.contains('comparison')) {
                    animateCompareBars();
                }
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
}

function animateSkillBars() {
    document.querySelectorAll('.skill-progress').forEach(bar => {
        const progress = bar.getAttribute('data-progress');
        bar.style.width = progress + '%';
    });
}

function animateCompareBars() {
    document.querySelectorAll('.bar-fill').forEach(bar => {
        const value = bar.getAttribute('data-value');
        bar.style.setProperty('--fill-width', value + '%');
        bar.style.cssText += `
            &::after { width: ${value}% !important; }
        `;
        // Fallback for browsers that don't support ::after in JS
        setTimeout(() => {
            const afterWidth = bar.getAttribute('data-value') + '%';
            bar.innerHTML = `<span style="position:absolute;left:0;top:0;height:100%;width:${afterWidth};border-radius:10px;background:inherit;"></span>`;
        }, 100);
    });
}

// ===== Scroll to Top =====
const scrollTopBtn = document.getElementById('scrollTop');

function checkScrollTop() {
    if (scrollTopBtn) {
        if (window.scrollY > 500) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    }
}

if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ===== Smooth Scroll =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ===== Contact Form =====
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        console.log('Form submitted:', data);
        
        // Success message
        const msg = document.createElement('div');
        msg.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: ${currentTheme === 'lelouch' ? 'linear-gradient(135deg, #8e44ad, #c0392b)' : 'linear-gradient(135deg, #2c3e50, #4a90a4)'};
            color: white;
            padding: 40px 60px;
            border-radius: 20px;
            text-align: center;
            z-index: 10000;
            font-size: 18px;
            box-shadow: 0 20px 60px rgba(0,0,0,0.5);
        `;
        msg.innerHTML = `
            <div style="font-size: 60px; margin-bottom: 15px;">✓</div>
            <strong>${currentTheme === 'lelouch' ? 'Command Received!' : 'Message Transmitted!'}</strong><br>
            <span style="font-size: 14px; opacity: 0.8;">I'll respond strategically.</span>
        `;
        
        document.body.appendChild(msg);
        
        setTimeout(() => {
            msg.style.opacity = '0';
            msg.style.transition = 'opacity 0.5s';
            setTimeout(() => msg.remove(), 500);
        }, 3000);
        
        contactForm.reset();
    });
}

// ===== Winner Toggle (Comparison) =====
document.querySelectorAll('.winner-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
        const text = btn.querySelector('.winner-text');
        if (text.textContent.includes('Ayanokoji')) {
            text.textContent = 'Winner: Lelouch';
        } else {
            text.textContent = 'Winner: Ayanokoji';
        }
    });
});

// ===== Quiz System =====
const quizQuestions = [
    {
        question: "When facing a challenge, what's your approach?",
        options: [
            { text: "Analyze silently and act when others least expect it", type: 'ayanokoji' },
            { text: "Take command and lead others to victory", type: 'lelouch' }
        ]
    },
    {
        question: "How do you prefer to achieve your goals?",
        options: [
            { text: "Work behind the scenes, letting others take credit", type: 'ayanokoji' },
            { text: "Be the face of the movement, inspiring others", type: 'lelouch' }
        ]
    },
    {
        question: "What's your view on power?",
        options: [
            { text: "True power is hidden and preserved", type: 'ayanokoji' },
            { text: "Power must be wielded to change the world", type: 'lelouch' }
        ]
    },
    {
        question: "In a team setting, you prefer to:",
        options: [
            { text: "Manipulate situations subtly for optimal outcomes", type: 'ayanokoji' },
            { text: "Command and strategize as the leader", type: 'lelouch' }
        ]
    },
    {
        question: "What drives you most?",
        options: [
            { text: "Personal growth and self-mastery", type: 'ayanokoji' },
            { text: "A grand vision for a better world", type: 'lelouch' }
        ]
    }
];

let currentQuestion = 0;
let quizScores = { ayanokoji: 0, lelouch: 0 };

const quizIntro = document.getElementById('quizIntro');
const quizQuestionsEl = document.getElementById('quizQuestions');
const quizResult = document.getElementById('quizResult');
const startQuizBtn = document.getElementById('startQuiz');
const retakeQuizBtn = document.getElementById('retakeQuiz');
const questionText = document.getElementById('questionText');
const answerOptions = document.getElementById('answerOptions');
const quizProgress = document.getElementById('quizProgress');
const progressText = document.getElementById('progressText');

if (startQuizBtn) {
    startQuizBtn.addEventListener('click', startQuiz);
}

if (retakeQuizBtn) {
    retakeQuizBtn.addEventListener('click', resetQuiz);
}

function startQuiz() {
    currentQuestion = 0;
    quizScores = { ayanokoji: 0, lelouch: 0 };
    quizIntro.style.display = 'none';
    quizQuestionsEl.style.display = 'block';
    showQuestion();
}

function showQuestion() {
    const q = quizQuestions[currentQuestion];
    questionText.textContent = q.question;
    answerOptions.innerHTML = '';
    
    q.options.forEach((option, index) => {
        const optionEl = document.createElement('div');
        optionEl.className = 'answer-option';
        optionEl.textContent = option.text;
        optionEl.addEventListener('click', () => selectAnswer(option.type));
        answerOptions.appendChild(optionEl);
    });
    
    const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;
    quizProgress.style.width = progress + '%';
    progressText.textContent = `Question ${currentQuestion + 1}/${quizQuestions.length}`;
}

function selectAnswer(type) {
    quizScores[type]++;
    currentQuestion++;
    
    if (currentQuestion < quizQuestions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    quizQuestionsEl.style.display = 'none';
    quizResult.style.display = 'block';
    
    const resultVisual = document.getElementById('resultVisual');
    const resultTitle = document.getElementById('resultTitle');
    const resultDescription = document.getElementById('resultDescription');
    const resultTraits = document.getElementById('resultTraits');
    
    const isAyanokoji = quizScores.ayanokoji >= quizScores.lelouch;
    
    if (isAyanokoji) {
        resultVisual.textContent = '🧠';
        resultTitle.textContent = 'You are Ayanokoji Type!';
        resultDescription.textContent = 'You prefer to work in the shadows, letting your actions speak louder than words. You value self-control, strategic thinking, and achieving goals without seeking recognition. Your strength lies in your ability to see through others while remaining an enigma yourself.';
        resultTraits.innerHTML = `
            <span class="result-trait">🎯 Strategic Mind</span>
            <span class="result-trait">🕶️ Hidden Power</span>
            <span class="result-trait">🧩 Master Manipulator</span>
            <span class="result-trait">🌑 Shadow Operator</span>
        `;
    } else {
        resultVisual.textContent = '👑';
        resultTitle.textContent = 'You are Lelouch Type!';
        resultDescription.textContent = 'You are a natural leader with a grand vision. You inspire others and are willing to make sacrifices for the greater good. Your charisma and strategic brilliance make you a force to be reckoned with. You believe in taking action to reshape the world.';
        resultTraits.innerHTML = `
            <span class="result-trait">👑 Natural Leader</span>
            <span class="result-trait">♟️ Grand Strategist</span>
            <span class="result-trait">🔥 Revolutionary Spirit</span>
            <span class="result-trait">⚔️ Decisive Action</span>
        `;
    }
}

function resetQuiz() {
    quizResult.style.display = 'none';
    quizIntro.style.display = 'block';
    currentQuestion = 0;
    quizScores = { ayanokoji: 0, lelouch: 0 };
}

// ===== Anime.js Enhanced Animations =====
if (typeof anime !== 'undefined') {
    // Floating elements
    anime({
        targets: '.float-item',
        translateY: [-15, 15],
        duration: 3000,
        loop: true,
        direction: 'alternate',
        easing: 'easeInOutSine',
        delay: anime.stagger(1000)
    });
    
    // Geass symbol rotation
    anime({
        targets: '.geass-symbol svg',
        rotate: [0, 360],
        duration: 30000,
        loop: true,
        easing: 'linear'
    });
}

// ===== Project Card Tilt Effect =====
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 15;
        const rotateY = (centerX - x) / 15;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
});

// ===== Console Art =====
console.log('%c⚔️ WELCOME TO THE STRATEGIC PORTFOLIO ⚔️', 'font-size: 20px; font-weight: bold; color: #4a90a4;');
console.log('%c"The only ones who should code are those who are prepared to be debugged." — Lelouch (probably)', 'font-size: 14px; color: #c0392b; font-style: italic;');
console.log('%c"All tools are merely weapons for victory." — Ayanokoji (definitely)', 'font-size: 14px; color: #5dade2; font-style: italic;');
console.log('%cBuilt by Marupaka Karthikesh 🧠👑', 'font-size: 12px; color: #95a5a6;');
