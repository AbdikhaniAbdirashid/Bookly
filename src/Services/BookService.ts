const BASE_URL = "https://www.googleapis.com/books/v1/volumes";

export async function GetBookById(id: string) {
  const response = await fetch(`${BASE_URL}/${id}?country=SE`);
  if (!response.ok) throw new Error("Failed to fetch book");
  return await response.json();
}
