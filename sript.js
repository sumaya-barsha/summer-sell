function copyCode() {
    let code = document.getElementById("promoCode").innerText;
    navigator.clipboard.writeText(code);
    alert("Promo code copied: " + code);
}
let total = 0;
let discount = 0;

function addToTotal(amount) {
    total += amount;
    updateDisplay();
}

function applyCoupon() {
    let code = document.getElementById("coupon").value;

    if (code === "SUMMER20" && total >= 200) {
        discount = total * 0.20;
    } else {
        discount = 0;
    }

    updateDisplay();
}

function updateDisplay() {
    document.getElementById("total").innerText = total;
    document.getElementById("discount").innerText = discount.toFixed(0);
    document.getElementById("final").innerText = (total - discount).toFixed(0);
}