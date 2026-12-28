/* =========================
   청첩장 오프닝 애니메이션 JavaScript
   static/js/animations.js
========================= */

// 스크롤 애니메이션 관리자
class WeddingAnimationManager {
    constructor() {
        this.scrollElements = [];
        this.petalRain = null;
        this.introShown = false;
        this.init();
    }

    init() {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.setup());
        } else {
            this.setup();
        }
    }

    setup() { this.startMainAnimations(); }
    startMainAnimations() {
        console.log('메인 애니메이션 초기화 시작');
        this.initScrollAnimations();
        this.initCoverPetals();
        console.log('메인 애니메이션 초기화 완료');
    }

    // 참석 의사 전달 모달 표시
    showAttendanceModal() {
        // 오늘 하루 보지 않기가 설정되어 있는지 확인
        const hideUntil = localStorage.getItem('hideAttendanceNoticeUntil');
        const now = new Date().getTime();

        if (hideUntil && now < parseInt(hideUntil)) {
            console.log('참석 의사 전달 모달: 오늘 하루 보지 않기 설정됨');
            return;
        }

        // 모달 요소 가져오기
        const modal = document.getElementById('attendance-notice-modal');
        if (!modal) {
            console.warn('참석 의사 전달 모달을 찾을 수 없습니다.');
            return;
        }

        // 이미 모달이 표시되어 있으면 중복 실행 방지
        if (modal.style.display === 'flex') {
            console.log('참석 의사 전달 모달: 이미 표시됨 (중복 호출 방지)');
            return;
        }

        // 모달 표시
        modal.style.display = 'flex';
        console.log('참석 의사 전달 모달 표시됨');

        // Lucide 아이콘 재초기화
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    }

    // 스크롤 기반 애니메이션 초기화
    initScrollAnimations() {
        const animationSelectors = [
            // 편지 섹션
            '.letter .header',
            '.letter .letter',
            '.letter .family-description',

            // 기타 섹션들
            '.calendar .d-day-display',
            '.calendar .calendar-buttons',
            '.rsvp-section .header',
            '.rsvp-section .couple-names',
            '.rsvp-section .wedding-info',
            '.rsvp-section .rsvp-button',
            '.gallery .header',
            '.gallery .photo-grid',
            '.guestbook-section .header',
            '.guestbook-section .guestbook-preview',
            '.guestbook-section .messages-section',
            '.qna-section .header',
            '.qna-section .accordion-container',
            '.location .title',
            '.location .venue',
            '.location .address-text',
            '.location .map-image-container',
            '.location .map-buttons-container',
            '.contact-section .title',
            '.contact-section .main-contacts',
            '.contact-section .parents-section',
            '.account-trapezoid h2',
            '.account-trapezoid .account-group',
            '.share-section .share-section-header',
            '.share-section .image-overlay-share',
            '.video-section .header',
            '.video-section .video-container'
        ];

        const animationElements = [];
        animationSelectors.forEach(selector => {
            const elements = document.querySelectorAll(selector);
            elements.forEach(el => animationElements.push(el));
        });

        console.log(`스크롤 애니메이션 요소 ${animationElements.length}개 발견`);

        // 각 요소에 애니메이션 클래스 추가
        animationElements.forEach((el, index) => {
            if (!el) return;

            const animationType = this.getAnimationType(el, index);
            const delay = this.getAnimationDelay(index);

            el.classList.add(animationType);
            if (delay) el.classList.add(delay);
        });

        // Intersection Observer 설정
        this.observer = new IntersectionObserver(
            (entries) => this.handleScrollAnimation(entries),
            {
                threshold: 0.15,
                rootMargin: '0px 0px -80px 0px'
            }
        );

        // 모든 애니메이션 요소 관찰 시작
        const allAnimationElements = document.querySelectorAll('.fade-in-up, .fade-in-left, .fade-in-right, .fade-in-scale, .letter-reveal');
        allAnimationElements.forEach(el => this.observer.observe(el));

        console.log(`Intersection Observer 등록 완료: ${allAnimationElements.length}개 요소`);
    }

    // 애니메이션 타입 결정
    getAnimationType(element, index) {
        if (!element || !element.className) return 'fade-in-up';

        const className = element.className;
        const tagName = element.tagName.toLowerCase();

        // 편지 섹션 특별 처리
        if (element.closest('.letter')) {
            return 'letter-reveal';
        }

        // 특정 섹션별로 다른 애니메이션 적용
        if (className.includes('header')) return 'fade-in-up';
        if (className.includes('title') || tagName === 'h2') return 'fade-in-scale';
        if (className.includes('main-contacts')) return 'fade-in-up';
        if (className.includes('couple-names')) return 'fade-in-scale';
        if (className.includes('photo-grid')) return 'fade-in-up';
        if (className.includes('map-image-container')) return 'fade-in-scale';
        if (className.includes('wedding-info')) return 'fade-in-up';
        if (className.includes('rsvp-button')) return 'fade-in-scale';
        if (className.includes('venue')) return 'fade-in-up';
        if (className.includes('address-text')) return 'fade-in-up';
        if (className.includes('video-container')) return 'fade-in-scale';

        // 좌우 번갈아가며 나타나기
        const animations = ['fade-in-up', 'fade-in-left', 'fade-in-right'];
        return animations[index % 3];
    }

    // 애니메이션 딜레이 결정
    getAnimationDelay(index) {
        // 편지 섹션은 순차적으로
        const element = document.querySelectorAll('.fade-in-up, .fade-in-left, .fade-in-right, .fade-in-scale, .letter-reveal')[index];
        if (element && element.closest('.letter')) {
            const letterElements = Array.from(element.closest('.letter').querySelectorAll('.letter-reveal'));
            const letterIndex = letterElements.indexOf(element);
            const delays = ['', 'delay-2', 'delay-4'];
            return delays[letterIndex] || '';
        }

        // 다른 섹션들은 기본 패턴
        if (index < 3) return '';
        const delays = ['delay-1', 'delay-2', 'delay-3'];
        return delays[(index - 3) % 3];
    }

    // 스크롤 애니메이션 처리
    handleScrollAnimation(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                // 한 번 애니메이션된 요소는 더 이상 관찰하지 않음
                this.observer.unobserve(entry.target);
            }
        });
    }

    // 커버 꽃잎 효과 초기화
    initCoverPetals() {
        const coverSection = document.querySelector('.cover');
        if (!coverSection) {
            console.log('커버 섹션을 찾을 수 없습니다.');
            return;
        }

        // 꽃잎 비 컨테이너 생성
        const petalRainContainer = document.createElement('div');
        petalRainContainer.className = 'petal-rain';
        coverSection.appendChild(petalRainContainer);

        this.petalRain = new NaturalPetalRain(petalRainContainer);

        console.log('꽃잎 애니메이션 초기화 완료');

        // 페이지 로드 후 2초 뒤에 꽃잎 시작
        setTimeout(() => {
            this.petalRain.start();
            console.log('꽃잎 애니메이션 시작');
        }, 2000);
    }
}

