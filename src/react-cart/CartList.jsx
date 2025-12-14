import CartItem from "./CartItem";

export default function CartList({ items, setItems }) {

    const removeItem = (id) => {
        setItems(prev => prev.filter(i => i.id !== id));
    };

    const changeQty = (id, delta) => {
        setItems(prev =>
            prev
                .map(i =>
                    i.id === id
                        ? { ...i, qty: i.qty + delta }
                        : i
                )
                .filter(i => i.qty > 0)
        );
    };

    if (!items.length) {
        return <p>Cart is empty</p>;
    }

    return (
        <div className="cart-list">
            {items.map(item => (
                <CartItem
                    key={item.id}
                    item={item}
                    onRemove={removeItem}
                    onChangeQty={changeQty}
                />
            ))}
        </div>
    );
}
