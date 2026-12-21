 const developer = {
  name: "Сапарбек кызы Сайкал",
    position: "Студент",
    age: 18,
    projectCount: 6,
    monthsLearning: 2,
    isAvailable: true,
    contacts: {
        email: "saikal.student@example.com",
        phone: "+996 700 00 00 00",
        city: "Бишкек",
  },
};

console.log(developer.position);
console.log(developer.name);
console.log(typeof developer.age);
console.log(typeof developer.isAvailable);
console.log(typeof developer.projectCount);
console.log(developer.contacts.phone);
console.log(developer.contacts.email);
console.log(developer["name"]);
console.log(developer.contacts.city);
console.log(developer["contacts"]["city"]);

let targetKey = "name";
console.log(developer[targetKey]);


console.log(developer.position);
developer.position = "JavaScript Developer";
developer.projectCount += 1;
developer["monthsLearning"] += 2;
console.log(
  `${developer.position}\n${developer.projectCount}\n${developer.monthsLearning}`,
);

developer.status = "Учусь и работаю";
developer.contacts["telegram"] = "@Sotachka36";
console.log(`${developer.status}\n${developer.contacts["telegram"]}`);


console.log(targetKey in developer);
console.log("portfolioUrl" in developer);
console.log("contacts" in developer);
console.log("email" in developer.contacts);

developer.middleName = undefined;
developer.contacts.telegram = null;
console.log("middleName" in developer);
console.log("telegram" in developer.contacts);
console.log(developer.middleName === developer.contacts.telegram);

developer.tempNote = undefined;
console.log("tempNote" in developer);
delete developer.tempNote;
console.log("tempNote" in developer);

const devNameEl = document.querySelector("#developer-name");
if (devNameEl) devNameEl.textContent = developer.name;

const devPosEl = document.querySelector("#developer-position");
if (devPosEl) devPosEl.textContent = developer.position;

const devEmailEl = document.querySelector("#developer-email");
if (devEmailEl) devEmailEl.textContent = `Почта: ${developer.contacts.email}`;

const devCityEl = document.querySelector("#developer-city");
if (devCityEl) devCityEl.textContent = `Город: ${developer.contacts.city}`;

const statProjEl = document.querySelector("#stat-projects");
if (statProjEl) statProjEl.textContent = developer.projectCount;

const statExpEl = document.querySelector("#stat-experience");
if (statExpEl) statExpEl.textContent = developer.monthsLearning;

const devAvailability = document.querySelector("#developer-availability");
if (devAvailability) {
  if (developer.isAvailable) {
    devAvailability.textContent = `Готов к новым проектам!`;
  } else {
    devAvailability.textContent = `Не готов к новым проектам.`;
  }
}


developer.skills = ["HTML", "CSS", "JavaScript", "Git", "Figma"];
console.log(developer.skills);
console.log(developer.skills[0]);
console.log(developer.skills[2]);
console.log(developer.skills[developer.skills.length - 1]);

let temp = developer.skills[2];
developer.skills[2] = "TypeScript";
console.log(temp);
console.log(developer.skills[2]);


const countElement = document.querySelector("#skill-count");
if (countElement) {
    countElement.textContent = developer.skills.length;
}


developer.skills.push("React");
console.log(developer.skills.length);


let removedElements = developer.skills.pop();
console.log(`Удален ${removedElements}`);
if (countElement) {
    countElement.textContent = developer.skills.length;
}


for (let i = 0; i < developer.skills.length; i++) {
  console.log(`Индекс ${i}: ${developer.skills[i]}`);
}

let j = 0;
while (j < developer.skills.length) {
  console.log(developer.skills[j]);
  j++;
}

for (const skill of developer.skills) {
  console.log(skill);
}


const skillsList = document.querySelector("#skills-list");
if (skillsList) {
    skillsList.replaceChildren();
    for (let i = 0; i < developer.skills.length; i++) {
      const span = document.createElement("span");
      span.textContent = developer.skills[i];
      skillsList.appendChild(span);
    }
}


developer.services = [
  {
    value: "landing",
    icon: "◈",
    title: "Лендинги",
    description: "Современные одностраничные сайты с понятной структурой.",
  },
  {
    value: "responsive",
    icon: "▦",
    title: "Адаптивная вёрстка",
    description: "Аккуратные интерфейсы для телефона, планшета и компьютера.",
  },
  {
    value: "interactive",
    icon: "⌘",
    title: "Интерактивность",
    description: "Кнопки, формы и динамические элементы — скоро на JavaScript.",
  },
];
console.log(developer.services[0].title);
console.log(developer.services.length);


developer.services.push({
  value: "webapp",
  icon: "⚙",
  title: "Веб-приложения",
  description: "Разработка интерактивных веб-приложений.",
});


const servicesList = document.querySelector("#services-list");

