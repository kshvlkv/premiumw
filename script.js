// Слайдер
let currentSlideIndex = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');

function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    if (index >= slides.length) currentSlideIndex = 0;
    if (index < 0) currentSlideIndex = slides.length - 1;
    
    slides[currentSlideIndex].classList.add('active');
    dots[currentSlideIndex].classList.add('active');
}

function changeSlide(direction) {
    currentSlideIndex += direction;
    showSlide(currentSlideIndex);
}

function currentSlide(index) {
    currentSlideIndex = index;
    showSlide(currentSlideIndex);
}

// Автоматическое переключение слайдов
setInterval(() => {
    currentSlideIndex++;
    showSlide(currentSlideIndex);
}, 4000);

// Мобильное меню
const mobileToggle = document.getElementById('mobileToggle');
const navMenu = document.getElementById('navMenu');

mobileToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Закрытие меню при клике на ссылку
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Табы
function openTab(event, tabId) {
    const tabContents = document.querySelectorAll('.tab-content');
    const tabButtons = document.querySelectorAll('.tab-btn');
    
    tabContents.forEach(content => content.classList.remove('active'));
    tabButtons.forEach(btn => btn.classList.remove('active'));
    
    document.getElementById(tabId).classList.add('active');
    event.currentTarget.classList.add('active');
}

// Калькулятор
function updateCalculator() {
    const width = document.getElementById('widthSlider').value;
    const height = document.getElementById('heightSlider').value;
    
    document.getElementById('widthValue').textContent = width;
    document.getElementById('heightValue').textContent = height;
    
    // Расчёт цены (8000 руб за кв.м.)
    const area = (width * height) / 1000000;
    const price = Math.round(area * 8000);
    
    document.getElementById('resultPrice').textContent = price.toLocaleString('ru-RU') + ' ₽';
}
// Калькулятор данные
let calcData = {
    windowType: 'Двустворчатое',
    width: 1200,
    height: 1400,
    glassType: 'Двухкамерный (4-10-4-10-4)',
    color: 'Белый'
};

const basePrices = {
    'Двустворчатое': 18400,
    'Трёхстворчатое': 27000,
    'Панорамное': 64000,
    'Арочное': 32000,
    'Французский балкон': 42000
};

const glassMultiplier = {
    'Однокамерный (4-10-4)': 1,
    'Двухкамерный (4-10-4-10-4)': 1.28,
    'Энергосберегающий i-стекло': 1.45,
    'Мультифункциональный': 1.65
};

const colorSurcharge = {
    'Белый': 0,
    'Антрацит (RAL 7016)': 4200,
    'Чёрный (RAL 9005)': 5100,
    'Дуб золотой': 3800,
    'Тёмный орех': 3500
};

// Переключение выпадающих списков
function toggleDropdown(type) {
    const dropdown = document.getElementById(type + 'Dropdown');
    const btn = document.getElementById(type + 'Btn');
    
    // Закрыть все другие
    document.querySelectorAll('.calc-dropdown').forEach(d => {
        if (d.id !== type + 'Dropdown') {
            d.classList.remove('active');
        }
    });
    document.querySelectorAll('.calc-select-btn').forEach(b => {
        if (b.id !== type + 'Btn') {
            b.classList.remove('active');
        }
    });
    
    dropdown.classList.toggle('active');
    btn.classList.toggle('active');
}

function scrollToSection(id) {
    const section = document.getElementById(id);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}
// Выбор опции
function selectOption(type, value) {
    const valueEl = document.getElementById(type + 'Value');
    const dropdown = document.getElementById(type + 'Dropdown');
    const btn = document.getElementById(type + 'Btn');
    
    valueEl.textContent = value;
    dropdown.classList.remove('active');
    btn.classList.remove('active');
    
    if (type === 'windowType') {
        calcData.windowType = value;
    } else if (type === 'glassType') {
        calcData.glassType = value;
    }
    
    updateCalc();
}

// Выбор цвета
function selectColor(btn) {
    document.querySelectorAll('.calc-color-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    calcData.color = btn.dataset.color;
    updateCalc();
}

// Обновление расчёта
function updateCalc() {
    // Обновить значения слайдеров
    const width = document.getElementById('widthSlider').value;
    const height = document.getElementById('heightSlider').value;
    
    document.getElementById('widthDisplay').textContent = width;
    document.getElementById('heightDisplay').textContent = height;
    
    calcData.width = parseInt(width);
    calcData.height = parseInt(height);
    
    // Расчёт цены
    const area = (calcData.width / 1000) * (calcData.height / 1000);
    const base = basePrices[calcData.windowType] || 18400;
    const glassCoef = glassMultiplier[calcData.glassType] || 1;
    const colorAdd = colorSurcharge[calcData.color] || 0;
    
    const price = Math.round((base * area * glassCoef + colorAdd) / 100) * 100;
    
    // Обновить отображение
    document.getElementById('calcPrice').textContent = price.toLocaleString('ru-RU') + ' ₽';
    document.getElementById('calcDetails').textContent = 
        `${calcData.windowType} · ${calcData.width}×${calcData.height} мм`;
}

// Закрытие дропдаунов при клике вне
document.addEventListener('click', function(e) {
    if (!e.target.closest('.calc-select')) {
        document.querySelectorAll('.calc-dropdown').forEach(d => d.classList.remove('active'));
        document.querySelectorAll('.calc-select-btn').forEach(b => b.classList.remove('active'));
    }
});

// Инициализация
if (document.getElementById('widthSlider')) {
    updateCalc();
}

// Аккордеон
function toggleAccordion(button) {
    const item = button.parentElement;
    const wasActive = item.classList.contains('active');
    
    // Закрыть все аккордеоны
    document.querySelectorAll('.accordion-item').forEach(acc => {
        acc.classList.remove('active');
    });
    
    // Открыть текущий, если он не был активен
    if (!wasActive) {
        item.classList.add('active');
    }
}

// Модальное окно
function openModal() {
    document.getElementById('modal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('modal').classList.remove('active');
    document.body.style.overflow = 'auto';
    
    // Сбросить форму
    document.getElementById('contactForm').reset();
    document.getElementById('contactForm').style.display = 'block';
    document.getElementById('successMessage').classList.add('hidden');
    document.getElementById('btnText').classList.remove('hidden');
    document.getElementById('btnLoader').classList.add('hidden');
}

// Отправка формы
function submitForm(event) {
    event.preventDefault();
    
    const submitBtn = document.getElementById('submitBtn');
    const btnText = document.getElementById('btnText');
    const btnLoader = document.getElementById('btnLoader');
    
    // Показать загрузку
    btnText.classList.add('hidden');
    btnLoader.classList.remove('hidden');
    submitBtn.disabled = true;
    
    // Имитация отправки
    setTimeout(() => {
        btnLoader.classList.add('hidden');
        document.getElementById('contactForm').style.display = 'none';
        document.getElementById('successMessage').classList.remove('hidden');
        
        // Закрыть модалку через 2 секунды
        setTimeout(() => {
            closeModal();
        }, 2000);
    }, 2000);
}

// Плавный скролл для ссылок
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Закрытие модалки по ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
    }
});
