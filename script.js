function login() {
  const email = document.getElementById("email").value;
  document.getElementById("profileData").innerText = "Вы вошли как: " + email;
  alert("Успешный вход (локальная версия)");
}

function startGame() {
  const words = [
    {en:"apple", ru:"яблоко"},
    {en:"house", ru:"дом"},
    {en:"cat", ru:"кот"},
    {en:"run", ru:"бежать"}
  ];
  const w = words[Math.floor(Math.random()*words.length)];
  const html = `
    <p>Выбери перевод слова: <b>${w.en}</b></p>
    <button onclick="checkAnswer('${w.ru}', '${w.ru}')">${w.ru}</button>
    <button onclick="checkAnswer('неверно', '${w.ru}')">неверно</button>
  `;
  document.getElementById("gameArea").innerHTML = html;
}

function checkAnswer(answer, correct) {
  alert(answer === correct ? "Верно!" : "Неверно!");
}