if (servicesList) {
    
    servicesList.replaceChildren();

    for (let i = 0; i < developer.services.length; i++) {
      const card = document.createElement("article");
      card.classList.add("service-card");

      const iconSpan = document.createElement("span");
      iconSpan.classList.add("service-icon");
      iconSpan.textContent = developer.services[i].icon;

      const numberSpan = document.createElement("span");
      numberSpan.classList.add("card-number");
      numberSpan.textContent = String(i + 1).padStart(2, "0");

      const h3 = document.createElement("h3");
      h3.textContent = developer.services[i].title;

      const p = document.createElement("p");
      p.textContent = developer.services[i].description;

      const arrowSpan = document.createElement("span");
      arrowSpan.classList.add("card-arrow");
      arrowSpan.textContent = "↗";

      card.appendChild(iconSpan);
      card.appendChild(numberSpan);
      card.appendChild(h3);
      card.appendChild(p);
      card.appendChild(arrowSpan);

      servicesList.appendChild(card);
    }
}

// ============================================================
// ЛАБОРАТОРНАЯ №10. Функции JavaScript
// ============================================================
 
// ---------- 01. Function Declaration: sayHello() ----------
function sayHello() {
  console.log("Привет, Growing Landing!");
}
 
sayHello();
sayHello();
 
 
// ---------- 02. Параметр и аргумент: greet(name) ----------
// name — параметр (имя в определении функции)
function greet(name) {
  console.log("Привет, " + name + "!");
}
 
// "Айбек" и "Алина" — аргументы (значения, переданные при вызове)
greet("Айбек");
greet("Алина");
 
 
// ---------- 03. Несколько параметров: calculateTotal() ----------
function calculateTotal(price, quantity) {
  return price * quantity;
}
 
const total = calculateTotal(500, 3);
console.log(total); // 1500
console.log(calculateTotal(500, 3)); // 1500
 
 
// ---------- 04. Возврат значения: calculateDiscount() ----------
function calculateDiscount(price, percent) {
  return price - (price * percent) / 100;
}
 
const finalPrice = calculateDiscount(1000, 15);
console.log(finalPrice); // 850
 
 
// ---------- 05. console.log() против return ----------
function printNumber() {
  console.log(10); // только выводит, ничего не возвращает
}
 
function returnNumber() {
  return 10; // возвращает значение, ничего не выводит
}
 
const a = printNumber(); // в консоль выведется 10
const b = returnNumber();
console.log(a); // undefined
console.log(b); // 10
 
 
// ---------- 06. Область видимости: getDeveloperInfo() ----------
function getDeveloperInfo() {
  // info — локальная переменная, существует только внутри функции;
  // developer — внешний объект, доступен функции из внешней области
  const info = "Разработчик: " + developer.name;
  return info;
}
 
console.log(getDeveloperInfo());
// console.log(info); // ReferenceError: info is not defined
 
 
// ---------- 07. Function Expression: getProjectCount ----------
const getProjectCount = function () {
  return developer.projectCount;
};
 
console.log(getProjectCount());
 
 
// ---------- 08. Arrow Function: getExperience ----------
const getExperience = () => developer.monthsLearning;
 
console.log(getExperience());
 
 
// ---------- 09. Сравнение трёх способов ----------
// Function Declaration
function first() {
  return "JavaScript";
}
 
// Function Expression
const second = function () {
  return "JavaScript";
};
 
// Arrow Function (неявный return)
const third = () => "JavaScript";
 
console.log(first(), second(), third());
 
// Почему Function Declaration можно вызвать до строки объявления?
// Из-за hoisting («поднятия»): JavaScript ещё до выполнения кода
// запоминает все function-объявления, поэтому first() работает и выше
// своей строки. Функции в const (Expression и Arrow) попадают в
// «временную мёртвую зону» до строки инициализации, поэтому вызов
// second() или third() выше их объявления даст ReferenceError.
 
 
// ---------- 10. showSkills(skills): массив как аргумент ----------
function showSkills(skills) {
  for (let i = 0; i < skills.length; i++) {
    console.log(skills[i]);
  }
}
 
showSkills(developer.skills);
 
 
// ---------- 11. createSkillTag(skill): один HTML-элемент ----------
// Создаёт и ВОЗВРАЩАЕТ span; на страницу его добавляет другая функция
function createSkillTag(skill) {
  const span = document.createElement("span");
  span.classList.add("skill-tag");
  span.textContent = skill;
  return span;
}
 
 
// ---------- 12. renderSkills(skills): вывод навыков ----------
function renderSkills(skills) {
  const container = document.querySelector("#skills-list");
  if (!container) return;
 
  container.replaceChildren(); // очистка: повторный вызов не создаёт дубликатов
 
  for (let i = 0; i < skills.length; i++) {
    const tag = createSkillTag(skills[i]);
    container.appendChild(tag);
  }
}
 
 
// ---------- 13. createServiceCard(service, index) ----------
function createServiceCard(service, index) {
  const card = document.createElement("article");
  card.classList.add("service-card");
 
  const icon = document.createElement("span");
  icon.classList.add("service-icon");
  icon.textContent = service.icon;
 
  const number = document.createElement("span");
  number.classList.add("card-number");
  number.textContent = String(index + 1).padStart(2, "0");
 
  const title = document.createElement("h3");
  title.textContent = service.title;
 
  const description = document.createElement("p");
  description.textContent = service.description;
 
  const arrow = document.createElement("span");
  arrow.classList.add("card-arrow");
  arrow.textContent = "↗";
 
  // Лаб. №13, задание 14: кнопка «Заказать» хранит значение услуги в data-service
  const orderBtn = document.createElement("button");
  orderBtn.type = "button";
  orderBtn.classList.add("order-btn");
  orderBtn.dataset.service = service.value;
  orderBtn.textContent = "Заказать";
  orderBtn.addEventListener("click", () => orderService(orderBtn));
 
  card.appendChild(icon);
  card.appendChild(number);
  card.appendChild(title);
  card.appendChild(description);
  card.appendChild(orderBtn);
  card.appendChild(arrow);
 
  return card;
}
 
 
// ---------- 14. renderServices(services): список карточек ----------
function renderServices(services) {
  const container = document.querySelector("#services-list");
  if (!container) return;
 
  container.replaceChildren();
 
  for (let i = 0; i < services.length; i++) {
    const card = createServiceCard(services[i], i);
    container.appendChild(card);
  }
}
 
 
// ---------- 15. Добавляем услугу и проверяем проект ----------
// push() выполняется один раз и только до рендеринга
if (developer.services.length === 3) {
  developer.services.push({
    value: "webapp",
    icon: "⚙",
    title: "Веб-приложения",
    description: "Разработка интерактивных веб-приложений.",
  });
}
 
