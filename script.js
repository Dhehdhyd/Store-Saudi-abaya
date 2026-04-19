let count = 0;
const cartCount = document.getElementById('cart-count');
const buttons = document.querySelectorAll('.add-to-cart');

buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        count++;
        cartCount.innerText = count;
        alert("تم إضافة العباية إلى سلة بلو ستور بنجاح!");
    });
});