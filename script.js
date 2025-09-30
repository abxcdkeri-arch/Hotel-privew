document.addEventListener('DOMContentLoaded', () => {
    const menu = document.getElementById('menu');
    const cartItemsContainer = document.getElementById('cart-items');
    const totalPriceElement = document.getElementById('total-price');
    const cartIcon = document.getElementById('cart-icon');
    const closeCartButton = document.getElementById('close-cart');
    const body = document.body;
    const cartCountElement = document.getElementById('cart-count');
    const checkoutForm = document.getElementById('checkout-form'); // New: Get checkout form

    let cart = []; // Cart will now store { item: foodItem, quantity: number }
    let foodData = []; // Initialize as empty, will load from localStorage
    let orders = []; // New: To store placed orders

    // --- Local Storage Functions ---
    function saveCart() {
        localStorage.setItem('cart', JSON.stringify(cart));
    }

    function loadCart() {
        const storedCart = localStorage.getItem('cart');
        if (storedCart) {
            cart = JSON.parse(storedCart);
        }
    }

    function saveFoodData() {
        localStorage.setItem('foodData', JSON.stringify(foodData));
    }

    function loadFoodData() {
        const storedFoodData = localStorage.getItem('foodData');
        if (storedFoodData) {
            foodData = JSON.parse(storedFoodData);
        } else {
            // Initial food data if nothing in localStorage
            foodData = [
                { id: 1, name: 'Margherita Pizza', price: 12.99, image: 'https://picsum.photos/id/515/400/300' },
                { id: 2, name: 'Classic Burger', price: 9.99, image: 'https://picsum.photos/id/516/400/300' },
                { id: 3, name: 'Spaghetti Carbonara', price: 14.50, image: 'https://picsum.photos/id/517/400/300' },
                { id: 4, name: 'Caesar Salad', price: 8.75, image: 'https://picsum.photos/id/518/400/300' },
                { id: 5, name: 'Sushi Platter', price: 22.00, image: 'https://picsum.photos/id/519/400/300' },
                { id: 6, name: 'Chicken Tikka Masala', price: 15.99, image: 'https://picsum.photos/id/520/400/300' },
                { id: 7, name: 'Ramen Bowl', price: 13.50, image: 'https://picsum.photos/id/521/400/300' },
                { id: 8, name: 'Tacos Al Pastor', price: 11.25, image: 'https://picsum.photos/id/522/400/300' },
                { id: 9, name: 'Fish and Chips', price: 16.00, image: 'https://picsum.photos/id/523/400/300' },
                { id: 10, name: 'Falafel Wrap', price: 7.99, image: 'https://picsum.photos/id/524/400/300' },
                { id: 11, name: 'Pho Soup', price: 12.00, image: 'https://picsum.photos/id/525/400/300' },
                { id: 12, name: 'Steak Frites', price: 25.50, image: 'https://picsum.photos/id/526/400/300' },
                { id: 13, name: 'Pad Thai', price: 14.00, image: 'https://picsum.photos/id/527/400/300' },
                { id: 14, name: 'Miso Soup', price: 4.50, image: 'https://picsum.photos/id/528/400/300' },
                { id: 15, name: 'Gyoza Dumplings', price: 6.99, image: 'https://picsum.photos/id/529/400/300' },
                { id: 16, name: 'BBQ Ribs', price: 18.75, image: 'https://picsum.photos/id/530/400/300' },
                { id: 17, name: 'Lasagna', price: 13.99, image: 'https://picsum.photos/id/531/400/300' },
                { id: 18, name: 'Chocolate Lava Cake', price: 7.50, image: 'https://picsum.photos/id/532/400/300' },
                { id: 19, name: 'Cheesecake', price: 6.50, image: 'https://picsum.photos/id/533/400/300' },
                { id: 20, name: 'Apple Pie', price: 5.99, image: 'https://picsum.photos/id/534/400/300' },
                { id: 21, name: 'Veggie Burger', price: 10.50, image: 'https://picsum.photos/id/535/400/300' },
                { id: 22, name: 'Mushroom Risotto', price: 16.50, image: 'https://picsum.photos/id/536/400/300' },
                { id: 23, name: 'Greek Salad', price: 9.25, image: 'https://picsum.photos/id/537/400/300' },
                { id: 24, name: 'Clam Chowder', price: 8.00, image: 'https://picsum.photos/id/538/400/300' },
                { id: 25, name: 'Lobster Roll', price: 24.00, image: 'https://picsum.photos/id/539/400/300' },
                { id: 26, name: 'Peking Duck', price: 29.99, image: 'https://picsum.photos/id/540/400/300' },
                { id: 27, name: 'Tom Yum Soup', price: 9.50, image: 'https://picsum.photos/id/541/400/300' },
                { id: 28, name: 'Green Curry', price: 14.75, image: 'https://picsum.photos/id/542/400/300' },
                { id: 29, name: 'Beef Wellington', price: 32.00, image: 'https://picsum.photos/id/543/400/300' },
                { id: 30, name: 'Mac and Cheese', price: 10.00, image: 'https://picsum.photos/id/544/400/300' },
                { id: 31, name: 'Pancakes', price: 8.50, image: 'https://picsum.photos/id/545/400/300' },
                { id: 32, name: 'Waffles', price: 8.50, image: 'https://picsum.photos/id/546/400/300' },
                { id: 33, name: 'French Toast', price: 8.50, image: 'https://picsum.photos/id/547/400/300' },
                { id: 34, name: 'Eggs Benedict', price: 11.50, image: 'https://picsum.photos/id/548/400/300' },
                { id: 35, name: 'Avocado Toast', price: 9.00, image: 'https://picsum.photos/id/549/400/300' },
                { id: 36, name: 'Croissant', price: 3.50, image: 'https://picsum.photos/id/550/400/300' },
                { id: 37, name: 'Cinnamon Roll', price: 4.50, image: 'https://picsum.photos/id/551/400/300' },
                { id: 38, name: 'Iced Coffee', price: 4.00, image: 'https://picsum.photos/id/552/400/300' },
                { id: 39, name: 'Hot Chocolate', price: 4.50, image: 'https://picsum.photos/id/553/400/300' },
                { id: 40, name: 'Milkshake', price: 6.00, image: 'https://picsum.photos/id/554/400/300' },
                { id: 41, name: 'Fruit Smoothie', price: 6.50, image: 'https://picsum.photos/id/555/400/300' },
                { id: 42, name: 'Onion Rings', price: 5.50, image: 'https://picsum.photos/id/556/400/300' },
                { id: 43, name: 'French Fries', price: 4.50, image: 'https://picsum.photos/id/557/400/300' },
                { id: 44, name: 'Mozzarella Sticks', price: 7.00, image: 'https://picsum.photos/id/558/400/300' },
                { id: 45, name: 'Garlic Bread', price: 4.00, image: 'https://picsum.photos/id/559/400/300' },
            ];
            saveFoodData(); // Save initial data to localStorage
        }
    }

    function saveOrders() { // New: Save orders to localStorage
        localStorage.setItem('orders', JSON.stringify(orders));
    }

    function loadOrders() { // New: Load orders from localStorage
        const storedOrders = localStorage.getItem('orders');
        if (storedOrders) {
            orders = JSON.parse(storedOrders);
        }
    }

    function updateCartCount() {
        const totalItems = cart.reduce((sum, cartItem) => sum + cartItem.quantity, 0);
        cartCountElement.textContent = totalItems;
    }

    function renderMenu() {
        menu.innerHTML = foodData.map(item => `
            <div class="food-item" data-id="${item.id}">
                <img src="${item.image}" alt="${item.name}">
                <div class="food-item-content">
                    <h3>${item.name}</h3>
                    <p class="price">$${item.price.toFixed(2)}</p>
                    <button class="add-to-cart">Add to Cart</button>
                </div>
            </div>
        `).join('');
    }

    function renderCart() {
        cartItemsContainer.innerHTML = cart.map(cartItem => `
            <div class="cart-item" data-id="${cartItem.item.id}">
                <img src="${cartItem.item.image}" alt="${cartItem.item.name}">
                <div class="cart-item-info">
                    <h4>${cartItem.item.name}</h4>
                    <p>$${cartItem.item.price.toFixed(2)} x ${cartItem.quantity}</p>
                    <div class="cart-item-controls">
                        <button class="quantity-btn" data-action="decrement">-</button>
                        <span>${cartItem.quantity}</span>
                        <button class="quantity-btn" data-action="increment">+</button>
                        <button class="remove-item">Remove</button>
                    </div>
                </div>
            </div>
        `).join('');

        const total = cart.reduce((sum, cartItem) => sum + (cartItem.item.price * cartItem.quantity), 0);
        totalPriceElement.textContent = total.toFixed(2);
        updateCartCount();
        saveCart();
    }

    function addToCart(id) {
        const existingCartItem = cart.find(cartItem => cartItem.item.id === id);
        if (existingCartItem) {
            existingCartItem.quantity++;
        } else {
            const item = foodData.find(i => i.id === id);
            if (item) {
                cart.push({ item: item, quantity: 1 });
            }
        }
        renderCart();
        body.classList.add('cart-open');
    }

    function updateQuantity(id, action) {
        const cartItem = cart.find(item => item.item.id === id);
        if (cartItem) {
            if (action === 'increment') {
                cartItem.quantity++;
            } else if (action === 'decrement') {
                cartItem.quantity--;
                if (cartItem.quantity <= 0) {
                    removeItem(id);
                    return;
                }
            }
            renderCart();
        }
    }

    function removeItem(id) {
        cart = cart.filter(cartItem => cartItem.item.id !== id);
        renderCart();
    }

    menu.addEventListener('click', e => {
        if (e.target.classList.contains('add-to-cart')) {
            const id = parseInt(e.target.closest('.food-item').dataset.id);
            addToCart(id);
        }
    });
    
    cartItemsContainer.addEventListener('click', e => {
        if (e.target.classList.contains('quantity-btn')) {
            const id = parseInt(e.target.closest('.cart-item').dataset.id);
            const action = e.target.dataset.action;
            updateQuantity(id, action);
        } else if (e.target.classList.contains('remove-item')) {
            const id = parseInt(e.target.closest('.cart-item').dataset.id);
            removeItem(id);
        }
    });

    cartIcon.addEventListener('click', () => {
        body.classList.toggle('cart-open');
    });

    closeCartButton.addEventListener('click', () => {
        body.classList.remove('cart-open');
    });

    // New: Handle checkout form submission directly in script.js
    checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();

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
            total: parseFloat(totalPriceElement.textContent),
            status: 'Pending', // Initial status
            timestamp: new Date().toISOString()
        };

        orders.push(order);
        saveOrders(); // Save updated orders

        // Clear the cart
        cart = [];
        saveCart(); // Save empty cart
        renderCart(); // Re-render cart to show it's empty

        alert('Order placed successfully! Thank you for your purchase.');
        body.classList.remove('cart-open'); // Close cart after order
        checkoutForm.reset(); // Clear form fields
    });

    loadCart();
    loadFoodData(); // Load food data at startup
    loadOrders(); // New: Load orders at startup
    renderMenu();
    renderCart(); // Render cart initially after loading
});