renderSkills(developer.skills);
renderServices(developer.services);
console.log("Карточек услуг:", document.querySelectorAll("#services-list .service-card").length); // 4
 
// Меняем title одной услуги и повторно вызываем renderServices()
developer.services[3].title = "Веб-приложения и сервисы";
renderServices(developer.services);
console.log("Карточек услуг после обновления:", document.querySelectorAll("#services-list .service-card").length); // 4

// ============================================================
// ЛАБОРАТОРНАЯ №11. События и интерактивность в JavaScript
// ============================================================

// ---------- 01. Проверка исходной страницы ----------
// Скрипт подключён в index.html через <script src="js/script.js" defer>
console.log("Лабораторная №11: script.js подключён, страница загружена");

// ---------- 02. Находим кнопку темы ----------
const themeBtn = document.querySelector(".theme-toggle");
console.log(themeBtn);

// ---------- 05. Иконка и aria-атрибуты ----------
function updateThemeButton() {
  const isDark = document.body.classList.contains("dark");
  themeBtn.textContent = isDark ? "☀" : "☾";
  themeBtn.setAttribute(
    "aria-label",
    isDark ? "Переключить на светлую тему" : "Переключить на тёмную тему",
  );
  themeBtn.setAttribute("aria-pressed", String(isDark));
}

// Лаб. №14, задание 03: тема сохраняется в localStorage
function applyTheme(dark) {
  document.body.classList.toggle("dark", dark);
  updateThemeButton();
}

applyTheme(localStorage.getItem("theme") === "dark");

themeBtn.addEventListener("click", () => {
  const dark = !document.body.classList.contains("dark");
  applyTheme(dark);
  localStorage.setItem("theme", dark ? "dark" : "light");
});

// ---------- 06. Исследуем FAQ ----------
const questions = document.querySelectorAll(".faq-question");
console.log("Найдено вопросов:", questions.length);

for (const question of questions) {
  console.log(question.textContent.trim());
}

// ---------- 08–10. FAQ-аккордеон: открытие, один ответ, значки и aria ----------
function setFaqState(button, isOpen) {
  const item = button.closest(".faq-item");
  item.classList.toggle("active", isOpen);
  button.querySelector(".icon").textContent = isOpen ? "−" : "+";
  button.setAttribute("aria-expanded", String(isOpen));
}

for (const button of questions) {
  button.addEventListener("click", () => {
    const wasOpen = button.closest(".faq-item").classList.contains("active");

    for (const other of questions) {
      setFaqState(other, false);
    }

    if (!wasOpen) {
      setFaqState(button, true);
    }
  });
}

// ---------- 11. Массив отзывов ----------
const reviews = [
  {
    text: "Аккуратный адаптивный сайт и приятный интерфейс. Отличная учебная работа!",
    author: "Алина М.",
    rating: 5,
  },
  {
    text: "Нравится практический подход. Сразу применяю знания на проекте Growing Landing.",
    author: "Айгерим Т.",
    rating: 5,
  },
  {
    text: "Удобные уроки и реальные примеры. Рекомендую всем начинающим!",
    author: "Эмир Д.",
    rating: 4,
  },
];
let currentIndex = 0;
console.log(reviews[currentIndex]);

// ---------- 12. Функция renderSlide() ----------
const reviewText = document.querySelector("#review-text");
const reviewAuthor = document.querySelector("#review-author");
const reviewStars = document.querySelector("#review-stars");
const reviewAvatar = document.querySelector("#review-avatar");
const reviewCounter = document.querySelector("#review-counter");

