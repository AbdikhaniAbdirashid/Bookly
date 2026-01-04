import { useEffect, useState } from "react";

export type Book = {
    id: string;
    volumeInfo: {
        title?: string;
        authors?: string[];
        imageLinks?: {
            thumbnail?: string;
        };
    };
    saleInfo?: {
        isEbook?: boolean;
        listPrice?: {
            amount: number;
            currencyCode: string;
        };
    };
};

export function useBooks(query: string) {
    const [books, setBooks] = useState<Book[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!query) return;

        const fetchBooks = async () => {
            setLoading(true);
            setError(null);

            try {
                const res = await fetch(
                    `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(
                        query
                    )}&maxResults=20&country=SE`
                );

                if (!res.ok) throw new Error("Fetch failed");

                const data = await res.json();
                setBooks(data.items ?? []);
            } catch {
                setError("Kunde inte hämta böcker");
                setBooks([]);
            } finally {
                setLoading(false);
            }
        };

        fetchBooks();
    }, [query]);

    return { books, loading, error };
}
