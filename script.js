const productsButton = document.querySelector("#show-products");
const productsDialog = document.querySelector("#products-dialog");

productsButton.addEventListener("click", () => {
  productsDialog.showModal();
});
