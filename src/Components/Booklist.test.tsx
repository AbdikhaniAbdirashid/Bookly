mport { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import { CartProvider } from "../Context/CartContext";
vi.mock("../hooks/useBooks", () => ({
    useBooks: () => ({
        books: [],
        loading: false,
        error: null,
    }),
}));
import BookList from "./BookList";
describe("BookList", () => {
    // första testet
    it("renders search input", async () => {
        render(
            <CartProvider>
                <MemoryRouter>
                    <BookList />
                </MemoryRouter>
            </CartProvider>
        );
        expect(await screen.findByPlaceholderText("Sök bok")).toBeTruthy();
    });
    // andra testet
    it("shows 'No books found' when list is empty", async () => {
        render(
            <CartProvider>
                <MemoryRouter>
                    <BookList />
                </MemoryRouter>
            </CartProvider>
        );
        expect(await screen.findByText("No books found")).toBeTruthy();
    });
});