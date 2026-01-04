import { useState } from "react";
import { Link } from "react-router-dom";
import { useBooks } from "../hooks/useBooks";
import { useCart } from "../Context/CartContext";

function BookList() {
  const { addToCart } = useCart();

  const [categoris, setCategoris] = useState("Sports & Recreation");
  const [title, setTitle] = useState("");
  const [input, setInput] = useState("");

  const query = title ? title : categoris;
  const { books, loading, error } = useBooks(query);

  const handleInput = () => {
    if (input.trim()) {
      setTitle(input.trim());
      setCategoris("");
    }
  };

  const changeCategory = (cat: string) => {
    setCategoris(cat);
    setTitle("");
    setInput("");
  };

  if (loading) return <h3>loading</h3>;
  if (error) return <p>{error}</p>;

  return (
    <>
      <select value={categoris} onChange={(e) => changeCategory(e.target.value)}>
        <option value="">välj kategori</option>
        <option value="Fantasy">Fantasy</option>
        <option value="Science Fiction">Science fiction</option>
        <option value="Mystery">Deckare</option>
        <option value="Romance">Romantik</option>
        <option value="Horror">Skräck</option>
        <option value="History">Historia</option>
        <option value="Biography & Autobiography">Biografier</option>
        <option value="Self-Help">Självhjälp</option>
        <option value="Children's Books">Barnböcker</option>
        <option value="Sports & Recreation">Sport</option>
      </select>

      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Sök bok"
        onKeyDown={(e) => e.key === "Enter" && handleInput()}
      />

      <button onClick={handleInput}>sök</button>

      {!loading && books.length === 0 && <p>No books found</p>}

      <ul>
        {books.map((item) => {
          const info = item.volumeInfo;
          const price = item.saleInfo;
          const amount = price?.listPrice?.amount;

          return (
            <li key={item.id}>
              <Link to={`/books/${item.id}`}>
                {info.imageLinks?.thumbnail && (
                  <img src={info.imageLinks.thumbnail} alt={info.title ?? "Book"} />
                )}
                <h3>{info.title ?? "Ingen titel"}</h3>
                <p>{info.authors?.join(", ") ?? "Okänd författare"}</p>
                <p>
                  Pris:{" "}
                  {amount
                    ? `${amount} ${price?.listPrice?.currencyCode ?? ""}`
                    : price?.isEbook
                      ? "Gratis (ebook)"
                      : "Ej tillgänglig"}
                </p>
              </Link>

              <button
                onClick={() => {
                  if (!amount) return;
                  addToCart({
                    id: item.id,
                    title: info.title ?? "Ingen titel",
                    price: Number(amount),
                  });
                }}
                disabled={!amount}
              >
                Add to cart
              </button>
            </li>
          );
        })}
      </ul>
    </>
  );
}

export default BookList;
