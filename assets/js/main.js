// Add animation to social buttons on load
document.addEventListener("DOMContentLoaded", function () {
  const buttons = document.querySelectorAll(".social-btn");
  buttons.forEach((btn, index) => {
    btn.style.opacity = "0";
    btn.style.transform = "translateY(30px)";
    btn.style.transition = "all 0.6s ease";

    setTimeout(() => {
      btn.style.opacity = "1";
      btn.style.transform = "translateY(0)";
    }, index * 100);
  });
});

// Add click feedback
document.querySelectorAll(".social-btn").forEach((btn) => {
  btn.addEventListener("click", function (e) {
    this.style.transform = "translateY(-5px) scale(0.98)";
    setTimeout(() => {
      this.style.transform = "translateY(-5px) scale(1.02)";
    }, 100);
  });
});
