// Sci‑Fi Station — JavaScript для интерактива итогового проекта

const movies = [
  {
    "title": "Бегущий по лезвию 2049",
    "genre": "Киберпанк",
    "year": 2017,
    "rating": "7.8",
    "description": "Медитативная фантастика о памяти, личности и мире будущего."
  },
  {
    "title": "Прибытие",
    "genre": "Драма",
    "year": 2016,
    "rating": "7.9",
    "description": "Фильм о языке, времени и контакте с другой цивилизацией."
  },
  {
    "title": "Марсианин",
    "genre": "Космос",
    "year": 2015,
    "rating": "7.8",
    "description": "Оптимистичная история выживания на Марсе."
  },
  {
    "title": "Пятый элемент",
    "genre": "Приключения",
    "year": 1997,
    "rating": "7.6",
    "description": "Яркое фантастическое приключение с юмором и необычным визуальным стилем."
  },
  {
    "title": "Луна 2112",
    "genre": "Космос",
    "year": 2009,
    "rating": "7.9",
    "description": "Камерная фантастика о работе на лунной станции и личной тайне."
  },
  {
    "title": "Особое мнение",
    "genre": "Киберпанк",
    "year": 2002,
    "rating": "7.6",
    "description": "Фантастический триллер о предсказании преступлений."
  },
  {
    "title": "Обливион",
    "genre": "Космос",
    "year": 2013,
    "rating": "7.0",
    "description": "Постапокалиптическая история о памяти и скрытой правде."
  },
  {
    "title": "ВАЛЛ·И",
    "genre": "Приключения",
    "year": 2008,
    "rating": "8.4",
    "description": "Трогательная фантастика о роботе, одиночестве и заботе о планете."
  },
  {
    "title": "Контакт",
    "genre": "Драма",
    "year": 1997,
    "rating": "7.5",
    "description": "Фильм о науке, вере и поиске сигнала из космоса."
  }
];

const cardsGrid = document.querySelector("#cardsGrid");
const showMoreBtn = document.querySelector("#showMoreBtn");
const filterButtons = document.querySelectorAll(".filter-btn");
const themeBtn = document.querySelector("#themeBtn");
const feedbackForm = document.querySelector("#feedbackForm");

let visibleCount = 6;
let currentFilter = "all";

function getMoviesForRender() {
  if (currentFilter === "all") {
    return movies;
  }

  return movies.filter((movie) => movie.genre === currentFilter);
}

function makePosterGradient(index) {
  const gradients = [
    "linear-gradient(135deg, #111827, var(--primary))",
    "linear-gradient(135deg, var(--primary), var(--secondary))",
    "linear-gradient(135deg, #0f172a, var(--secondary))",
    "linear-gradient(135deg, #312e81, #111827)",
    "linear-gradient(135deg, #7f1d1d, #111827)"
  ];

  return gradients[index % gradients.length];
}

function renderMovies() {
  const filteredMovies = getMoviesForRender();
  const visibleMovies = filteredMovies.slice(0, visibleCount);

  cardsGrid.innerHTML = "";

  visibleMovies.forEach((movie, index) => {
    const card = document.createElement("article");
    card.className = "movie-card";

    card.innerHTML = `
      <div class="poster" style="background: linear-gradient(150deg, rgba(0,0,0,.06), rgba(0,0,0,.72)), ${makePosterGradient(index)}">
        <span>${movie.title}</span>
      </div>
      <div class="movie-body">
        <div class="movie-meta">
          <span class="badge">${movie.genre}</span>
          <span class="badge">${movie.year}</span>
        </div>
        <h3>${movie.title}</h3>
        <p class="movie-description">${movie.description}</p>
        <div class="movie-footer">
          <span class="rating">★ ${movie.rating}</span>
          <button class="add-btn" type="button">В список</button>
        </div>
      </div>
    `;

    const addButton = card.querySelector(".add-btn");
    addButton.addEventListener("click", () => {
      alert(`Фильм «${movie.title}» добавлен в список просмотра.`);
    });

    cardsGrid.append(card);
  });

  showMoreBtn.style.display = visibleCount >= filteredMovies.length ? "none" : "inline-flex";

  if (filteredMovies.length === 0) {
    cardsGrid.innerHTML = "<p>По выбранному жанру пока нет фильмов.</p>";
  }
}

showMoreBtn.addEventListener("click", () => {
  visibleCount += 3;
  renderMovies();
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    currentFilter = button.dataset.filter;
    visibleCount = 6;
    renderMovies();
  });
});

function setTheme(theme) {
  document.body.classList.toggle("dark", theme === "dark");
  themeBtn.textContent = theme === "dark" ? "☀️ Тема" : "🌙 Тема";
}

const savedTheme = localStorage.getItem("06_sci_fi_station_theme") || "light";
setTheme(savedTheme);

themeBtn.addEventListener("click", () => {
  const nextTheme = document.body.classList.contains("dark") ? "light" : "dark";
  localStorage.setItem("06_sci_fi_station_theme", nextTheme);
  setTheme(nextTheme);
});

function setError(id, message) {
  document.querySelector(id).textContent = message;
}

function clearFormMessages() {
  setError("#nameError", "");
  setError("#emailError", "");
  setError("#messageError", "");
  document.querySelector("#successMessage").textContent = "";
}

function checkEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

feedbackForm.addEventListener("submit", (event) => {
  event.preventDefault();
  clearFormMessages();

  const formData = new FormData(feedbackForm);
  const data = {
    name: formData.get("name").trim(),
    email: formData.get("email").trim(),
    message: formData.get("message").trim()
  };

  let isValid = true;

  if (data.name.length < 2) {
    setError("#nameError", "Введите имя минимум из 2 символов.");
    isValid = false;
  }

  if (!checkEmail(data.email)) {
    setError("#emailError", "Введите корректный email.");
    isValid = false;
  }

  if (data.message.length < 10) {
    setError("#messageError", "Сообщение должно быть не короче 10 символов.");
    isValid = false;
  }

  if (!isValid) {
    return;
  }

  console.log("Данные формы:", data);
  document.querySelector("#successMessage").textContent = "Спасибо! Данные проверены и выведены в console.log.";
  feedbackForm.reset();
});

renderMovies();
