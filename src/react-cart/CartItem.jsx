export default function CartItem({ item, onRemove, onChangeQty }) {
    return (
        <div className="cart-item">
            <span className="title">{item.title}</span>

            <div className="qty">
                <button onClick={() => onChangeQty(item.id, -1)}>-</button>
                <span>{item.qty}</span>
                <button onClick={() => onChangeQty(item.id, 1)}>+</button>
            </div>

            <span>${(item.price * item.qty).toFixed(2)}</span>

            <button onClick={() => onRemove(item.id)}>✕</button>
        </div>
    );
}
