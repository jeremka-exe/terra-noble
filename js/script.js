const modal = document.getElementById("modal");
const btn = document.getElementById("reserveBtn");
const span = document.querySelector(".close");


btn.onclick = function () {
  modal.style.display = "block";
};


span.onclick = function () {
  modal.style.display = "none";
};


window.onclick = function (event) {
  if (event.target === modal) {
    modal.style.display = "none";
  }
};


document
  .getElementById("reserveForm")
  .addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const message = document.getElementById("message").value;

    console.log("Имя:", name);
    console.log("Телефон:", phone);
    console.log("Комментарий:", message);

    alert("Спасибо за бронь! Мы свяжемся с вами.");
    modal.style.display = "none";
  });
