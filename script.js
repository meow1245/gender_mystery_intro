// intro-script.js

document.addEventListener("DOMContentLoaded", () => {
    // 建立觀察者 (Intersection Observer)
    const observerOptions = {
        root: null, // 視窗
        rootMargin: '0px',
        threshold: 0.1 // 當元素出現 10% 時觸發
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // 加入 visible class 來觸發 CSS transition
                entry.target.classList.add('visible');
                // 動畫只播放一次，所以停止觀察
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // 選取所有需要動畫的元素
    const animatedElements = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right, .fade-in-up');
    
    animatedElements.forEach(el => {
        observer.observe(el);
    });
});