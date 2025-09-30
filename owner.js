document.addEventListener('DOMContentLoaded', () => {
    const passwordPrompt = document.getElementById('password-prompt');
    const passwordInput = document.getElementById('password-input');
    const passwordSubmit = document.getElementById('password-submit');
    const ownerContainer = document.querySelector('.owner-container');

    // WARNING: This is not a secure way to handle passwords. This is for demonstration purposes only.
    const password = 'password';

    passwordSubmit.addEventListener('click', () => {
        if (passwordInput.value === password) {
            passwordPrompt.style.display = 'none';
            ownerContainer.style.display = 'block';
        } else {
            alert('Incorrect password');
            passwordInput.value = '';
        }
    });

    const ordersTabBtn = document.getElementById('orders-tab-btn');
    const menuTabBtn = document.getElementById('menu-tab-btn');
    const ordersTab = document.getElementById('orders-tab');
    const menuTab = document.getElementById('menu-tab');
    const ordersList = document.getElementById('orders-list');
    const addMenuItemForm = document.getElementById('add-menu-item-form');
    const menuManagementList = document.getElementById('menu-management-list');
    const startTimeInput = document.getElementById('start-time');
    const endTimeInput = document.getElementById('end-time');
    const startAmPmSelect = document.getElementById('start-ampm');
    const endAmPmSelect = document.getElementById('end-ampm');
    const saveTimingBtn = document.getElementById('save-timing-btn');

    let orders = [];
    let foodData = []; // This will be the main menu data

    // --- Local Storage Functions ---
    function loadOrders() {
        const storedOrders = localStorage.getItem('orders');
        if (storedOrders) {
            orders = JSON.parse(storedOrders);
        }
    }

    function saveOrders() {
        localStorage.setItem('orders', JSON.stringify(orders));
    }

    function loadFoodData() {
        const storedFoodData = localStorage.getItem('foodData');
        if (storedFoodData) {
            foodData = JSON.parse(storedFoodData);
        } else {
            // If no foodData in localStorage, use initial data from script.js (or define here)
            // For now, let's assume script.js initializes it and we'll manage it here.
            // In a real app, this would come from a backend.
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

    function saveFoodData() {
        localStorage.setItem('foodData', JSON.stringify(foodData));
    }

    function saveTiming() {
        localStorage.setItem('orderTiming', JSON.stringify({ 
            start: startTimeInput.value, 
            startAmPm: startAmPmSelect.value, 
            end: endTimeInput.value, 
            endAmPm: endAmPmSelect.value 
        }));
    }

    function loadTiming() {
        const timing = JSON.parse(localStorage.getItem('orderTiming'));
        if (timing) {
            startTimeInput.value = timing.start;
            startAmPmSelect.value = timing.startAmPm;
            endTimeInput.value = timing.end;
            endAmPmSelect.value = timing.endAmPm;
        }
    }

    // --- Render Functions ---
    function renderOrders() {
        if (orders.length === 0) {
            ordersList.innerHTML = '<p>No orders yet.</p>';
            return;
        }

        ordersList.innerHTML = orders.filter(order => order.status !== 'Completed' && order.status !== 'Cancelled').map(order => `
            <div class="order-card" data-id="${order.id}">
                <h3>Order #${order.id} - ${order.customer.name}</h3>
                <p>Email: ${order.customer.email}</p>
                <p>Address: ${order.customer.address}</p>
                <p>Total: $${order.total.toFixed(2)}</p>
                <p>Time: ${new Date(order.timestamp).toLocaleString()}</p>
                <div class="order-items-list">
                    <h4>Items:</h4>
                    <ul>
                        ${order.items.map(item => `
                            <li>${item.item.name} x ${item.quantity} ($${(item.item.price * item.quantity).toFixed(2)})</li>
                        `).join('')}
                    </ul>
                </div>
                <div class="order-status">
                    Status:
                    <select data-order-id="${order.id}">
                        <option value="Pending" ${order.status === 'Pending' ? 'selected' : ''}>Pending</option>
                        <option value="Preparing" ${order.status === 'Preparing' ? 'selected' : ''}>Preparing</option>
                        <option value="Completed" ${order.status === 'Completed' ? 'selected' : ''}>Completed</option>
                        <option value="Cancelled" ${order.status === 'Cancelled' ? 'selected' : ''}>Cancelled</option>
                    </select>
                    <button class="update-status-btn" data-order-id="${order.id}">Update</button>
                </div>
            </div>
        `).join('');
    }

    function renderMenuManagement() {
        if (foodData.length === 0) {
            menuManagementList.innerHTML = '<p>No menu items yet. Add some above!</p>';
            return;
        }

        menuManagementList.innerHTML = foodData.map(item => `
            <div class="menu-management-item" data-id="${item.id}">
                <img src="${item.image}" alt="${item.name}">
                <div class="menu-management-item-info">
                    <h4>${item.name}</h4>
                    <p>$${item.price.toFixed(2)}</p>
                </div>
                <div class="menu-management-item-actions">
                    <button class="edit-menu-item-btn" data-id="${item.id}">Edit</button>
                    <button class="delete-menu-item-btn" data-id="${item.id}">Delete</button>
                </div>
            </div>
        `).join('');
    }

    // --- Event Handlers ---
    ordersTabBtn.addEventListener('click', () => {
        ordersTab.classList.add('active');
        menuTab.classList.remove('active');
        ordersTabBtn.classList.add('active');
        menuTabBtn.classList.remove('active');
        renderOrders();
    });

    menuTabBtn.addEventListener('click', () => {
        menuTab.classList.add('active');
        ordersTab.classList.remove('active');
        menuTabBtn.classList.add('active');
        menuTabBtn.classList.remove('active');
        renderMenuManagement();
    });

    saveTimingBtn.addEventListener('click', () => {
        saveTiming();
        alert('Timing settings saved!');
    });

    ordersList.addEventListener('click', e => {
        if (e.target.classList.contains('update-status-btn')) {
            const orderId = parseInt(e.target.dataset.orderId);
            const selectElement = e.target.previousElementSibling;
            const newStatus = selectElement.value;
            
            const orderIndex = orders.findIndex(order => order.id === orderId);
            if (orderIndex !== -1) {
                orders[orderIndex].status = newStatus;
                saveOrders();
                renderOrders(); // Re-render to show updated status
            }
        }
    });

    addMenuItemForm.addEventListener('submit', e => {
        e.preventDefault();
        const name = document.getElementById('item-name').value;
        const price = parseFloat(document.getElementById('item-price').value);
        const image = document.getElementById('item-image').value;

        const newItem = {
            id: foodData.length > 0 ? Math.max(...foodData.map(item => item.id)) + 1 : 1,
            name,
            price,
            image
        };

        foodData.push(newItem);
        saveFoodData();
        renderMenuManagement();
        addMenuItemForm.reset();
        // Also update the foodData in script.js if it's still using its own copy
        // For a real app, this would trigger a refresh or event for the user interface
    });

    menuManagementList.addEventListener('click', e => {
        if (e.target.classList.contains('delete-menu-item-btn')) {
            const itemId = parseInt(e.target.dataset.id);
            foodData = foodData.filter(item => item.id !== itemId);
            saveFoodData();
            renderMenuManagement();
            // Also update the foodData in script.js if it's still using its own copy
        }
        if (e.target.classList.contains('edit-menu-item-btn')) {
            const itemId = parseInt(e.target.dataset.id);
            const itemToEdit = foodData.find(item => item.id === itemId);
            if (itemToEdit) {
                document.getElementById('edit-item-id').value = itemToEdit.id;
                document.getElementById('edit-item-name').value = itemToEdit.name;
                document.getElementById('edit-item-price').value = itemToEdit.price;
                document.getElementById('edit-item-image').value = itemToEdit.image;
                document.getElementById('edit-item-modal').style.display = 'block';
            }
        }
    });

    // --- Initialization ---
    loadOrders();
    loadFoodData();
    renderOrders(); // Render orders by default on load

    const editItemModal = document.getElementById('edit-item-modal');
    const editItemForm = document.getElementById('edit-item-form');
    const closeButton = document.querySelector('.close-button');

    editItemForm.addEventListener('submit', e => {
        e.preventDefault();
        const itemId = parseInt(document.getElementById('edit-item-id').value);
        const name = document.getElementById('edit-item-name').value;
        const price = parseFloat(document.getElementById('edit-item-price').value);
        const image = document.getElementById('edit-item-image').value;

        const itemIndex = foodData.findIndex(item => item.id === itemId);
        if (itemIndex !== -1) {
            foodData[itemIndex] = { id: itemId, name, price, image };
            saveFoodData();
            renderMenuManagement();
            editItemModal.style.display = 'none';
        }
    });

    closeButton.addEventListener('click', () => {
        editItemModal.style.display = 'none';
    });

    window.addEventListener('click', e => {
        if (e.target == editItemModal) {
            editItemModal.style.display = 'none';
        }
    });

    // --- Real-time Order Updates ---
    window.addEventListener('storage', (e) => {
        if (e.key === 'orders') {
            loadOrders();
            renderOrders();
        }
    });
});