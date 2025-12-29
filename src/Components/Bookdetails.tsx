import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { GetBookById } from "../Services/BookService";

function Bookdetails() {
  const { bookId } = useParams();
  const [book, setBook] = useState(null);

  useEffect(() => {
    const loadBook = async () => {
      const data = await GetBookById(bookId);
      setBook(data);
      console.log(data)
    };
    loadBook();
  }, [bookId]);

  if (!book) return <p>Loading...</p>;

  const info = book.volumeInfo;

  return (
    <div>
      <h1>{info.title}</h1>
      {info.imageLinks?.thumbnail && <img src={info.imageLinks.thumbnail} alt={info.title} />}
      <p>Författare: {info.authors?.join(", ")}</p>
      <p>{info.description}</p>
      <p>Sidor: {info.pageCount}</p>
      <p>Utgiven: {info.publishedDate}</p>
    </div>
  );
}

export default Bookdetails;
