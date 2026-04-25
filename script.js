// Make ScrollTrigger available for use in GSAP animations
gsap.registerPlugin(ScrollTrigger);

// Select the HTML elements needed for the animation
const scrollSection = document.querySelectorAll(".scroll-section");

scrollSection.forEach((section) => {
  const wrapper = section.querySelector(".wrapper");
  const items = wrapper.querySelectorAll(".item");

  // Initialize
  let direction = null;

  if (section.classList.contains("vertical-section")) {
    direction = "vertical";
  } else if (section.classList.contains("horizontal-section")) {
    direction = "horizontal";
  }

  initScroll(section, items, direction);
});

function initScroll(section, items, direction) {
  // Initial states
  items.forEach((item, index) => {
    if (index !== 0) {
      direction == "horizontal"
        ? gsap.set(item, { xPercent: 100 })
        : gsap.set(item, { yPercent: 100 });
    }
  });

  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      pin: true,
      start: "top top",
      end: () => `+=${items.length * 100}%`,
      scrub: 1,
      invalidateOnRefresh: true,
      // markers: true,
    },
    defaults: { ease: "none" },
  });
  items.forEach((item, index) => {
    timeline.to(item, {
      scale: 0.9,
      borderRadius: "10px",
    });

    direction == "horizontal"
      ? timeline.to(
          items[index + 1],
          {
            xPercent: 0,
          },
          "<"
        )
      : timeline.to(
          items[index + 1],
          {
            yPercent: 0,
          },
          "<"
        );
  });
}

// Scroll to About Section
function scrollToAbout() {
    document.getElementById('about').scrollIntoView({
        behavior: 'smooth'
    });
}

// Scroll to Top
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Create Particles in Hero Section
function createParticles() {
    // Create particles for hero section
    const heroParticlesContainer = document.getElementById('particles');
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';

        const randomX = Math.random() * window.innerWidth;
        const randomY = Math.random() * window.innerHeight;
        const randomDelay = Math.random() * 2;
        const randomDuration = Math.random() * 3 + 2;

        particle.style.left = randomX + 'px';
        particle.style.top = randomY + 'px';
        particle.style.animationDelay = randomDelay + 's';
        particle.style.animationDuration = randomDuration + 's';

        heroParticlesContainer.appendChild(particle);
    }

    // Create particles for stations section
    const stationsParticlesContainer = document.getElementById('stations-particles');
    if (stationsParticlesContainer) {
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';

            const randomX = Math.random() * window.innerWidth;
            const randomY = Math.random() * window.innerHeight;
            const randomDelay = Math.random() * 2;
            const randomDuration = Math.random() * 3 + 2;

            particle.style.left = randomX + 'px';
            particle.style.top = randomY + 'px';
            particle.style.animationDelay = randomDelay + 's';
            particle.style.animationDuration = randomDuration + 's';

            stationsParticlesContainer.appendChild(particle);
        }
    }
}

// Create Stars in Final Section
function createStars() {
    const starsContainer = document.getElementById('stars');
    const starCount = 30;

    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.className = 'star';

        const randomX = Math.random() * window.innerWidth;
        const randomY = Math.random() * 800;
        const randomDelay = Math.random() * 3;
        const randomDuration = Math.random() * 3 + 2;

        star.style.left = randomX + 'px';
        star.style.top = randomY + 'px';
        star.style.animationDelay = randomDelay + 's';
        star.style.animationDuration = randomDuration + 's';

        starsContainer.appendChild(star);
    }
}

// ===== NEW: Home Lab Functions =====

// Exercise Timer Function
function startExerciseTimer() {
    const timerDisplay = document.getElementById('exerciseTimer');
    const exerciseButton = document.querySelector('.exercise-button');
    
    timerDisplay.style.display = 'block';
    exerciseButton.disabled = true;
    exerciseButton.style.opacity = '0.5';
    
    let timeLeft = 60;
    
    const timer = setInterval(() => {
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        document.getElementById('timerDisplay').textContent = 
            `${minutes}:${seconds.toString().padStart(2, '0')}`;
        
        timeLeft--;
        
        if (timeLeft < 0) {
            clearInterval(timer);
            exerciseButton.disabled = false;
            exerciseButton.style.opacity = '1';
            document.querySelector('[onload]')?.click?.();
        }
    }, 1000);
}

