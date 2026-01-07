function showDetails(name, amount, imgElement) {
  const showDetailsDiv = imgElement.closest(".card");
  const status = showDetailsDiv.querySelector(".status");

  if (amount > 0) {
    status.textContent = "Temos disponível no estoque: " + amount + " unidades do produto " + name + ".";
  } else {
    status.textContent = "Sintimos muito, o produto " + name + " está esgotado no momento.";
  }
}
