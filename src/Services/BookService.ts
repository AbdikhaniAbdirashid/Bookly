const BASE_URL = "https://www.googleapis.com/books/v1/volumes";

export async function GetBooks(subject = "", intitle) {
  const url = `${BASE_URL}?q=subject:${subject}${intitle ? "+intitle:" + intitle : ""}&maxResults=40`;


  const response = await fetch(url); 

  if (!response.ok) {
    throw new Error("Failed to fetch books");
  }

  const data = await response.json();

  return data.items || [];
}

export async function GetBookById(id) {
  const response = await fetch(`${BASE_URL}/${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch book");
  }

  return await response.json();
}
