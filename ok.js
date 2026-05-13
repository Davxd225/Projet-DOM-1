// ===== SELECT ELEMENTS =====

const plusBtns = document.querySelectorAll(".fa-plus-circle");
const minusBtns = document.querySelectorAll(".fa-minus-circle");
const trashBtns = document.querySelectorAll(".fa-trash-alt");
const heartBtns = document.querySelectorAll(".fa-heart");
const total = document.querySelector(".total");

// ===== UPDATE TOTAL FUNCTION =====

function updateTotal() {

    let sum = 0;

    const products = document.querySelectorAll(".card");

    products.forEach((product) => {

        const unitPrice = parseInt(
            product.querySelector(".unit-price").innerText
        );

        const quantity = parseInt(
            product.querySelector(".quantity").innerText
        );

        sum += unitPrice * quantity;

    });

    total.innerText = sum + " $";
}

// ===== PLUS BUTTON =====

plusBtns.forEach((btn) => {

    btn.addEventListener("click", () => {

        const quantitySpan =
            btn.nextElementSibling;

        let quantity =
            parseInt(quantitySpan.innerText);

        quantity++;

        quantitySpan.innerText = quantity;

        updateTotal();

    });

});

// ===== MINUS BUTTON =====

minusBtns.forEach((btn) => {

    btn.addEventListener("click", () => {

        const quantitySpan =
            btn.previousElementSibling;

        let quantity =
            parseInt(quantitySpan.innerText);

        if(quantity > 0){

            quantity--;

            quantitySpan.innerText = quantity;

            updateTotal();

        }

    });

});

// ===== DELETE PRODUCT =====

trashBtns.forEach((btn) => {

    btn.addEventListener("click", () => {

        btn.closest(".card-body").remove();

        updateTotal();

    });

});

// ===== LIKE PRODUCT =====

heartBtns.forEach((btn) => {

    btn.addEventListener("click", () => {

        if(btn.style.color === "red"){

            btn.style.color = "black";

        }else{

            btn.style.color = "red";

        }

    });

});

// ===== INITIAL TOTAL =====

updateTotal();