function renderSlide() {
  const review = reviews[currentIndex];

  reviewText.textContent = "«" + review.text + "»";
  reviewAuthor.textContent = review.author;
  reviewAvatar.textContent = review.author
    .split(" ")
    .map((word) => word[0])
    .join("");

  // звёзды выводим через textContent и repeat()
  reviewStars.textContent = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
  reviewStars.setAttribute("aria-label", "Оценка: " + review.rating + " из 5");

  // счётчик в формате 01 / 03
  reviewCounter.textContent =
    String(currentIndex + 1).padStart(2, "0") + " / " + String(reviews.length).padStart(2, "0");
}

// ---------- 13. Функция nextSlide() ----------
function nextSlide() {
  currentIndex = (currentIndex + 1) % reviews.length;
  renderSlide();
}

// ---------- 14. Функция prevSlide() ----------
function prevSlide() {
  currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
  renderSlide();
}

// ---------- 15. Подключение и финальное тестирование ----------
const prevBtn = document.querySelector("#prev-review");
const nextBtn = document.querySelector("#next-review");

prevBtn.addEventListener("click", prevSlide);
nextBtn.addEventListener("click", nextSlide);

renderSlide(); // показываем первый отзыв при загрузке

// ============================================================
// ЛАБОРАТОРНАЯ №12. Методы массивов и динамическое портфолио
// ============================================================

// ---------- 01. Массив проектов (12 объектов) ----------
const projects = [
  { id: 1, title: "Creative Studio", description: "Лендинг креативной студии с яркой главной страницей.", category: "landing", technologies: ["HTML", "CSS"], rating: 5, year: 2026, image: "images/creative-studio.jpg" },
  { id: 2, title: "Coffee Shop", description: "Учебный магазин кофе с каталогом и карточками товаров.", category: "shop", technologies: ["HTML", "CSS", "JavaScript"], rating: 4, year: 2025, image: "images/coffee-shop.jpg" },
  { id: 3, title: "Task Manager", description: "Приложение для списка задач с отметкой выполнения.", category: "app", technologies: ["HTML", "CSS", "JavaScript", "React"], rating: 5, year: 2026, image: "images/task-manager.jpg" },
  { id: 4, title: "Digital Space", description: "Адаптивный лендинг цифрового агентства.", category: "landing", technologies: ["HTML", "CSS", "JavaScript"], rating: 4, year: 2025, image: "images/digital-space.jpg" },
  { id: 5, title: "Book Store", description: "Интернет-магазин книг с корзиной и категориями.", category: "shop", technologies: ["HTML", "CSS", "JavaScript", "React"], rating: 3, year: 2026, image: "images/book-store.jpg" },
  { id: 6, title: "Weather App", description: "Приложение прогноза погоды по выбранному городу.", category: "app", technologies: ["HTML", "CSS", "JavaScript"], rating: 4, year: 2024, image: "images/weather-app.jpg" },
  { id: 7, title: "Travel Landing", description: "Лендинг туристического сервиса с галереей.", category: "landing", technologies: ["HTML", "CSS"], rating: 3, year: 2024, image: "images/travel-landing.jpg" },
  { id: 8, title: "Sneaker Shop", description: "Магазин кроссовок с адаптивной сеткой товаров.", category: "shop", technologies: ["HTML", "CSS"], rating: 5, year: 2025, image: "images/sneaker-shop.jpg" },
  { id: 9, title: "Notes App", description: "Приложение для заметок с быстрым созданием записей.", category: "app", technologies: ["HTML", "CSS", "JavaScript", "React"], rating: 4, year: 2025, image: "images/notes-app.jpg" },
  { id: 10, title: "Event Landing", description: "Одностраничный сайт конференции с расписанием.", category: "landing", technologies: ["HTML", "CSS", "JavaScript"], rating: 3, year: 2026, image: "images/event-landing.jpg" },
  { id: 11, title: "Flower Market", description: "Магазин цветов с фильтрами и красивыми карточками.", category: "shop", technologies: ["HTML", "CSS", "JavaScript"], rating: 4, year: 2024, image: "images/flower-market.jpg" },
  { id: 12, title: "Quiz App", description: "Викторина с вопросами, вариантами ответов и счётом.", category: "app", technologies: ["HTML", "CSS", "JavaScript"], rating: 5, year: 2026, image: "images/quiz-app.jpg" },
];
console.log("Проектов в массиве:", projects.length);
console.log(projects);

// ---------- 04. Названия проектов: map() ----------
const projectTitles = projects.map((project) => project.title);
console.log(projectTitles);
console.log(projectTitles.length === projects.length);

// ---------- 05. Проект по ID: find() ----------
const foundProject = projects.find((project) => project.id === 5);
console.log(foundProject);

const missingProject = projects.find((project) => project.id === 999);
console.log(missingProject); // undefined
// Обращаться к missingProject.title нельзя: у undefined нет свойств (TypeError)
if (missingProject) {
  console.log(missingProject.title);
} else {
  console.log("Проект с ID 999 не найден");
}

// ---------- 06. Проверка технологии: some() + includes() ----------
const hasReact = projects.some((project) => project.technologies.includes("React"));
const hasVue = projects.some((project) => project.technologies.includes("Vue"));
console.log("Есть React:", hasReact); // true
console.log("Есть Vue:", hasVue); // false

