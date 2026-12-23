const form = document.getElementById('age-form');
const birthInput = document.getElementById('birth-date');
const asOfInput = document.getElementById('as-of-date');
const result = document.getElementById('result');
const error = document.getElementById('error');

const today = new Date();
const localToday = [
  today.getFullYear(),
  String(today.getMonth() + 1).padStart(2, '0'),
  String(today.getDate()).padStart(2, '0')
].join('-');

asOfInput.value = localToday;
birthInput.max = localToday;
asOfInput.min = '0001-01-01';

function parseDate(value) {
  const [year, month, day] = value.split('-').map(Number);
  return new Date(year, month - 1, day);
}

function daysInMonth(year, monthIndex) {
  return new Date(year, monthIndex + 1, 0).getDate();
}

function calculateAge(birth, end) {
  let years = end.getFullYear() - birth.getFullYear();
  let months = end.getMonth() - birth.getMonth();
  let days = end.getDate() - birth.getDate();

  if (days < 0) {
    months--;
    const previousMonth = (end.getMonth() - 1 + 12) % 12;
    const previousYear = end.getMonth() === 0 ? end.getFullYear() - 1 : end.getFullYear();
    days += daysInMonth(previousYear, previousMonth);
  }
  if (months < 0) {
    years--;
    months += 12;
  }
  return { years, months, days };
}

const captions = [
  "Every chapter has shaped you. Keep growing into your own wonderful story. 💜",
  "Look how much life you've lived, learned, and loved. Your story is still unfolding. ✨",
  "Time leaves its little marks, and each one is part of what makes you uniquely you. 🌷",
  "Here's to the memories behind you and all the beautiful moments still ahead. 💫",
  "You are a work in progress, and that's a lovely thing to be. Keep blooming. 🌼"
];

form.addEventListener('submit', (event) => {
  event.preventDefault();
  error.textContent = '';
  result.hidden = true;

  if (!birthInput.value || !asOfInput.value) {
    error.textContent = 'Please choose both dates to calculate your age.';
    return;
  }

  const birth = parseDate(birthInput.value);
  const end = parseDate(asOfInput.value);

  if (Number.isNaN(birth.getTime()) || Number.isNaN(end.getTime())) {
    error.textContent = 'Please enter valid dates.';
    return;
  }
  if (birth > end) {
    error.textContent = 'Date of birth cannot be later than the “calculate age as of” date.';
    return;
  }

  const age = calculateAge(birth, end);
  document.getElementById('years').textContent = age.years;
  document.getElementById('months').textContent = age.months;
  document.getElementById('days').textContent = age.days;

  const captionIndex = (age.years + age.months + age.days) % captions.length;
  document.getElementById('caption').textContent = captions[captionIndex];
  result.hidden = false;
});

document.getElementById('reset-btn').addEventListener('click', () => {
  birthInput.value = '';
  asOfInput.value = localToday;
  error.textContent = '';
  result.hidden = true;
  birthInput.focus();
});
