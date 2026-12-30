document.addEventListener("DOMContentLoaded", function () {
  const modal = document.getElementById("taogWelcomeModal");
  const closeButton = document.getElementById("taogModalClose");

  if (!modal || !closeButton) return;

  const storageKey = "taogWelcomeModalShown";

  let previousFocus = null;

  // Open modal once per browser tab session
  function openModal() {
    if (sessionStorage.getItem(storageKey)) return;

    previousFocus = document.activeElement;

    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    sessionStorage.setItem(storageKey, "true");

    closeButton.focus();
  }

  // Close modal
  function closeModal() {
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

    if (previousFocus) {
      previousFocus.focus();
    }
  }

  // Close button
  closeButton.addEventListener("click", closeModal);

  // Close when clicking outside modal
  modal.addEventListener("click", function (event) {
    if (event.target === modal) {
      closeModal();
    }
  });

  // Close using Escape key
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && modal.classList.contains("active")) {
      closeModal();
    }
  });

  // Open after a short delay
  setTimeout(openModal, 700);
});