// ---------- Элементы раздела и единое состояние (задание 15) ----------
const projectsList = document.getElementById("projects-list");
const emptyState = document.getElementById("empty-state");
const showMoreBtn = document.getElementById("show-more");
const countEl = document.getElementById("count");
const categoryButtons = document.querySelectorAll(".category");
const techSelect = document.getElementById("tech");
const sortSelect = document.getElementById("sort");
let category = "all";
let technology = "all";
let sortBy = "default";
let limit = 4;
let query = ""; // Лаб. №13: строка поиска

// Лаб. №14, задания 07–08: избранное (храним только ID)
const favoritesBtn = document.getElementById("favorites-toggle");
const favoritesCount = document.getElementById("favorites-count");
let favorites = readJSON("favorites", []);
if (!Array.isArray(favorites)) favorites = [];
let onlyFavorites = false;

// Безопасное чтение JSON: повреждённая строка не ломает сайт
function readJSON(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch (err) {
    console.warn("Повреждённые данные в ключе " + key);
    return fallback;
  }
}

function toggleFavorite(id) {
  if (favorites.includes(id)) {
    favorites = favorites.filter((item) => item !== id);
  } else {
    favorites.push(id);
  }
  localStorage.setItem("favorites", JSON.stringify(favorites));
  updateProjects();
}

function filterFavorites(items) {
  return onlyFavorites ? items.filter((p) => favorites.includes(p.id)) : items;
}

// ---------- 07. Создание карточки: createProjectCard() ----------
function createProjectCard(project) {
  const card = document.createElement("article");
  card.classList.add("project-card");

  const img = document.createElement("img");
  img.classList.add("project-card__image");
  img.src = project.image;
  img.alt = "Превью проекта " + project.title;

  const body = document.createElement("div");
  body.classList.add("project-card__body");

  const title = document.createElement("h3");
  title.classList.add("project-card__title");
  title.textContent = project.title;

  const description = document.createElement("p");
  description.classList.add("project-card__desc");
  description.textContent = project.description;

  const techs = document.createElement("div");
  techs.classList.add("project-card__techs");
  project.technologies.forEach((tech) => {
    const tag = document.createElement("span");
    tag.classList.add("tech-tag");
    tag.textContent = tech;
    techs.appendChild(tag);
  });

  const footer = document.createElement("div");
  footer.classList.add("project-card__footer");

  const rating = document.createElement("span");
  rating.classList.add("project-card__rating");
  rating.textContent = "★".repeat(project.rating) + "☆".repeat(5 - project.rating);
  rating.setAttribute("aria-label", "Рейтинг: " + project.rating + " из 5");

  const year = document.createElement("span");
  year.classList.add("project-card__year");
  year.textContent = project.year;

  footer.appendChild(rating);
  footer.appendChild(year);

  body.appendChild(title);
  body.appendChild(description);
  body.appendChild(techs);
  body.appendChild(footer);

  card.appendChild(img);
  card.appendChild(body);

  // Лаб. №14: кнопка-сердечко
  const isFavorite = favorites.includes(project.id);
  const heart = document.createElement("button");
  heart.type = "button";
  heart.classList.add("favorite-btn");
  heart.dataset.id = project.id;
  heart.textContent = isFavorite ? "♥" : "♡";
  heart.setAttribute("aria-pressed", String(isFavorite));
  heart.setAttribute("aria-label", "Избранное: " + project.title);
  heart.addEventListener("click", () => {
    toggleFavorite(project.id);
    // карточки пересозданы — возвращаем фокус на то же сердечко
    projectsList.querySelector(`.favorite-btn[data-id="${project.id}"]`)?.focus({ preventScroll: true });
  });
  card.appendChild(heart);

  return card;
}

// ---------- 08. Динамический вывод: renderProjects() ----------
function renderProjects(projects, limit = 4) {
  projectsList.textContent = ""; // очистка: повторный вывод не дублирует карточки
  const visibleProjects = projects.slice(0, limit);
  visibleProjects.forEach((project) => {
    projectsList.appendChild(createProjectCard(project));
  });
}

// ---------- 09. Категории: filterProjects() ----------
function filterProjects(projects, category = "all") {
  if (category === "all") return projects;
  return projects.filter((project) => project.category === category);
}

// ---------- 10. Технологии: filterByTechnology() ----------
function filterByTechnology(projects, technology = "all") {
  if (technology === "all") return projects;
  return projects.filter((project) => project.technologies.includes(technology));
}

// ---------- 11. Сортировка: sortProjects() ----------
function sortProjects(projects, sortBy = "default") {
  const result = [...projects]; // копия: исходный массив не переставляется
  switch (sortBy) {
    case "name-asc":
      result.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case "name-desc":
      result.sort((a, b) => b.title.localeCompare(a.title));
      break;
    case "rating-desc":
      result.sort((a, b) => b.rating - a.rating);
      break;
    case "year-desc":
      result.sort((a, b) => b.year - a.year);
      break;
    default:
      break; // исходный порядок
  }
  return result;
}

// ---------- 12. Счётчик: updateCounter() ----------
function updateCounter(count) {
  const shown = Math.min(count, limit);
  countEl.textContent = count + " из " + projects.length + " · показано " + shown;
}

