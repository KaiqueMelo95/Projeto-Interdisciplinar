document.addEventListener("DOMContentLoaded", () => {
  
  const buyButton = document.getElementById("buy-button");
  const emailForm = document.getElementById("email-form");

  // Botão de compra
  buyButton.addEventListener("click", () => {
    alert("Em breve!");
   
  });

  // Formulário de email
  emailForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("email-input").value;

    alert("Obrigado! Você receberá novidades por e-mail: " + email);

    document.getElementById("email-input").value = "";
  });
});
