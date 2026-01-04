import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { GetBookById } from "../Services/BookService";
import { useCart } from "../Context/CartContext";

function Bookdetails() {
  const { bookId } = useParams();
  const { addToCart } = useCart();

  const [book, setBook] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!bookId) return;

    const loadBook = async () => {
      try {
        setLoading(true);
        const data = await GetBookById(bookId);
        setBook(data);
      } catch {
        setBook(null);
      } finally {
        setLoading(false);
      }
    };

    loadBook();
  }, [bookId]);

  if (loading) return <p>Loading...</p>;
  if (!book) return <p>Book not found</p>;

  const info = book.volumeInfo || {};
  const price = book.saleInfo || {};
  const amount = price.listPrice?.amount;

  return (
    <div style={{ padding: "1rem" }}>
      <h1>{info.title || "Ingen titel"}</h1>
      {info.subtitle && <h2>{info.subtitle}</h2>}

      {info.imageLinks?.thumbnail && (
        <img src={info.imageLinks.thumbnail} alt={info.title || "Book image"} />
      )}

      <p>Pris: {amount ?? "inte till salu"} kr</p>

      {amount ? (
        <button
          onClick={() => {
            addToCart({
              id: String(book.id),
              title: info.title || "Ingen titel",
              price: Number(amount),
            });
          }}
        >
          Köp
        </button>
      ) : (
        <p>Ej tillgänglig</p>
      )}

      <p>Författare: {info.authors?.join(", ") ?? "Okänd"}</p>
      <p>Beskrivning: {info.description ?? "Ingen beskrivning"}</p>
      <p>Sidor: {info.pageCount ?? "Okänt"}</p>
      <p>Språk: {info.language ?? "Okänt"}</p>
      <p>Utgiven: {info.publishedDate ?? "Okänt"}</p>
      <p>Förlag: {info.publisher ?? "Okänt"}</p>
      <p>Kategori: {info.categories?.[0] ?? "Okänd"}</p>
      <p>{price.isEbook ? "E-bok" : "Fysisk kopia"}</p>
    </div>
  );
}

export default Bookdetails;