// Calculate Recovery Function
function calculateRecovery() {
    const restingPulse = parseInt(document.getElementById('restingPulse').value);
    const exercisePulse = parseInt(document.getElementById('exercisePulse').value);
    const recoveryPulse = parseInt(document.getElementById('recoveryPulse').value);
    
    if (!restingPulse || !exercisePulse || !recoveryPulse) {
        alert('يرجى إدخال جميع قيم النبضات!');
        return;
    }
    
    const resultDiv = document.getElementById('recoveryResult');
    const resultText = document.getElementById('resultText');
    
    // حساب الفرق في معدل النبض
    const maxIncrease = exercisePulse - restingPulse;
    const recoveryDecrease = exercisePulse - recoveryPulse;
    const recoveryPercent = (recoveryDecrease / maxIncrease * 100).toFixed(1);
    
    // توليد النتيجة
    let result = `
        <h4 style="color: #dc2626; margin-bottom: 12px;">📊 نتائج اختبار القلب والتعافي</h4>
        <p><strong>نبضك في الراحة:</strong> ${restingPulse} نبضة/دقيقة</p>
        <p><strong>نبضك بعد التمرين:</strong> ${exercisePulse} نبضة/دقيقة</p>
        <p><strong>زيادة النبض:</strong> +${maxIncrease} نبضة</p>
        <p><strong>نبضك بعد الراحة:</strong> ${recoveryPulse} نبضة/دقيقة</p>
        <p><strong>سرعة التعافي:</strong> ${recoveryPercent}% في دقيقة واحدة</p>
        <hr style="border: none; border-top: 1px solid #fee2e2; margin: 16px 0;">
    `;
    
    // تقييم النتيجة
    if (recoveryPercent >= 75) {
        result += `<p style="color: #16a34a; font-weight: bold;">✅ ممتاز! كفاءة تعافيك عالية جداً - "دورة كوري" لديك فعالة جداً!</p>`;
    } else if (recoveryPercent >= 60) {
        result += `<p style="color: #ea580c; font-weight: bold;">👍 جيد! تعافيك في المستوى الجيد - يمكنك تحسينه بالتدريب المنتظم</p>`;
    } else if (recoveryPercent >= 40) {
        result += `<p style="color: #f59e0b; font-weight: bold;">⚠️ متوسط - ركز على تحسين اللياقة البدنية والتدريب المنتظم</p>`;
    } else {
        result += `<p style="color: #dc2626; font-weight: bold;">💪 ابدأ برنامجاً منتظماً - تدريبك المستمر سيحسن من كفاءة جسمك!</p>`;
    }
    
    result += `
        <p style="margin-top: 12px; font-size: 0.875rem; color: #6b7280;">
            <strong>معلومة:</strong> كلما كانت سرعة عودة نبضك أسرع، كان قلبك وأوعيتك الدموية أكثر كفاءة في نقل الأكسجين! 💗
        </p>
    `;
    
    resultText.innerHTML = result;
    resultDiv.style.display = 'block';
}

// Add Fade-in Animation on Scroll
document.addEventListener('DOMContentLoaded', function() {
    const fadeElements = document.querySelectorAll('.fade-in');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    fadeElements.forEach(element => {
        observer.observe(element);
    });
    
    // Initialize particles and stars
    createParticles();
    createStars();
});

// Intersection Observer for Fade-in Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.3,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => observer.observe(el));
}

// Initialize everything on load
window.addEventListener('load', () => {
  createParticles();
  createStars();
  initScrollAnimations();

});

// Add Parallax Effect to Hero Section
function initParallax() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroContent = document.querySelector('.hero-content');

        if (heroContent && scrolled < window.innerHeight) {
            heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
            heroContent.style.opacity = 1 - (scrolled / window.innerHeight);
        }
    });
}

// Initialize Everything on Page Load
document.addEventListener('DOMContentLoaded', () => {
    createParticles();
    createStars();
    initScrollAnimations();
    initParallax();
});

console.log('%cThe Red Flight 🚀', 'color: #ef4444; font-size: 24px; font-weight: bold;');