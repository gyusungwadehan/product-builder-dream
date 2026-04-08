const verses = [
  {
    text: "두려워하지 말라 내가 너와 함께 함이라 놀라지 말라 나는 네 하나님이 됨이라 내가 너를 굳세게 하리라 참으로 너를 도와 주리라 참으로 나의 의로운 오른손으로 너를 붙들리라.",
    reference: "이사야 41:10"
  },
  {
    text: "수고하고 무거운 짐 진 자들아 다 내게로 오라 내가 너희를 쉬게 하리라.",
    reference: "마태복음 11:28"
  },
  {
    text: "내가 네게 명령한 것이 아니냐 강하고 담대하라 두려워하지 말며 놀라지 말라 네가 어디로 가든지 네 하나님 여호와가 너와 함께 하느니라 하시니라.",
    reference: "여호수아 1:9"
  },
  {
    text: "아무 것도 염려하지 말고 다만 모든 일에 기도와 간구로, 너희 구할 것을 감사함으로 하나님께 아뢰라. 그리하면 모든 지각에 뛰어난 하나님의 평강이 그리스도 예수 안에서 너희 마음과 생각을 지키시리라.",
    reference: "빌립보서 4:6-7"
  },
  {
    text: "여호와는 나의 목자시니 내게 부족함이 없으리로다.",
    reference: "시편 23:1"
  },
  {
    text: "하나님이 세상을 이처럼 사랑하사 독생자를 주셨으니 이는 그를 믿는 자마다 멸망하지 않고 영생을 얻게 하려 하심이라.",
    reference: "요한복음 3:16"
  },
  {
    text: "항상 기뻐하라 쉬지 말고 기도하라 범사에 감사하라 이것이 그리스도 예수 안에서 너희를 향하신 하나님의 뜻이니라.",
    reference: "데살로니가전서 5:16-18"
  },
  {
    text: "너의 행사를 여호와께 맡기라 그리하면 네가 경영하는 것이 이루어지리라.",
    reference: "잠언 16:3"
  }
];

const body = document.body;
const modal = document.getElementById("verseModal");
const verseText = document.getElementById("verseText");
const verseReference = document.getElementById("verseReference");
const themeToggle = document.getElementById("themeToggle");
const themeToggleLabel = themeToggle.querySelector(".theme-toggle__label");
const themeToggleIcon = themeToggle.querySelector(".theme-toggle__icon");
const openVerseButton = document.getElementById("openVerseButton");
const refreshVerseButton = document.getElementById("refreshVerseButton");
const closeModalButton = document.getElementById("closeModalButton");
const confirmButton = document.getElementById("confirmButton");

let currentVerseIndex = -1;

function getRandomVerse() {
  if (verses.length === 1) {
    return verses[0];
  }

  let nextIndex = currentVerseIndex;

  while (nextIndex === currentVerseIndex) {
    nextIndex = Math.floor(Math.random() * verses.length);
  }

  currentVerseIndex = nextIndex;
  return verses[nextIndex];
}

function renderVerse() {
  const verse = getRandomVerse();
  verseText.textContent = `“${verse.text}”`;
  verseReference.textContent = verse.reference;
}

function openModal() {
  renderVerse();
  modal.hidden = false;
  body.classList.add("modal-open");
}

function closeModal() {
  modal.hidden = true;
  body.classList.remove("modal-open");
}

function applyTheme(theme) {
  const isDark = theme === "dark";
  body.classList.toggle("dark-theme", isDark);
  themeToggleLabel.textContent = isDark ? "라이트 모드" : "다크 모드";
  themeToggleIcon.textContent = isDark ? "☀️" : "🌙";
  themeToggle.setAttribute("aria-label", isDark ? "라이트 모드 전환" : "다크 모드 전환");
  localStorage.setItem("theme", theme);
}

function toggleTheme() {
  const nextTheme = body.classList.contains("dark-theme") ? "light" : "dark";
  applyTheme(nextTheme);
}

const savedTheme = localStorage.getItem("theme");
applyTheme(savedTheme === "dark" ? "dark" : "light");

openVerseButton.addEventListener("click", openModal);
refreshVerseButton.addEventListener("click", renderVerse);
closeModalButton.addEventListener("click", closeModal);
confirmButton.addEventListener("click", closeModal);
themeToggle.addEventListener("click", toggleTheme);

modal.addEventListener("click", (event) => {
  if (event.target instanceof HTMLElement && event.target.dataset.closeModal === "true") {
    closeModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modal.hidden) {
    closeModal();
  }
});
