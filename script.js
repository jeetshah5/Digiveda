function openModal() {
  document.getElementById("modal").style.display = "flex";
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}

function submitForm(e) {
  e.preventDefault();
  closeModal();
  document.getElementById("success").style.display = "block";
  setTimeout(() => {
    document.getElementById("success").style.display = "none";
  }, 4000);
}