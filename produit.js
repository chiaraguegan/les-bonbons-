const quantity = document.querySelector("#quantite");

document.querySelector("#moins").addEventListener("click", () => {
    quantity.value = Math.max(1, Number(quantity.value) - 1);
});

document.querySelector("#plus").addEventListener("click", () => {
    quantity.value = Number(quantity.value) + 1;
});
