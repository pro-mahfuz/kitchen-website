document.addEventListener("DOMContentLoaded", () => {
  const forms = document.querySelectorAll("[data-whatsapp-form]");

  forms.forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const data = new FormData(form);
      const name = String(data.get("name") || "").trim();
      const phone = String(data.get("phone") || "").trim();
      const service = String(data.get("service_needed") || "").trim();
      const pageContext = form.getAttribute("data-page-context") || document.title;
      const number = form.getAttribute("data-whatsapp-number") || "971568163016";

      const messageLines = [
        "Hello, I want to request a kitchen service.",
        `Page: ${pageContext}`,
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Service needed: ${service}`
      ];

      const url = `https://wa.me/${number}?text=${encodeURIComponent(messageLines.join("\n"))}`;
      window.open(url, "_blank", "noopener");
    });
  });
});
