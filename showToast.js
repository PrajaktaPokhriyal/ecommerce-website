export function showToast(operation, id) {
  const toast = document.createElement("div");
  toast.classList.add("toast");

  if (operation === "add") {
    toast.textContent = `Product with id ${id} added successfully!`;
  } else {
    toast.textContent = `Product with id ${id} removed successfully!`;
  }

  document.body.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3000);
}