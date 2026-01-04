import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { GetBookById } from "../Services/BookService";

function Bookdetails() {
  const { bookId } = useParams();
  const [book, setBook] = useState<any>(null);

  useEffect(() => {
    const loadBook = async () => {
      try {
        const data = await GetBookById(bookId);
        setBook(data);
        console.log(data);
      } catch (error) {
        console.error("Failed to load book:", error);
        setBook(null);
      }
    };
    loadBook(); 
  }, [bookId]);

  if (!book) return <p>Loading...</p>;

  const info = book.volumeInfo || {};
  const price = book.saleInfo || {};

  return (
    <div style={{ padding: '1rem' }}>
      <h1>{info.title || "Ingen titel"}</h1>
      {info.subtitle && <h2>{info.subtitle}</h2>}
      {info.imageLinks?.thumbnail && (
        <img src={info.imageLinks.thumbnail} alt={info.title || "Book image"} />
      )}

      <p>Pris: {price.listPrice?.amount ?? "inte till salu"} kr</p>
      {price.listPrice?.amount ? <button>Köp</button> : <p>Ej tillgänglig</p>}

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
