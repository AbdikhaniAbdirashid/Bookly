const BASE_URL = "https://www.googleapis.com/books/v1/volumes";

// Hämtar lista med böcker baserat på kategori eller titel
export async function GetBooks(query, intitle) {
  const url = `${BASE_URL}?q=${query}${intitle ? "+intitle:" + intitle : ""}&maxResults=40`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Failed to fetch books");
  }

  const data = await response.json();

  // Returnerar alltid en array, även om inga böcker hittas
  return data.items || [];
}

// Hämtar en specifik bok baserat på id
export async function GetBookById(id) {
  const response = await fetch(`${BASE_URL}/${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch book");
  }

  return await response.json();
}
