import { useCart } from "../Context/CartContext";
import { Link } from "react-router-dom";

function Cart() {
    const { cart, removeFromCart, clearCart, totalPrice } = useCart();

    if (cart.length === 0) {
        return <p>Kundvagnen är tom</p>;
    }

    return (
        <div>
            <h1>Kundvagn</h1>

            <ul>
                {cart.map((item) => (
                    <li key={item.id}>
                        {item.title} – {item.price} kr
                        <button onClick={() => removeFromCart(item.id)}>Ta bort</button>
                    </li>
                ))}
            </ul>

            <p>Total: {totalPrice} kr</p>

            <button onClick={clearCart}>Töm kundvagn</button>

            <div style={{ marginTop: "1rem" }}>
                <Link to="/checkout">
                    <button>Gå till kassan</button>
                </Link>
            </div>
        </div>
    );
}

export default Cart;
