// 1. Ініціалізація даних (Крок 1)
const users = [
  {
    name: "Олексій",
    age: 20,
    city: "Харків",
    colors: ["червоний", "чорний"],
    isStudent: true,
    grades: [85, 90, 92, 88],
  },
  {
    name: "Марія",
    age: 19,
    city: "Київ",
    colors: ["зелений", "жовтий"],
    isStudent: true,
    grades: [60, 75, 68, 72],
  },
  {
    name: "Іван",
    age: 22,
    city: "Львів",
    colors: ["синій", "білий"],
    isStudent: false,
    grades: [40, 55, 50, 48],
  },
];

// 2. Допоміжні стрілкові функції (Крок 2)

// Розрахунок середнього арифметичного
const getAverage = (gradesArr) => {
  if (gradesArr.length === 0) return 0;
  let sum = 0;
  for (const grade of gradesArr) {
    sum += grade;
  }
  return sum / gradesArr.length;
};

// Визначення успішності за середнім балом
const getStatus = (average) => {
  if (average >= 90) return "Відмінно";
  if (average >= 75) return "Добре";
  if (average >= 60) return "Задовільно";
  return "Незадовільно (Потрібна перездача)";
};

// 3. Обробка та вивід результатів (Крок 3)[cite: 1]
const outputDiv = document.getElementById("console-output");
console.log("=== ЗВІТ ПО СТУДЕНТАХ ===");

// Очищуємо блок перед виводом
if (outputDiv) outputDiv.innerHTML = "";

for (const user of users) {
  // Розрахунки через функції[cite: 1]
  const avgGrade = getAverage(user.grades);
  const status = getStatus(avgGrade);

  // Об'єднання масиву кольорів у рядок[cite: 1]
  const favColors = user.colors.join(", ");

  // Тернарний оператор для перевірки статусу[cite: 1]
  const studentInfo = user.isStudent ? "Діючий студент" : "Випускник/Гість";

  // Вивід у консоль[cite: 1]
  console.log(`Ім'я: ${user.name} (${user.city})`);
  console.log(`Статус: ${studentInfo}`);
  console.log(`Улюблені кольори: ${favColors}`);
  console.log(`Середній бал: ${avgGrade.toFixed(1)} ${status}`);
  console.log("---------------------------");

  // Вивід на сторінку в чорний блок (за вимогами оформлення дашборду)[cite: 1]
  if (outputDiv) {
    outputDiv.innerHTML +=
      `<div class="student-block">` +
      `<p><b>Ім'я:</b> ${user.name} (${user.city})<br>` +
      `<b>Статус:</b> ${studentInfo}<br>` +
      `<b>Улюблені кольори:</b> ${favColors}<br>` +
      `<b>Середній бал:</b> ${avgGrade.toFixed(1)} — <i>${status}</i></p>` +
      `</div><hr style="border: 0.5px solid #444">`;
  }
}
