function addToCart(id, name, icon, price) {
    let cart = JSON.parse(sessionStorage.getItem('shoppingCart')) || [];

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: id,
            name: name,
            icon: icon,
            price: price,
            quantity: 1
        });
    }

    sessionStorage.setItem('shoppingCart', JSON.stringify(cart));

    updateCartCount();
    updateSessionStorageDisplay();

    alert(`✅ ${name} added to cart!`);
}

function updateCartCount() {
    const cart = JSON.parse(sessionStorage.getItem('shoppingCart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const countElement = document.getElementById('cartCount');
    if (countElement) {
        countElement.textContent = totalItems;
    }
}

function openCartModal() {
    const cart = JSON.parse(sessionStorage.getItem('shoppingCart')) || [];
    const container = document.getElementById('cartItemsContainer');

    if (cart.length === 0) {
        container.innerHTML = '<div class="empty-cart-message">Your cart is empty 🛒</div>';
    } else {
        let html = '';
        let total = 0;

        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;

            html += `
                <div class="cart-item">
                    <div class="cart-item-info">
                        <div class="cart-item-icon">${item.icon}</div>
                        <div class="cart-item-details">
                            <h4>${item.name}</h4>
                            <p>Quantity: ${item.quantity} x $${item.price.toFixed(2)}</p>
                        </div>
                    </div>
                    <div class="cart-item-price">$${itemTotal.toFixed(2)}</div>
                </div>
            `;
        });

        html += `
            <div class="cart-item" style="background-color: #f9f9f9; font-weight: bold;">
                <div>Total:</div>
                <div>$${total.toFixed(2)}</div>
            </div>
        `;

        container.innerHTML = html;
    }

    document.getElementById('cartModal').style.display = 'block';
}

function closeCartModal() {
    document.getElementById('cartModal').style.display = 'none';
}

function clearCart() {
    sessionStorage.removeItem('shoppingCart');
    updateCartCount();
    updateSessionStorageDisplay();
    closeCartModal();
    alert('Cart cleared.');
}

function processOrder() {
    const cart = JSON.parse(sessionStorage.getItem('shoppingCart')) || [];

    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    const orders = JSON.parse(localStorage.getItem('orderHistory')) || [];
    orders.push({
        date: new Date().toLocaleString(),
        items: cart,
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
    });
    localStorage.setItem('orderHistory', JSON.stringify(orders));

    sessionStorage.removeItem('shoppingCart');
    updateCartCount();
    updateSessionStorageDisplay();
    closeCartModal();

    alert('Thank you for your order! 🎉');
}

function updateSessionStorageDisplay() {
    const cart = JSON.parse(sessionStorage.getItem('shoppingCart')) || [];
    const display = document.getElementById('sessionStorageDisplay');

    if (display) {
        if (cart.length === 0) {
            display.textContent = 'Cart is empty';
        } else {
            display.textContent = JSON.stringify(cart, null, 2);
        }
    }
}

document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    updateSessionStorageDisplay();
});
