document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.getElementById("theme-toggle");
  const body = document.body;

  if (localStorage.getItem("theme") === "dark") {
    body.classList.add("dark");
    toggleBtn.textContent = "☀️";
  }

  toggleBtn.addEventListener("click", () => {
    body.classList.toggle("dark");

    if (body.classList.contains("dark")) {
      toggleBtn.textContent = "☀️";
      localStorage.setItem("theme", "dark");
    } else {
      toggleBtn.textContent = "🌙";
      localStorage.setItem("theme", "light");
    }
  });

  const priceCards = document.querySelectorAll(".price-card");

  priceCards.forEach(card => {
    const btn = card.querySelector(".primary-btn");

    btn.addEventListener("click", () => {
      priceCards.forEach(c => c.classList.remove("selected"));
      card.classList.add("selected");
    });
  });

  const ctaButtons = document.querySelectorAll(".primary-btn");
  ctaButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      alert("Button clicked!");
    });
  });
});