// 자연스러운 꽃잎 비 효과 클래스 - 성능 최적화
class NaturalPetalRain {
    constructor(container) {
        this.container = container;
        this.petals = [];
        this.isActive = false;
        this.interval = null;
        this.windInterval = null;
        this.maxPetals = window.innerWidth <= 768 ? 6 : 10;
        this.petalTypes = ['cherry', 'rose', 'peony', 'carnation'];
        this.windForce = 0;
        this.rafId = null; // requestAnimationFrame ID
    }

    start() {
        if (this.isActive) return;
        this.isActive = true;

        // 바람 효과 시작
        this.startWindEffect();

        // 초기 꽃잎들을 천천히 생성
        for (let i = 0; i < 3; i++) {
            setTimeout(() => this.createPetal(), i * 1500);
        }

        // 지속적인 꽃잎 생성
        this.interval = setInterval(() => {
            if (this.petals.length < this.maxPetals) {
                this.createPetal();
            }
        }, window.innerWidth <= 768 ? 3000 : 2000);
    }

    stop() {
        if (!this.isActive) return;
        this.isActive = false;

        if (this.interval) {
            clearInterval(this.interval);
            this.interval = null;
        }

        if (this.windInterval) {
            clearInterval(this.windInterval);
            this.windInterval = null;
        }

        if (this.rafId) {
            cancelAnimationFrame(this.rafId);
            this.rafId = null;
        }

        // 기존 꽃잎들 서서히 제거
        setTimeout(() => {
            this.container.innerHTML = '';
            this.petals = [];
        }, 5000);
    }

