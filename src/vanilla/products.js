const API = 'https://fakestoreapi.com/products';
const container = document.getElementById('product-list');

fetch(API)
    .then(res => res.json())
    .then(data => renderProducts(data))
    .catch(err => {
        console.error('Failed to load products', err);
        container.innerHTML = '<p>Failed to load products</p>';
    });

function renderProducts(products) {
    container.innerHTML = products.map(p => `
    <div class="product-card">
        <img src="${p.image}" alt="${p.title}" />
        <h4>${p.title}</h4>
        <p>$${p.price}</p>
        <button 
            class="add-to-cart"
            data-id="${p.id}"
            data-title="${p.title}"
            data-price="${p.price}"
        >
            Add to cart
        </button>
    </div>
    `).join('');

    bindAddToCart();
}

function bindAddToCart() {
    const buttons = document.querySelectorAll('.add-to-cart');

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            const product = {
                id: Number(btn.dataset.id),
                title: btn.dataset.title,
                price: Number(btn.dataset.price)
            };

            // 🔥 отправляем событие в React
            window.dispatchEvent(
                new CustomEvent('add-to-cart', {
                    detail: product
                })
            );
        });
    });
}
