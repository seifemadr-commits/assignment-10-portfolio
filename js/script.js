var html = document.documentElement;
var navLinks = document.querySelectorAll(".nav-link");
var sections = document.querySelectorAll("section[id]");
var links = document.getElementById("links");
var menuBtn = document.getElementById("menuBtn");
var themeBtn = document.getElementById("themeBtn");
var themeIcon = document.querySelector(".theme-dot i");
var topBtn = document.getElementById("topBtn");

function setActiveLink() {
  var current = "home";

  for (var i = 0; i < sections.length; i++) {
    if (window.scrollY >= sections[i].offsetTop - 120) {
      current = sections[i].id;
    }
  }

  if (current == "skills") {
    current = "about";
  }

  for (var j = 0; j < navLinks.length; j++) {
    if (navLinks[j].getAttribute("href") == "#" + current) {
      navLinks[j].classList.add("active");
    } else {
      navLinks[j].classList.remove("active");
    }
  }
}

function toggleTopBtn() {
  if (window.scrollY > 400) {
    topBtn.classList.add("show");
  } else {
    topBtn.classList.remove("show");
  }
}

window.addEventListener("scroll", function () {
  setActiveLink();
  toggleTopBtn();
});

topBtn.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

menuBtn.addEventListener("click", function () {
  links.classList.toggle("open");
});

for (var i = 0; i < navLinks.length; i++) {
  navLinks[i].addEventListener("click", function () {
    links.classList.remove("open");
  });
}

function setTheme(theme) {
  if (theme == "light") {
    html.classList.remove("dark");
    themeIcon.className = "fa-solid fa-sun";
  } else {
    html.classList.add("dark");
    themeIcon.className = "fa-solid fa-moon";
  }
  localStorage.setItem("theme", theme);
}

themeBtn.addEventListener("click", function () {
  if (html.classList.contains("dark")) {
    setTheme("light");
  } else {
    setTheme("dark");
  }
});

setTheme(localStorage.getItem("theme") || "dark");

var tabs = document.querySelectorAll(".tab");
var projects = document.querySelectorAll(".project");

for (var t = 0; t < tabs.length; t++) {
  tabs[t].addEventListener("click", function () {
    for (var k = 0; k < tabs.length; k++) {
      tabs[k].classList.remove("active");
    }
    this.classList.add("active");

    var filter = this.dataset.filter;

    for (var p = 0; p < projects.length; p++) {
      if (filter == "all" || projects[p].dataset.cat == filter) {
        projects[p].classList.remove("hide");
      } else {
        projects[p].classList.add("hide");
      }
    }
  });
}

var track = document.getElementById("track");
var cards = document.querySelectorAll(".review");
var dotsBox = document.getElementById("dots");
var prevBtn = document.getElementById("prevBtn");
var nextBtn = document.getElementById("nextBtn");
var slideIndex = 0;
var timer;

function getVisible() {
  if (window.innerWidth > 1100) {
    return 3;
  } else if (window.innerWidth > 768) {
    return 2;
  }
  return 1;
}

function setCardWidth() {
  var visible = getVisible();
  var width = (track.parentElement.offsetWidth - 24 * (visible - 1)) / visible;
  for (var s = 0; s < cards.length; s++) {
    cards[s].style.width = width + "px";
  }
}

function getMax() {
  return cards.length - getVisible();
}

function makeDots() {
  dotsBox.innerHTML = "";
  for (var d = 0; d <= getMax(); d++) {
    var dot = document.createElement("button");
    dot.setAttribute("aria-label", "شريحة " + (d + 1));
    dot.dataset.index = d;
    dot.addEventListener("click", function () {
      goTo(Number(this.dataset.index));
      restartAuto();
    });
    dotsBox.appendChild(dot);
  }
}

function goTo(index) {
  var max = getMax();

  if (index > max) {
    index = 0;
  }
  if (index < 0) {
    index = max;
  }

  slideIndex = index;
  var move = slideIndex * (cards[0].offsetWidth + 24);
  track.style.transform = "translateX(" + move + "px)";

  var dots = dotsBox.querySelectorAll("button");
  for (var d = 0; d < dots.length; d++) {
    dots[d].classList.remove("active");
  }
  if (dots[slideIndex]) {
    dots[slideIndex].classList.add("active");
  }
}

