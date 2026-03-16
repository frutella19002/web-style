// Переключение меню
function toggleMenu() {
    document.getElementById("menu").classList.toggle("active");
}

// Чат
function toggleChat() {
    document.querySelector(".chat").classList.toggle("open");
}

function sendMsg() {
    let input = document.getElementById("chatInput");
    let chat = document.getElementById("chatBody");
    if (!input.value) return;

    chat.innerHTML += `<div>Вы: ${input.value}</div>`;
    setTimeout(() => {
        chat.innerHTML += `<div>Бот: Я пока не работаю из-за тех. проблем.</div>`;
        chat.scrollTop = chat.scrollHeight;
    }, 800);
    input.value = "";
}

// Яндекс Карта
ymaps.ready(() => {
    let map = new ymaps.Map("map", {
        center: [55.751574, 37.573856],
        zoom: 10
    });
    map.geoObjects.add(new ymaps.Placemark([55.751574, 37.573856]));
});

// Счетчик машин
let count = 0;
let carCountElement = document.getElementById("carCount");
let interval = setInterval(() => {
    count += 15;
    carCountElement.textContent = count;
    if (count >= 5420) {
        carCountElement.textContent = 5420;
        clearInterval(interval);
    }
}, 40);

// Рейтинг и Отзывы
let rating = 0;
const stars = document.querySelectorAll(".stars span");

stars.forEach(star => {
    star.onclick = () => {
        rating = star.dataset.rate;
        stars.forEach(s => s.classList.remove("active"));
        for (let i = 0; i < rating; i++) {
            stars[i].classList.add("active");
        }
    };
});

function updateAverage() {
    let reviews = document.querySelectorAll(".review p:last-child");
    let total = 0;
    reviews.forEach(r => {
        let starCount = (r.textContent.match(/⭐/g) || []).length;
        total += starCount;
    });
    let avg = reviews.length ? (total / reviews.length).toFixed(1) : 0;
    document.getElementById("avgRating").textContent = avg;
}

function addReview() {
    let nameInput = document.getElementById("name");
    let textInput = document.getElementById("text");
    let list = document.getElementById("reviewsList");

    if (!nameInput.value || !textInput.value || rating === 0) {
        alert("Заполните все поля и поставьте оценку!");
        return;
    }

    let review = document.createElement("div");
    review.className = "review";
    review.innerHTML = `
        <div class="review-header">
            <div class="avatar"><i class="fa fa-user"></i></div>
            <strong>${nameInput.value}</strong>
        </div>
        <p>${textInput.value}</p>
        <p>${"⭐".repeat(rating)}</p>
    `;

    list.appendChild(review);
    nameInput.value = "";
    textInput.value = "";
    rating = 0;
    stars.forEach(s => s.classList.remove("active"));
    updateAverage();
}

// Анимация искр
const canvas = document.getElementById("sparks");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = 200;
let sparks = [];

function createSpark() {
    sparks.push({
        x: Math.random() * canvas.width,
        y: canvas.height,
        vx: (Math.random() - 0.5) * 2,
        vy: -Math.random() * 5,
        life: 50
    });
}

function drawSparks() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    sparks.forEach((s, i) => {
        s.x += s.vx;
        s.y += s.vy;
        s.life--;
        ctx.fillStyle = "orange";
        ctx.fillRect(s.x, s.y, 2, 2);
        if (s.life <= 0) sparks.splice(i, 1);
    });
}

setInterval(createSpark, 100);
function animate() {
    drawSparks();
    requestAnimationFrame(animate);
}
animate();

// Инициализация среднего рейтинга при загрузке
updateAverage();