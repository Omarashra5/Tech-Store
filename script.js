
const counters = document.querySelectorAll('.counter');
const speed = 200; // كل ما الرقم أكبر الحركة أبطأ

counters.forEach(counter => {
    const updateCount = () => {
        const target = +counter.getAttribute('data-target');
        const count = +counter.innerText;

        const increment = Math.ceil(target / speed);

        if (count < target) {
            counter.innerText = count + increment;
            setTimeout(updateCount, 20);
        } else {
            counter.innerText = target.toLocaleString() + (target >= 1000 ? "+" : "%");
        }
    };

    updateCount();
});

    let cart = 0;
    const cartCount = document.getElementById("cartCount");

    // Add to cart
    document.addEventListener("click", function (e) {
        if (e.target.closest(".add-to-cart")) {
            cart++;
            cartCount.innerText = cart;
        }
    });

    // Search iPhone
    const searchIphone = document.getElementById("searchIphone");
    if (searchIphone) {
        searchIphone.addEventListener("keyup", function () {
            let value = this.value.toLowerCase();
            document.querySelectorAll("#iphoneProducts .product").forEach(product => {
                product.style.display =
                    product.innerText.toLowerCase().includes(value) ? "block" : "none";
            });
        });
    }

    // Search Devices
    const searchDevices = document.getElementById("searchDevices");
    if (searchDevices) {
        searchDevices.addEventListener("keyup", function () {
            let value = this.value.toLowerCase();
            document.querySelectorAll("#deviceProducts .product").forEach(product => {
                product.style.display =
                    product.innerText.toLowerCase().includes(value) ? "block" : "none";
            });
        });
    }


