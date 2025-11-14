document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector("form");

  form.addEventListener("submit", function (event) {
    event.preventDefault(); // prevent default form submission

    // Get values
    const name = form.querySelector("input[type='text']").value;
    const email = form.querySelector("input[type='email']").value;
    const phone = form.querySelector("input[type='tel']").value;
    const message = form.querySelector("textarea").value;

    // WhatsApp number to receive messages (include country code, no '+' or dashes)
    const number = "918287266248"; // <-- Replace with your WhatsApp number

    // Create message
    const whatsappMessage = `Hello, I am ${name}%0AMy Email: ${email}%0AMy Phone: ${phone}%0AMessage: ${encodeURIComponent(message)}`;

    // Open WhatsApp
    window.open(`https://wa.me/${number}?text=${whatsappMessage}`, "_blank");
  });
});
