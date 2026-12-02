// Selección de elementos del DOM
const statusBadge = document.querySelector("#status-badge");
const toggleBtn = document.querySelector("#toggle-status");
const contactForm = document.querySelector("#contact-form");

// 1. Alternar estado en la etiqueta principal
let isAvailable = true;

toggleBtn.addEventListener("click", () => {
  isAvailable = !isAvailable;

  if (isAvailable) {
    statusBadge.textContent = "Disponible para proyectos";
    statusBadge.style.color = "#38bdf8";
    statusBadge.style.backgroundColor = "rgba(56, 189, 248, 0.1)";
  } else {
    statusBadge.textContent = "Enfocado en estudio intensivo";
    statusBadge.style.color = "#818cf8";
    statusBadge.style.backgroundColor = "rgba(129, 140, 248, 0.1)";
  }
});

// 2. Manejo del formulario de contacto
contactForm.addEventListener("submit", (e) => {
  e.preventDefault(); // Evita que la página se recargue al enviar
  
  alert("¡Gracias por tu mensaje, Jeampier responderá pronto!");
  contactForm.reset(); // Limpia los campos del formulario
});