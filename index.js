let cartData = [];

// Triggers immediately when DOM loading sequence completes successfully
document.addEventListener('DOMContentLoaded', () => {
    setDynamicDate();
    toggleEmptyState();
});

// Auto changes date daily matching localized system configurations automatically
function setDynamicDate() {
    const today = new Date();
    const options = { year: 'numeric', month: '2-digit', day: '2-digit' };
    
    // Renders custom template matching DD/MM/YYYY local system preferences
    document.getElementById('current-date').innerText = today.toLocaleDateString('en-GB', options);
}

// Logic workflow computing user insertion action items
document.getElementById('add-item-btn').addEventListener('click', () => {
    const nameInput = document.getElementById('item-name');
    const priceInput = document.getElementById('item-price');
    const qtyInput = document.getElementById('item-qty');

    const name = nameInput.value.trim();
    const price = parseFloat(priceInput.value);
    const qty = parseInt(qtyInput.value);

    // Dynamic field conditional validation
    if (!name || isNaN(price) || price <= 0 || isNaN(qty) || qty <= 0) {
        alert("Please provide proper item details (Valid Name, Price & Quantity)!");
        return;
    }

    const total = price * qty;

    // Save tracking structures object instantiation
    cartData.push({ id: Date.now(), name, price, qty, total });

    // Instantly resets fields view back to original base configuration states
    nameInput.value = '';
    priceInput.value = '';
    qtyInput.value = '1';

    refreshInvoiceRender();
});

// Updates structural layout elements instantly mirroring mutations
function refreshInvoiceRender() {
    const tbody = document.getElementById('invoice-rows');
    tbody.innerHTML = ''; 

    let subtotal = 0;

    cartData.forEach(item => {
        subtotal += item.total;

        const row = document.createElement('tr');
        row.innerHTML = `
            <td><b>${item.name}</b></td>
            <td class="text-right">Rs. ${item.price.toLocaleString()}</td>
            <td class="text-center">${item.qty}</td>
            <td class="text-right"><b>Rs. ${item.total.toLocaleString()}</b></td>
            <td class="text-center no-print">
                <button class="btn-delete-row" onclick="removeItemRow(${item.id})">✕ Remove</button>
            </td>
        `;
        tbody.appendChild(row);
    });

    // Summary calculations logic sequences execution
    const tax = subtotal * 0.05; // 5% Standard Sales Tax
    const grandTotal = subtotal + tax;

    // Maps results fields safely onto matching inner UI elements text channels
    document.getElementById('bill-subtotal').innerText = `Rs. ${Math.round(subtotal).toLocaleString()}`;
    document.getElementById('bill-tax').innerText = `Rs. ${Math.round(tax).toLocaleString()}`;
    document.getElementById('bill-total').innerText = `Rs. ${Math.round(grandTotal).toLocaleString()}`;

    toggleEmptyState();
}

// Drops rows instantly by ID from global registry array objects lists
function removeItemRow(id) {
    cartData = cartData.filter(item => item.id !== id);
    refreshInvoiceRender();
}

// Handles switching state presentation layers based on records counts
function toggleEmptyState() {
    const emptyState = document.getElementById('empty-state');
    if (cartData.length === 0) {
        emptyState.style.display = 'block';
    } else {
        emptyState.style.display = 'none';
    }
}

// Standard data cleanup event binding
document.getElementById('clear-btn').addEventListener('click', () => {
    cartData = [];
    refreshInvoiceRender();
});

// Triggers native printing pipeline layouts smoothly
document.getElementById('print-btn').addEventListener('click', () => {
    if (cartData.length === 0) {
        alert("Your invoice is currently empty. Add at least one item to print!");
        return;
    }
    window.print();
});