    createPetal() {
        const petal = document.createElement('div');
        const petalType = this.petalTypes[Math.floor(Math.random() * this.petalTypes.length)];
        petal.className = `petal ${petalType}`;

        // 시작 위치
        const startX = Math.random() * 100;
        petal.style.left = startX + '%';
        petal.style.top = '-30px';

        // 자연스러운 크기와 회전
        const scale = Math.random() * 0.6 + 0.7;
        const initialRotation = Math.random() * 360;

        // 애니메이션 시간
        const duration = Math.random() * 6 + 8; // 8-14초
        const delay = Math.random() * 2;

        petal.style.transform = `scale(${scale}) rotate(${initialRotation}deg)`;
        petal.style.animationDuration = duration + 's';
        petal.style.animationDelay = delay + 's';

        // 투명도로 깊이감 표현
        petal.style.opacity = Math.random() * 0.3 + 0.5;

        // 바람 영향
        petal.dataset.windSensitivity = Math.random() * 0.5 + 0.5;
        petal.dataset.initialX = startX;

        this.container.appendChild(petal);
        this.petals.push(petal);

        // 애니메이션 완료 후 제거
        setTimeout(() => {
            if (petal.parentNode) {
                petal.parentNode.removeChild(petal);
                this.petals = this.petals.filter(p => p !== petal);
            }
        }, (duration + delay + 2) * 1000);
    }

    startWindEffect() {
        this.windInterval = setInterval(() => {
            this.windForce = (Math.random() - 0.5) * 2;

            if (Math.abs(this.windForce) > 0.3) {
                this.applyWindEffect();
            }
        }, 3000 + Math.random() * 4000);
    }

    applyWindEffect() {
        this.petals.forEach(petal => {
            const windSensitivity = parseFloat(petal.dataset.windSensitivity);
            const windEffect = this.windForce * windSensitivity * 15;

            const currentTransform = petal.style.transform;
            const windTransform = `translateX(${windEffect}px)`;

            petal.style.transform = currentTransform + ' ' + windTransform;

            setTimeout(() => {
                petal.style.transform = currentTransform;
            }, 2000 + Math.random() * 2000);
        });
    }

    handleResize() {
        const newMaxPetals = window.innerWidth <= 768 ? 6 : 10;
        if (newMaxPetals !== this.maxPetals) {
            this.maxPetals = newMaxPetals;

            while (this.petals.length > this.maxPetals) {
                const oldestPetal = this.petals.shift();
                if (oldestPetal && oldestPetal.parentNode) {
                    oldestPetal.parentNode.removeChild(oldestPetal);
                }
            }
        }
    }
}

// 전역 애니메이션 매니저 인스턴스
let weddingAnimationManager;

// 애니메이션 초기화 함수
function initializeWeddingAnimations() {
    console.log('=== 애니메이션 매니저 초기화 시작 ===');
    weddingAnimationManager = new WeddingAnimationManager();
}

// 기존 시스템과 통합
if (typeof window !== 'undefined') {
    // 기존 initializePage가 있다면 확장
    if (typeof initializePage === 'function') {
        const originalInitializePage = initializePage;
        window.initializePage = function() {
            originalInitializePage();
            initializeWeddingAnimations();
        };
    } else {
        // 없다면 새로 생성
        window.initializePage = function() {
            initializeWeddingAnimations();
        };
    }

    // DOM 로드 완료 시 실행
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function() {
            console.log('DOM 로드 완료');
            if (!weddingAnimationManager) {
                initializeWeddingAnimations();
            }
        });
    } else {
        console.log('DOM 이미 로드됨');
        if (!weddingAnimationManager) {
            initializeWeddingAnimations();
        }
    }

    // 페이지 언로드 시 정리
    window.addEventListener('beforeunload', function() {
        if (weddingAnimationManager && weddingAnimationManager.petalRain) {
            weddingAnimationManager.petalRain.stop();
        }
    });

    // 리사이즈 처리 - debounce 적용
    let resizeTimeout;
    window.addEventListener('resize', function() {
        if (resizeTimeout) clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            if (weddingAnimationManager && weddingAnimationManager.petalRain) {
                weddingAnimationManager.petalRain.handleResize();
            }
        }, 200);
    }, { passive: true });

    // 페이지 가시성 변화 처리
    document.addEventListener('visibilitychange', function() {
        if (weddingAnimationManager && weddingAnimationManager.petalRain) {
            if (document.hidden) {
                weddingAnimationManager.petalRain.stop();
            } else {
                setTimeout(() => {
                    weddingAnimationManager.petalRain.start();
                }, 1000);
            }
        }
    });

    console.log('애니메이션 이벤트 리스너 등록 완료');
}
