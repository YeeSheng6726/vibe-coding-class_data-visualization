// Animations Module
// Centralized Anime.js animations

class Animations {
    // Page load sequence
    static pageLoad() {
        // Hide loading screen
        anime({
            targets: '#loading-screen',
            opacity: [1, 0],
            duration: 500,
            easing: 'easeOutQuad',
            complete: () => {
                document.getElementById('loading-screen').style.display = 'none';
            }
        });

        // Show dashboard
        anime({
            targets: '#dashboard',
            opacity: [0, 1],
            duration: 800,
            delay: 300,
            easing: 'easeOutQuad'
        });

        // Stagger chart containers
        anime({
            targets: '.chart-container',
            opacity: [0, 1],
            translateY: [40, 0],
            delay: anime.stagger(100, { start: 800 }),
            duration: 800,
            easing: 'easeOutCubic'
        });

        // KPI cards entrance
        anime({
            targets: '.kpi-card',
            opacity: [0, 1],
            scale: [0.9, 1],
            delay: anime.stagger(150, { start: 500 }),
            duration: 600,
            easing: 'easeOutBack'
        });
    }

    // KPI counter animation
    static animateCounter(element, targetValue, isPercentage = false, isCurrency = false) {
        const obj = { value: 0 };

        anime({
            targets: obj,
            value: targetValue,
            round: 1,
            duration: 2000,
            easing: 'easeOutExpo',
            update: () => {
                let displayValue = Math.round(obj.value);
                if (isCurrency) {
                    displayValue = '$' + displayValue.toLocaleString();
                } else if (isPercentage) {
                    displayValue = '+' + displayValue + '%';
                }
                element.textContent = displayValue;
            }
        });
    }

    // Chart elements entrance
    static chartElementsEnter(selector, delay = 0) {
        anime({
            targets: selector,
            opacity: [0, 1],
            scale: [0, 1],
            delay: anime.stagger(50, { start: delay }),
            duration: 600,
            easing: 'easeOutBack'
        });
    }

    // Bars rising animation
    static barsRise(selector, delay = 0) {
        anime({
            targets: selector,
            height: (el) => el.getAttribute('data-height'),
            delay: anime.stagger(50, { start: delay }),
            duration: 1000,
            easing: 'easeOutElastic(1, .6)'
        });
    }

    // Scatter points ripple
    static scatterRipple(selector, delay = 0) {
        anime({
            targets: selector,
            scale: [0, 1],
            opacity: [0, 1],
            delay: anime.stagger(5, { start: delay }),
            duration: 600,
            easing: 'easeOutBack'
        });
    }

    // Donut segments draw
    static donutDraw(selector, delay = 0) {
        const paths = document.querySelectorAll(selector);
        paths.forEach(path => {
            const length = path.getTotalLength();
            path.style.strokeDasharray = length;
            path.style.strokeDashoffset = length;
        });

        anime({
            targets: selector,
            strokeDashoffset: [anime.setDashoffset, 0],
            duration: 1500,
            delay: anime.stagger(200, { start: delay }),
            easing: 'easeInOutSine'
        });
    }

    // Fade transition for updates
    static fadeUpdate(selector, callback) {
        anime({
            targets: selector,
            opacity: [1, 0],
            duration: 300,
            easing: 'easeOutQuad',
            complete: () => {
                callback();
                anime({
                    targets: selector,
                    opacity: [0, 1],
                    duration: 500,
                    easing: 'easeInQuad'
                });
            }
        });
    }

    // Hover scale effect
    static hoverScale(element, scale = 1.05) {
        anime({
            targets: element,
            scale: scale,
            duration: 300,
            easing: 'easeOutQuad'
        });
    }

    // Reset hover
    static resetHover(element) {
        anime({
            targets: element,
            scale: 1,
            duration: 300,
            easing: 'easeOutQuad'
        });
    }

    // Tooltip show
    static showTooltip(element) {
        anime({
            targets: element,
            opacity: [0, 1],
            translateY: [-10, 0],
            duration: 200,
            easing: 'easeOutQuad'
        });
    }

    // Tooltip hide
    static hideTooltip(element) {
        anime({
            targets: element,
            opacity: [1, 0],
            duration: 150,
            easing: 'easeOutQuad'
        });
    }
}

window.Animations = Animations;
