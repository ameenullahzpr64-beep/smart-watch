document.addEventListener("DOMContentLoaded", () => {
    const mainImage = document.querySelector(".product-main-img");
    const thumbnails = document.querySelectorAll(".thumb-img");
    const colorCircles = document.querySelectorAll(".color-circle");
    const addToCartBtn = document.querySelector(".add-to-cart-btn");
    const buyNowBtn = document.querySelector(".buy-now-btn");
    const wishlistBtn = document.querySelector(".wishlist-btn");

    if (thumbnails.length && mainImage) {
        thumbnails.forEach(thumb => {
            thumb.addEventListener("click", () => {
                mainImage.src = thumb.src;
                document.querySelector(".thumb-img.active")?.classList.remove("active");
                thumb.classList.add("active");
            });
        });
    }

    if (colorCircles.length) {
        colorCircles.forEach(circle => {
            circle.addEventListener("click", () => {
                document.querySelector(".color-circle.active")?.classList.remove("active");
                circle.classList.add("active");
            });
        });
    }

    if (addToCartBtn) {
        addToCartBtn.addEventListener("click", () => {
            alert("Smart Watch Pro X1 has been added to your cart!");
        });
    }

    if (buyNowBtn) {
        buyNowBtn.addEventListener("click", () => {
            alert("Proceeding to checkout for Smart Watch Pro X1!");
        });
    }

    if (wishlistBtn) {
        wishlistBtn.addEventListener("click", (e) => {
            e.preventDefault();
            wishlistBtn.classList.toggle("selected");
            alert("Wishlist updated!");
        });
    }
});