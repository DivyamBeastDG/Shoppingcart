document.addEventListener('DOMContentLoaded', () => {

    const products = [
        { id: 1, name: 'Wireless Noise-Cancelling Headphones', price: 249.99, imageUrl: 'https://placehold.co/400x400/3498db/ffffff?text=Headphones', rating: 4.5, category: 'Electronics' },
        { id: 2, name: 'Smart Fitness Watch', price: 199.99, imageUrl: 'https://placehold.co/400x400/2ecc71/ffffff?text=Smartwatch', rating: 4.8, category: 'Electronics' },
        { id: 3, name: 'Professional DSLR Camera', price: 899.99, imageUrl: 'https://placehold.co/400x400/e74c3c/ffffff?text=Camera', rating: 4.9, category: 'Electronics' },
        { id: 4, name: 'Ergonomic Office Chair', price: 349.99, imageUrl: 'https://placehold.co/400x400/9b59b6/ffffff?text=Chair', rating: 4.7, category: 'Furniture' },
        { id: 5, name: 'Organic Cotton T-Shirt', price: 29.99, imageUrl: 'https://placehold.co/400x400/f1c40f/000000?text=T-Shirt', rating: 4.6, category: 'Sports' },
        { id: 6, name: 'Gourmet Coffee Bean Blend', price: 19.99, imageUrl: 'https://placehold.co/400x400/e67e22/ffffff?text=Coffee', rating: 4.9, category: 'Groceries' },
        { id: 7, name: 'Portable Bluetooth Speaker', price: 79.99, imageUrl: 'https://placehold.co/400x400/1abc9c/ffffff?text=Speaker', rating: 4.4, category: 'Electronics' },
        { id: 8, name: 'Yoga Mat and Block Set', price: 49.99, imageUrl: 'https://placehold.co/400x400/34495e/ffffff?text=Yoga+Set', rating: 4.8, category: 'Sports' },
    ];
    
    let cart = JSON.parse(sessionStorage.getItem('shoppingCart')) || [];

    const productGrid = document.getElementById('product-grid');
    const cartContent = document.getElementById('cart-content');
    const cartItemCount = document.getElementById('cart-item-count');
    const cartSubtotal = document.getElementById('cart-subtotal');
    const cartFooter = document.getElementById('cart-footer');
    const clearCartButton = document.getElementById('clear-cart-button');
    const cartOffcanvas = new bootstrap.Offcanvas(document.getElementById('cart-sidebar'));

    

    const saveCart = () => {
    sessionStorage.setItem('shoppingCart', JSON.stringify(cart));
    };

    const createStarRating = (rating) => {
    const fullStars = Math.round(rating); // Round to nearest star
    const emptyStars = 5 - fullStars;
    let starsHTML = '<span class="text-warning">' + '★'.repeat(fullStars) + '</span>';
    starsHTML += '<span class="text-secondary">' + '☆'.repeat(emptyStars) + '</span>';

    return `<div class="d-flex align-items-center"><div class="star-rating">${starsHTML}</div><span class="text-muted small ms-2">${rating.toFixed(1)}</span></div>`;
    };

    const renderProducts = () => {
        productGrid.innerHTML = '';
        products.forEach(product => {
            const productCol = document.createElement('div');
            productCol.className = 'col';
            productCol.innerHTML = `
                <div class="card h-100 product-card shadow-sm">
                    <img src="${product.imageUrl}" class="card-img-top" alt="${product.name}" style="height: 200px; object-fit: cover;" onerror="this.onerror=null;this.src='https://placehold.co/400x400/cccccc/ffffff?text=Image+Not+Found';">
                    <div class="card-body d-flex flex-column">
                        <h5 class="card-title fs-6 fw-semibold text-dark">${product.name}</h5>
                        <p class="card-text text-muted small">${product.category}</p>
                        ${createStarRating(product.rating)}
                        <div class="mt-auto pt-3 d-flex justify-content-between align-items-center">
                            <span class="fs-5 fw-bold text-dark">$${product.price.toFixed(2)}</span>
                            <button data-product-id="${product.id}" class="btn btn-primary btn-sm add-to-cart-btn">Add to Cart</button>
                        </div>
                    </div>
                </div>
            `;
            productGrid.appendChild(productCol);
        });
    };

    const renderCart = () => {
        if (cart.length === 0) {
            cartContent.innerHTML = `
                <div class="text-center p-5 h-100 d-flex flex-column justify-content-center align-items-center">
                    <h5 class="mt-3 fw-semibold">Your cart is empty</h5>
                    <p class="text-muted small">Add items to see them here.</p>
                </div>
            `;
            cartFooter.classList.add('d-none');
        } else {
            cartContent.innerHTML = '';
            cart.forEach(item => {
                const cartItem = document.createElement('div');
                cartItem.className = 'd-flex align-items-center gap-3 p-2 border-bottom';
                cartItem.innerHTML = `
                    <img src="${item.imageUrl}" alt="${item.name}" class="rounded" style="width: 60px; height: 60px; object-fit: cover;" onerror="this.onerror=null;this.src='https://placehold.co/80x80/cccccc/ffffff?text=N/A';">
                    <div class="flex-grow-1">
                        <h6 class="mb-0 fs-6 fw-semibold">${item.name}</h6>
                        <p class="mb-1 text-muted small">$${item.price.toFixed(2)}</p>
                        <div class="d-flex align-items-center">
                            <button data-product-id="${item.id}" class="btn btn-outline-secondary btn-sm py-0 px-2 update-quantity-btn" data-amount="-1">-</button>
                            <span class="mx-2 fw-semibold">${item.quantity}</span>
                            <button data-product-id="${item.id}" class="btn btn-outline-secondary btn-sm py-0 px-2 update-quantity-btn" data-amount="1">+</button>
                        </div>
                    </div>
                    <button data-product-id="${item.id}" class="btn btn-sm text-danger remove-from-cart-btn">X</button>
                `;
                cartContent.appendChild(cartItem);
            });
            cartFooter.classList.remove('d-none');
        }
        updateCartTotals();
    };

    const updateCartTotals = () => {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

        if (totalItems > 0) {
            cartItemCount.textContent = totalItems;
            cartItemCount.classList.remove('d-none');
        } else {
            cartItemCount.classList.add('d-none');
        }
        cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
    };

    const addToCart = (productId) => {
        const existingItem = cart.find(item => item.id === productId);
        if (existingItem) {
            existingItem.quantity++;
        } else {
            const product = products.find(p => p.id === productId);
            cart.push({ ...product, quantity: 1 });
        }
        saveCart();
        renderCart();
        cartOffcanvas.show();
    };

    const updateQuantity = (productId, amount) => {
        const cartItem = cart.find(item => item.id === productId);
        if (cartItem) {
            cartItem.quantity += amount;
            if (cartItem.quantity <= 0) {
                removeFromCart(productId);
            } else {
                saveCart();
                renderCart();
            }
        }
    };
    
    const removeFromCart = (productId) => {
        cart = cart.filter(item => item.id !== productId);
        saveCart();
        renderCart();
    };
    
    const clearCart = () => {
        cart = [];
        saveCart();
        renderCart();
    };
    clearCartButton.addEventListener('click', clearCart);

    document.body.addEventListener('click', (e) => {
        if (e.target.closest('.add-to-cart-btn')) {
            const productId = parseInt(e.target.closest('.add-to-cart-btn').dataset.productId);
            addToCart(productId);
        }
        if (e.target.closest('.remove-from-cart-btn')) {
            const productId = parseInt(e.target.closest('.remove-from-cart-btn').dataset.productId);
            removeFromCart(productId);
        }
        if (e.target.closest('.update-quantity-btn')) {
            const button = e.target.closest('.update-quantity-btn');
            const productId = parseInt(button.dataset.productId);
            const amount = parseInt(button.dataset.amount);
            updateQuantity(productId, amount);
        }
    });

    
    renderProducts();
    renderCart();
});