function restartAuto() {
  clearInterval(timer);
  timer = setInterval(function () {
    goTo(slideIndex + 1);
  }, 5000);
}

nextBtn.addEventListener("click", function () {
  goTo(slideIndex + 1);
  restartAuto();
});

prevBtn.addEventListener("click", function () {
  goTo(slideIndex - 1);
  restartAuto();
});

window.addEventListener("resize", function () {
  setCardWidth();
  makeDots();
  goTo(slideIndex);
});

setCardWidth();
makeDots();
goTo(0);
restartAuto();

var gearBtn = document.getElementById("gearBtn");
var sidebar = document.getElementById("sidebar");
var sideOverlay = document.getElementById("sideOverlay");
var closeSide = document.getElementById("closeSide");
var fontBtns = document.querySelectorAll(".font-btn");
var colorBtns = document.querySelectorAll(".color");
var resetBtn = document.getElementById("resetBtn");

function openSidebar() {
  sidebar.classList.add("open");
  sideOverlay.classList.add("show");
}

function closeSidebar() {
  sidebar.classList.remove("open");
  sideOverlay.classList.remove("show");
}

gearBtn.addEventListener("click", openSidebar);
closeSide.addEventListener("click", closeSidebar);
sideOverlay.addEventListener("click", closeSidebar);

document.addEventListener("keydown", function (e) {
  if (e.key == "Escape") {
    closeSidebar();
  }
});

function setFont(font) {
  html.style.setProperty("--font", '"' + font + '"');
  for (var f = 0; f < fontBtns.length; f++) {
    if (fontBtns[f].dataset.font == font) {
      fontBtns[f].classList.add("active");
    } else {
      fontBtns[f].classList.remove("active");
    }
  }
  localStorage.setItem("font", font);
}

function setColor(main, second) {
  html.style.setProperty("--main", main);
  html.style.setProperty("--second", second);
  for (var c = 0; c < colorBtns.length; c++) {
    if (colorBtns[c].dataset.main == main) {
      colorBtns[c].classList.add("active");
    } else {
      colorBtns[c].classList.remove("active");
    }
  }
  localStorage.setItem("color", main + "," + second);
}

for (var f = 0; f < fontBtns.length; f++) {
  fontBtns[f].addEventListener("click", function () {
    setFont(this.dataset.font);
  });
}

for (var c = 0; c < colorBtns.length; c++) {
  colorBtns[c].addEventListener("click", function () {
    setColor(this.dataset.main, this.dataset.second);
  });
}

resetBtn.addEventListener("click", function () {
  setFont("Tajawal");
  setColor("#8b5cf6", "#a855f7");
  setTheme("dark");
});

setFont(localStorage.getItem("font") || "Tajawal");

if (localStorage.getItem("color")) {
  var saved = localStorage.getItem("color").split(",");
  setColor(saved[0], saved[1]);
}

var form = document.getElementById("form");
var popup = document.getElementById("popup");
var popupBtn = document.getElementById("popupBtn");

var rules = [
  { id: "name", test: /^[؀-ۿa-zA-Z ]{3,}$/ },
  { id: "email", test: /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/ },
  { id: "phone", test: /^\+?[0-9 ]{10,16}$/ },
  { id: "type", test: /.+/ },
  { id: "details", test: /\S{2,}/ }
];

function checkField(rule) {
  var input = document.getElementById(rule.id);
  var field = input.parentElement;

  if (rule.test.test(input.value.trim())) {
    field.classList.remove("invalid");
    return true;
  } else {
    field.classList.add("invalid");
    return false;
  }
}

rules.forEach(function (rule) {
  document.getElementById(rule.id).addEventListener("input", function () {
    checkField(rule);
  });
});

form.addEventListener("submit", function (e) {
  e.preventDefault();
  var ok = true;

  for (var r = 0; r < rules.length; r++) {
    if (!checkField(rules[r])) {
      ok = false;
    }
  }

  if (ok) {
    popup.classList.add("show");
    form.reset();
  }
});

popupBtn.addEventListener("click", function () {
  popup.classList.remove("show");
});

popup.addEventListener("click", function (e) {
  if (e.target == popup) {
    popup.classList.remove("show");
  }
});
