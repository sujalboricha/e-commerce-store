import { products } from "./data/products.js";

let featuredProductContainer=document.querySelector(".product-grid")
let allproductscontainer=document.querySelector(".product-grid--three")


export function formatPrice(price) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    }).format(price);
}