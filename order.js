document.addEventListener('DOMContentLoaded', () => {
    const orderItemsSummary = document.getElementById('order-items-summary');
    const orderTotalPrice = document.getElementById('order-total-price');
    const checkoutForm = document.getElementById('checkout-form');

    let cart = [];
    let orders = [];

    // Load cart from localStorage
    const storedCart = localStorage.getItem('cart');
    if (storedCart) {
        cart = JSON.parse(storedCart);
    }

    // Load existing orders from localStorage
    const storedOrders = localStorage.getItem('orders');
    if (storedOrders) {
        orders = JSON.parse(storedOrders);
    }

    function renderOrderSummary() {
        if (cart.length === 0) {
            orderItemsSummary.innerHTML = '<p>Your cart is empty.</p>';
            orderTotalPrice.textContent = '0.00';
            return;
        }

        orderItemsSummary.innerHTML = cart.map(cartItem => `
            <div class="cart-item">
                <img src="${cartItem.item.image}" alt="${cartItem.item.name}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 5px; margin-right: 10px;">
                <div class="cart-item-info">
                    <h4>${cartItem.item.name}</h4>
                    <p>$${cartItem.item.price.toFixed(2)} x ${cartItem.quantity}</p>
                </div>
            </div>
        `).join('');

        const total = cart.reduce((sum, cartItem) => sum + (cartItem.item.price * cartItem.quantity), 0);
        orderTotalPrice.textContent = total.toFixed(2);
    }

    checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const timing = JSON.parse(localStorage.getItem('orderTiming'));
        if (timing && timing.start && timing.end) {
            const now = new Date();
            const startTime = new Date();
            const endTime = new Date();

            let [startHours, startMinutes] = timing.start.split(':');
            let [endHours, endMinutes] = timing.end.split(':');

            startHours = parseInt(startHours);
            endHours = parseInt(endHours);

            if (timing.startAmPm === 'PM' && startHours < 12) {
                startHours += 12;
            }
            if (timing.startAmPm === 'AM' && startHours === 12) {
                startHours = 0;
            }

            if (timing.endAmPm === 'PM' && endHours < 12) {
                endHours += 12;
            }
            if (timing.endAmPm === 'AM' && endHours === 12) {
                endHours = 0;
            }

            startTime.setHours(startHours, startMinutes, 0, 0);
            endTime.setHours(endHours, endMinutes, 0, 0);

            if (now < startTime || now > endTime) {
                alert('Sorry, we are not accepting orders at this time.');
                return;
            }
        }

        if (cart.length === 0) {
            alert('Your cart is empty. Please add items before placing an order.');
            return;
        }

        const customerDetails = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            address: document.getElementById('address').value,
        };

        const order = {
            id: Date.now(), // Simple unique ID
            customer: customerDetails,
            items: cart,
            total: parseFloat(orderTotalPrice.textContent),
            status: 'Pending', // Initial status
            timestamp: new Date().toISOString()
        };

        orders.push(order);
        localStorage.setItem('orders', JSON.stringify(orders));

        // Clear the cart
        cart = [];
        localStorage.removeItem('cart');

        alert('Order placed successfully! Thank you for your purchase.');
        window.location.href = 'index.html'; // Redirect to home page
    });

    renderOrderSummary();
});