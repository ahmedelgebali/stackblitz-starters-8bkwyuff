function saveCustomOrder() {
    const name = document.getElementById('orderName').value;
    const email = document.getElementById('orderEmail').value;
    const phone = document.getElementById('orderPhone').value;
    const details = document.getElementById('orderDetails').value;
    const date = document.getElementById('orderDate').value;
    const instructions = document.getElementById('orderInstructions').value;

    if (!name || !email || !details) {
        alert('Please fill in all required fields.');
        return;
    }

    const order = {
        name: name,
        email: email,
        phone: phone,
        details: details,
        date: date,
        instructions: instructions,
        submittedAt: new Date().toLocaleString()
    };

    const orders = JSON.parse(localStorage.getItem('customOrders')) || [];
    orders.push(order);
    localStorage.setItem('customOrders', JSON.stringify(orders));

    updateLocalStorageDisplay();

    alert('Custom order submitted successfully!');
    document.getElementById('customOrderForm').reset();
}

function loadLastOrder() {
    const orders = JSON.parse(localStorage.getItem('customOrders')) || [];

    if (orders.length === 0) {
        alert('No saved orders found.');
        return;
    }

    const lastOrder = orders[orders.length - 1];

    document.getElementById('orderName').value = lastOrder.name || '';
    document.getElementById('orderEmail').value = lastOrder.email || '';
    document.getElementById('orderPhone').value = lastOrder.phone || '';
    document.getElementById('orderDetails').value = lastOrder.details || '';
    document.getElementById('orderDate').value = lastOrder.date || '';
    document.getElementById('orderInstructions').value = lastOrder.instructions || '';

    alert('Last order loaded!');
}

function updateLocalStorageDisplay() {
    const orders = JSON.parse(localStorage.getItem('customOrders')) || [];
    const display = document.getElementById('localStorageDisplay');

    if (display) {
        if (orders.length === 0) {
            display.textContent = 'No saved orders';
        } else {
            display.textContent = JSON.stringify(orders, null, 2);
        }
    }
}

document.addEventListener('DOMContentLoaded', function() {
    updateLocalStorageDisplay();
});
