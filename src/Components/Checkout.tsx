import { useCart } from "../Context/CartContext";

export default function Checkout() {
  const { cart, removeFromCart, clearCart, totalPrice } = useCart();

  return (
    <div>
      <h1>Din kassa</h1>
      {cart.length === 0 ? (
        <p>Din kassa är tom</p>
      ) : (
        <>
          <ul>
            {cart.map((item) => (
              <li key={item.id}>
                {item.title} - {item.price} kr
                <button onClick={() => removeFromCart(item.id)}>Ta bort</button>
              </li>
            ))}
          </ul>
          <p>Total: {totalPrice} kr</p>
          <button onClick={clearCart}>Töm kassan</button>
        </>
      )}
    </div>
  );
}
