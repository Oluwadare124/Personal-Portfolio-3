function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

function sendMessage(event) {
  event.preventDefault();
  alert("Message sent successfully!");
}

window.addEventListener("scroll", () => {
  const header = document.querySelector("header");
  header.style.opacity = window.scrollY > 50 ? "0.95" : "1";
});