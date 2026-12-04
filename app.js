const model3d = document.querySelector(".model");
const colorButton = document.querySelector(".color");
const titleSword = document.querySelector(".h1");
const descripitionSword = document.querySelector(".description");
const priceSword = document.querySelector(".price");
const cardButton = document.querySelector(".add-card");
const countButton = document.querySelector(".cart-count");

colorButton.forEach((button) => {
    button.addEventListener("click", () => {
        const variant = button.dataset.variant;
    if (!model3d.availableVariants.availableVariants.includes(variant)) {
        console.error("Esse produto não está disponível no modelo apresentado");
        return;

    }
    model3d.variantName = variant;

    })
     
    
});