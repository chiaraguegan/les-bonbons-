const products = document.querySelector(".produits-defilement");
if (products) {
    document.querySelector(".gauche-fleche").addEventListener("click", () => {
        products.prepend(products.lastElementChild);
    });
    document.querySelector(".droite-fleche").addEventListener("click", () => {
        products.append(products.firstElementChild);
    });
}
