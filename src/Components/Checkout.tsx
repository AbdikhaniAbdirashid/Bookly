import { useCart } from "../Context/CartContext";
import { Link } from "react-router-dom";

export default function Checkout() {
  const { cart, removeFromCart, clearCart, totalPrice } = useCart();

  const handlePay = () => {
    alert("Tack för ditt köp!");
    clearCart();
  };

  return (
    <div>
      <h1>Din kassa</h1>

      {cart.length === 0 ? (
        <>
          <p>Din kassa är tom</p>
          <Link to="/books">Gå till böcker</Link>
        </>
      ) : (
        <>
          <ul>
            {cart.map((item) => (
              <li key={item.id}>
                {item.title} – {item.price} kr
                <button onClick={() => removeFromCart(item.id)}>Ta bort</button>
              </li>
            ))}
          </ul>

          <p><strong>Total: {totalPrice} kr</strong></p>

          <button onClick={handlePay}>Betala</button>
          <button onClick={clearCart}>Töm kassan</button>
        </>
      )}
    </div>
  );
}
