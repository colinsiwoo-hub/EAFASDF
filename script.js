const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector(".nav");
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (menuBtn && nav) {
  menuBtn.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });
}

if (contactForm && formMessage) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
      formMessage.textContent = "입력 항목을 확인해 주세요.";
      formMessage.style.color = "#ff9b9b";
      return;
    }

    formMessage.textContent = "메시지가 전송되었습니다. 감사합니다!";
    formMessage.style.color = "#9ef0c0";
    contactForm.reset();
  });
}
