import { useEffect, useState } from "react";
import CartList from "./CartList";

export default function Cart() {
    const [items, setItems] = useState([]);

    // загрузка из localStorage
    useEffect(() => {
        const saved = localStorage.getItem("cart");
        if (saved) setItems(JSON.parse(saved));
    }, []);

    // сохранение в localStorage
    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(items));
    }, [items]);

    // слушаем добавление из Vanilla JS
    useEffect(() => {
        const handler = (e) => {
            const product = e.detail;

            setItems(prev => {
                const existing = prev.find(i => i.id === product.id);

                if (existing) {
                    return prev.map(i =>
                        i.id === product.id
                            ? { ...i, qty: i.qty + 1 }
                            : i
                    );
                }

                return [...prev, { ...product, qty: 1 }];
            });
        };

        window.addEventListener("add-to-cart", handler);
        return () => window.removeEventListener("add-to-cart", handler);
    }, []);

    const total = items.reduce(
        (sum, i) => sum + i.price * i.qty,
        0
    );

    return (
        <>
            <CartList items={items} setItems={setItems} />
            <p>Total: ${total.toFixed(2)}</p>
        </>
    );
}
