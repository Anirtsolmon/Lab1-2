const reviews = [
  {
    name: "Болд",
    job: "Student",
    text: "Thanks"
  },
  {
    name: "Сүх",
    job: "Teacher",
    text: "Thanks"
  },
  {
    name: "Бат",
    job: "Engineer",
    text: "Thanks"
  },
  {
    name: "Ану",
    job: "Manager",
    text: "Thanks"
  }
];

const info = document.getElementById("info");
const author = document.getElementById("author");
const job = document.getElementById("job");

const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const randomBtn = document.getElementById("random-btn");

let current = 0;

function showPerson() {
  info.textContent = reviews[current].text;
  author.textContent = reviews[current].name;
  job.textContent = reviews[current].job;
}

nextBtn.addEventListener("click", function () {
  current++;
  if (current >= reviews.length) {
    current = 0;
  }
  showPerson();
});

prevBtn.addEventListener("click", function () {
  current--;
  if (current < 0) {
    current = reviews.length - 1;
  }
  showPerson();
});

randomBtn.addEventListener("click", function () {
  current = Math.floor(Math.random() * reviews.length);
  showPerson();
});