// ---------- 13. Показать ещё: showMore() ----------
function showMore() {
  limit += 4;
  updateProjects();
}

// ---------- 14. Empty State: updateEmptyState() ----------
function updateEmptyState(projects) {
  emptyState.classList.toggle("hidden", projects.length !== 0);
  showMoreBtn.classList.toggle("hidden", limit >= projects.length);
}

// ---------- 15. Единое обновление: updateProjects() ----------
function updateProjects() {
  let result = searchProjects(projects, query); // 0. поиск (лаб. №13)
  result = filterProjects(result, category); // 1. категория
  result = filterByTechnology(result, technology); // 2. технология
  result = sortProjects(result, sortBy); // 3. сортировка
  result = filterFavorites(result); // лаб. №14: только избранное
  favoritesCount.textContent = favorites.length;
  renderProjects(result, limit); // 4. карточки
  updateCounter(result.length); // 5. счётчик
  updateEmptyState(result); // 6. Empty State и «Показать ещё»
}

// Лаб. №14, задание 04: сохранение и восстановление фильтров
function saveFilters() {
  localStorage.setItem("filters", JSON.stringify({ category, technology, sortBy }));
}

function markCategory() {
  categoryButtons.forEach((b) => {
    const isActive = b.dataset.category === category;
    b.classList.toggle("active", isActive);
    b.setAttribute("aria-pressed", String(isActive));
  });
}

function restoreFilters() {
  const saved = readJSON("filters", {});
  const hasOption = (select, value) => [...select.options].some((o) => o.value === value);

  // принимаем только существующие значения
  if ([...categoryButtons].some((b) => b.dataset.category === saved.category)) category = saved.category;
  if (hasOption(techSelect, saved.technology)) technology = saved.technology;
  if (hasOption(sortSelect, saved.sortBy)) sortBy = saved.sortBy;

  markCategory();
  techSelect.value = technology;
  sortSelect.value = sortBy;
}

// Обработчики: каждый меняет состояние и вызывает единую функцию
categoryButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    category = btn.dataset.category;
    limit = 4;
    markCategory();
    saveFilters();
    updateProjects();
  });
});

techSelect.addEventListener("change", () => {
  technology = techSelect.value;
  limit = 4;
  saveFilters();
  updateProjects();
});

sortSelect.addEventListener("change", () => {
  sortBy = sortSelect.value;
  limit = 4;
  saveFilters();
  updateProjects();
});

showMoreBtn.addEventListener("click", showMore);

favoritesBtn.addEventListener("click", () => {
  onlyFavorites = !onlyFavorites;
  limit = 4;
  favoritesBtn.classList.toggle("active", onlyFavorites);
  favoritesBtn.setAttribute("aria-pressed", String(onlyFavorites));
  updateProjects();
});

// Начальный вызов после подключения событий
restoreFilters();
updateProjects();
console.log("Исходный порядок сохранён:", projects.map((p) => p.id).join(",") === "1,2,3,4,5,6,7,8,9,10,11,12");

// ============================================================
// ЛАБОРАТОРНАЯ №13. Формы, RegExp, валидация и динамический поиск
// ============================================================

// ---------- 02. Поле поиска ----------
const searchInput = document.querySelector("#project-search");
const clearSearchBtn = document.querySelector("#clear-search");

// Лаб. №14, задание 11: Debounce — рендер после паузы 300 мс
function debounce(fn, delay = 300) {
  let timerId;
  return (...args) => {
    clearTimeout(timerId);
    timerId = setTimeout(() => fn(...args), delay);
  };
}

const delayedUpdate = debounce(updateProjects, 300); // создаётся один раз

searchInput.addEventListener("input", () => {
  query = searchInput.value; // состояние обновляется сразу
  limit = 4; // новый запрос — снова показываем первые 4 проекта
  delayedUpdate(); // а рендер откладывается
});

clearSearchBtn.addEventListener("click", () => {
  searchInput.value = "";
  query = "";
  limit = 4;
  updateProjects(); // input при value = "" не срабатывает, поэтому обновляем вручную
  searchInput.focus();
});

// ---------- 03–04. Поиск по title, description и technologies ----------
// Функция объявлена как Function Declaration, поэтому доступна в updateProjects() выше (hoisting)
function searchProjects(projects, query = "") {
  query = query.trim().toLowerCase();
  if (query === "") return projects; // пустой запрос — все проекты

  return projects.filter(
    (project) =>
      project.title.toLowerCase().includes(query) ||
      project.description.toLowerCase().includes(query) ||
      project.technologies.some((tech) => tech.toLowerCase().includes(query)),
  );
}

console.log("Поиск 'react':", searchProjects(projects, " REACT ").map((p) => p.title));
console.log("Поиск 'магазин':", searchProjects(projects, "магазин").length);
console.log("Поиск 'zzz':", searchProjects(projects, "zzz").length); // 0
console.log("Исходный массив не изменён:", projects.length === 12);

