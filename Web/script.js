
// Повідомлення в консолі
console.log("Привіт! Ласкаво просимо на мій сайт! 🚀");

// Функція привітання
function sayHello() {
    alert("Привіт, друже! 👋 Дякую, що відвідав мій сайт!");

    console.log("Хтось натиснув кнопку!");
}


// ДОМАШНЄ ЗАВДАННЯ №1
// Функція анкети

function anketa() {

    // Запитуємо вік користувача
    const age = prompt("Скільки тобі років?");

    // Перевіряємо, чи користувач ввів інформацію
    if (age === null || age.trim() === "") {
        alert("Ти не ввів свій вік!");
        return;
    }

    // Перевіряємо, чи введено число
    if (isNaN(age) || Number(age) <= 0) {
        alert("Будь ласка, введи правильний вік!");
        return;
    }

    // Виводимо результат у консоль
    console.log("Тобі " + age + " років.");

    // Виводимо результат на сторінку
    document.getElementById("result").textContent =
        "Тобі " + age + " років! Дякую за заповнення анкети! 🎉";

}


// ДОМАШНЄ ЗАВДАННЯ №2
// Функція зміни кольору фону

function changeBackground() {

    // Масив кольорів
    const colors = [
        "linear-gradient(135deg, #080d1c, #101d35)",
        "linear-gradient(135deg, #142d4e, #205b83)",
        "linear-gradient(135deg, #241447, #512b77)",
        "linear-gradient(135deg, #123c35, #20745d)",
        "linear-gradient(135deg, #482323, #843e3e)"
    ];

    // Вибираємо випадковий колір
    const randomColor = Math.floor(Math.random() * colors.length);

    // Змінюємо фон сторінки
    document.body.style.background = colors[randomColor];

    console.log("Колір фону змінено!");
}


// Повідомлення при завантаженні сайту

window.addEventListener("load", function() {
    console.log("Сайт успішно завантажено!");
});
