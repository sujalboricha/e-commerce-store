
import { formatPrice } from "./utils.js";
import { products } from "./data/products.js";


let featuredProductContainer=document.querySelector(".product-grid")
let allproductscontainer=document.querySelector("#product-grid")
let bestsellercontainer=document.querySelector(".bestsellers")


export function createProductCard(product, options = {}) {
    const {
        imagePrefix = "",
        detailsPrefix = "pages/"
    } = options;

    const discount = product.originalPrice > 0
        ? Math.round(
            ((product.originalPrice - product.price) /
                product.originalPrice) * 100
        )
        : 0;

    return `
        <article class="product-card" data-product-id="${product.id}">
            <div class="product-card__media">

                <a
                    class="product-card__image-link"
                    href="${detailsPrefix}product-details.html?id=${product.id}"
                    tabindex="-1"
                >
                    <img
                        class="product-card__image"
                        src="${imagePrefix}${product.image}"
                        alt="${product.description}"
                        width="480"
                        height="600"
                        loading="lazy"
                    >
                </a>

                <span class="badge badge--sale product-card__badge">
                    &minus;${discount}%
                </span>

                <button
                    class="product-card__wishlist-button"
                    type="button"
                    aria-label="Add ${product.name} to wishlist"
                    data-action="wishlist"
                    data-product-id="${product.id}"
                >
                    <svg
                        class="icon icon--small"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        focusable="false"
                    >
                        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
                    </svg>
                </button>

            </div>

            <div class="product-card__content">

                <p class="product-card__category">
                    ${product.category}
                </p>

                <h3 class="product-card__title">
                    <a
                        class="product-card__title-link"
                        href="${detailsPrefix}product-details.html?id=${product.id}"
                    >${product.name}</a>
                </h3>

                <p class="rating product-card__rating">

                    <svg
                        class="icon rating__star"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        focusable="false"
                    >
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                    </svg>

                    <span class="rating__value product-card__rating-value">
                        ${product.rating}
                    </span>

                    <span class="rating__count product-card__review-count">
                        (${product.reviewCount}
                        <span class="visually-hidden">reviews</span>)
                    </span>

                </p>

                <p class="product-card__price">

                    <span class="product-card__price-current">
                        ${formatPrice(product.price)}
                    </span>

                    <s class="product-card__price-original">
                        <span class="visually-hidden">Original price</span>
                        ${formatPrice(product.originalPrice)}
                    </s>

                </p>

                <button
                    class="button button--primary button--small button--block product-card__add-to-cart"
                    type="button"
                    data-action="add-to-cart"
                    data-product-id="${product.id}"
                >Add to Cart</button>

            </div>
        </article>
    `;
}

if (allproductscontainer) {
    let AllproductData = "";

    products.forEach((product) => {
        AllproductData += createProductCard(product, {
            imagePrefix: "../",
            detailsPrefix:""
        });
    });

    allproductscontainer.innerHTML = AllproductData;
}

if (featuredProductContainer && !allproductscontainer) {
    let FeaturedproductData = "";

    const featuredProducts = products.filter((product) => product.featured);

    featuredProducts.forEach((product) => {
        FeaturedproductData += createProductCard(product);
    });

    featuredProductContainer.innerHTML = FeaturedproductData;
}

let bestsellerData="";

let bestseller=products.filter((e)=>e.bestseller);

bestseller.forEach((e)=>{
    bestsellerData+=createProductCard(e)
})

bestsellercontainer.textContent=bestsellerData