// ---------- 06. Элементы формы обратной связи ----------
const contactForm = document.querySelector("#contact-form");
const nameInput = document.querySelector("#contact-name");
const emailInput = document.querySelector("#contact-email");
const phoneInput = document.querySelector("#contact-phone");
const serviceSelect = document.querySelector("#contact-service");
const messageInput = document.querySelector("#contact-message");
const agreeInput = document.querySelector("#contact-agree");

const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const phoneError = document.querySelector("#phone-error");
const serviceError = document.querySelector("#service-error");
const messageError = document.querySelector("#message-error");
const agreeError = document.querySelector("#agree-error");

const messageCount = document.querySelector("#message-count");
const formStatus = document.querySelector("#form-status");
const spinner = formStatus.querySelector(".spinner");
const statusText = document.querySelector("#status-text");
const sendBtn = document.querySelector("#send-btn");

// Регулярные выражения из теории
const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRe = /^\+996\d{9}$/;

// ---------- Показ результата проверки ----------
// Пустое message = ошибки нет. Возвращает true, если поле корректно.
function showResult(input, error, message) {
  error.textContent = message;
  input.classList.toggle("invalid", message !== "");
  input.classList.toggle("valid", message === "");
  input.setAttribute("aria-invalid", String(message !== ""));
  return message === "";
}

// Сброс оформления поля (после reset())
function clearResult(input, error) {
  error.textContent = "";
  input.classList.remove("invalid", "valid");
  input.removeAttribute("aria-invalid");
}

// ---------- 08. Валидация имени ----------
function validateName() {
  const name = nameInput.value.trim();
  let message = "";

  if (name === "") {
    message = "Введите имя";
  } else if (name.length < 2) {
    message = "Имя должно содержать минимум 2 символа";
  } else if (name.length > 50) {
    message = "Имя не должно превышать 50 символов";
  } else if (!nameRe.test(name)) {
    message = "Разрешены только буквы, пробел и дефис";
  }
  return showResult(nameInput, nameError, message);
}

// ---------- 09. Валидация email ----------
function validateEmail() {
  const email = emailInput.value.trim();
  let message = "";

  if (email === "") {
    message = "Введите email";
  } else if (!emailRe.test(email)) {
    message = "Введите корректный email, например student@example.com";
  }
  return showResult(emailInput, emailError, message);
}

// ---------- 10. Валидация телефона ----------
function validatePhone() {
  // убираем пробелы, скобки и дефисы, затем проверяем +996 и 9 цифр
  const phone = phoneInput.value.trim().replace(/[\s()-]/g, "");
  let message = "";

  if (phone === "") {
    message = "Введите номер телефона";
  } else if (!phoneRe.test(phone)) {
    message = "Введите номер в формате +996 и 9 цифр";
  }
  return showResult(phoneInput, phoneError, message);
}

// ---------- 11. Маска телефона: +996 (700) 123-456 ----------
function formatPhone(rawValue) {
  let digits = rawValue.replace(/\D/g, ""); // 1. только цифры

  // 2. убираем код страны, если он есть (при вводе маски или при вставке полного номера)
  if (rawValue.trim().startsWith("+996") || (digits.startsWith("996") && digits.length > 9)) {
    digits = digits.slice(3);
  } else if (digits.length === 10 && digits.startsWith("0")) {
    digits = digits.slice(1); // вставили номер вида 0700123456
  }

  digits = digits.slice(0, 9); // 3. национальная часть — максимум 9 цифр

  // 4. собираем строку по мере ввода
  let result = digits ? `+996 (${digits.slice(0, 3)}` : "";
  if (digits.length > 3) result += `) ${digits.slice(3, 6)}`;
  if (digits.length > 6) result += `-${digits.slice(6, 9)}`;
  return result;
}

phoneInput.addEventListener("input", () => {
  phoneInput.value = formatPhone(phoneInput.value);
});

// ---------- 12. Услуга, сообщение, согласие ----------
function validateService() {
  const message = serviceSelect.value === "" ? "Выберите услугу" : "";
  return showResult(serviceSelect, serviceError, message);
}

function validateMessage() {
  const length = messageInput.value.trim().length;
  let message = "";

  if (length < 10) {
    message = "Сообщение должно содержать минимум 10 символов";
  } else if (length > 500) {
    message = "Сообщение не должно превышать 500 символов";
  }
  return showResult(messageInput, messageError, message);
}

function validateAgreement() {
  const message = agreeInput.checked ? "" : "Необходимо согласие на обработку данных";
  return showResult(agreeInput, agreeError, message);
}

// Счётчик фактической длины сообщения (0–500)
function updateMessageCount() {
  messageCount.textContent = messageInput.value.length;
}

messageInput.addEventListener("input", updateMessageCount);

// Повторная проверка отдельного поля, когда пользователь с него ушёл (blur / change)
nameInput.addEventListener("blur", validateName);
emailInput.addEventListener("blur", validateEmail);
phoneInput.addEventListener("blur", validatePhone);
messageInput.addEventListener("blur", validateMessage);
serviceSelect.addEventListener("change", validateService);
agreeInput.addEventListener("change", validateAgreement);

// Как только пользователь снова начал вводить данные, старый статус скрываем
contactForm.addEventListener("input", () => {
  if (!sending) formStatus.hidden = true;
});

// ---------- Лаб. №14, задание 05: черновик сообщения ----------
function saveDraft() {
  localStorage.setItem("draft", messageInput.value);
}

messageInput.value = localStorage.getItem("draft") ?? "";
updateMessageCount();
messageInput.addEventListener("input", saveDraft);

// ---------- Лаб. №14, задание 14: состояния интерфейса ----------
function setState(type, message = "") {
  formStatus.classList.remove("loading", "success", "error");
  formStatus.classList.add(type);
  formStatus.hidden = false;
  spinner.hidden = type !== "loading";
  statusText.textContent = message;
  sendBtn.disabled = type === "loading";
}

function lockFields(locked) {
  for (const field of contactForm.elements) field.disabled = locked;
}

function clearValidation() {
  clearResult(nameInput, nameError);
  clearResult(emailInput, emailError);
  clearResult(phoneInput, phoneError);
  clearResult(serviceSelect, serviceError);
  clearResult(messageInput, messageError);
  clearResult(agreeInput, agreeError);
}

// ---------- Задание 12: Promise, имитация отправки ----------
function sendForm(success = true) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (success) resolve("Заявка принята!");
      else reject(new Error("Ошибка отправки. Данные сохранены, попробуйте ещё раз."));
    }, 2000);
  });
}

// ---------- Задание 13: async/await ----------
let sending = false; // защита от повторной отправки

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault(); // страница не перезагружается
  if (sending) return;

  // массив вычисляется целиком, поэтому видны ошибки всех полей
  const checks = [
    validateName(),
    validateEmail(),
    validatePhone(),
    validateService(),
    validateMessage(),
    validateAgreement(),
  ];
  if (!checks.every(Boolean)) {
    setState("error", "Исправьте ошибки в форме и попробуйте снова.");
    return;
  }

  // данные собираем ДО блокировки: disabled-поля не попадают в FormData
  const data = Object.fromEntries(new FormData(contactForm));
  data.name = data.name.trim();
  data.email = data.email.trim();
  data.phone = data.phone.replace(/[\s()-]/g, ""); // +996700123456
  data.message = data.message.trim();
  console.log("Данные формы (тестовые, без сервера):", data);

  sending = true;
  lockFields(true);
  setState("loading", "Отправляем...");

  try {
    const result = await sendForm(Math.random() > 0.3); // ~70% успеха
    contactForm.reset();
    clearValidation();
    updateMessageCount();
    localStorage.removeItem("draft");
    lastAutoMessage = "";
    setState("success", result);
  } catch (err) {
    setState("error", err.message); // поля и черновик не трогаем
  } finally {
    sending = false;
    lockFields(false);
  }
});

// ---------- 14. Кнопки «Заказать» в карточках услуг ----------
let lastAutoMessage = ""; // последний автотекст, чтобы не затирать то, что написал пользователь

function orderService(button) {
  if (sending) return; // во время отправки форму не меняем
  const service = button.dataset.service; // значение совпадает с option.value
  serviceSelect.value = service;
  if (serviceSelect.classList.contains("invalid")) validateService();

  // Подставляем текст сообщения, только если поле пустое или в нём наш прошлый автотекст
  const optionText = serviceSelect.options[serviceSelect.selectedIndex].text;
  if (messageInput.value.trim() === "" || messageInput.value === lastAutoMessage) {
    lastAutoMessage = `Здравствуйте! Хочу заказать: ${optionText}.`;
    messageInput.value = lastAutoMessage;
    saveDraft(); // при программной вставке событие input не возникает
    updateMessageCount();
    if (messageInput.classList.contains("invalid")) validateMessage();
  }

  contactForm.scrollIntoView({ behavior: "smooth" });
  nameInput.focus({ preventScroll: true });
}

console.log("Лабораторная №13: форма и поиск подключены");

// ============================================================
// ЛАБОРАТОРНАЯ №14. JSON, Storage, таймеры и асинхронность
// ============================================================

// ---------- 01. JSON: строка и обратно ----------
const jsonProjects = JSON.stringify(projects);
const restored = JSON.parse(jsonProjects);
console.log("Тип после stringify():", typeof jsonProjects);
console.log("Тип после parse():", typeof restored, "| массив:", Array.isArray(restored));
console.log("Элементов:", projects.length, "→", restored.length);

// ---------- 06. SessionStorage: загрузки страницы в этой вкладке ----------
const visits = Number(sessionStorage.getItem("visits") ?? 0) + 1;
sessionStorage.setItem("visits", String(visits));
document.querySelector("#visits").textContent = visits;
console.log("Загрузок в этой вкладке:", visits);

// ---------- 09–10. Автоматический слайдер отзывов ----------
const slider = document.querySelector(".reviews-slider");
let intervalId = null;

function startSlider() {
  if (intervalId !== null) return; // не создаём второй интервал
  intervalId = setInterval(nextSlide, 5000);
}

function stopSlider() {
  clearInterval(intervalId);
  intervalId = null;
}

slider.addEventListener("mouseenter", stopSlider);
slider.addEventListener("mouseleave", startSlider);
startSlider(); // первый отзыв уже отрисован выше

/////////////////////////////////////////////////////