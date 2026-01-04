import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

export type CartItem = {
    id: string;
    title: string;
    price: number;
};

type CartContextValue = {
    cart: CartItem[];
    addToCart: (item: CartItem) => void;
    removeFromCart: (id: string) => void;
    clearCart: () => void;
    totalPrice: number;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
    const [cart, setCart] = useState<CartItem[]>([]);

    const addToCart = (item: CartItem) => {
        setCart((prev) => [...prev, item]);
    };

    const removeFromCart = (id: string) => {
        setCart((prev) => prev.filter((x) => x.id !== id));
    };

    const clearCart = () => {
        setCart([]);
    };

    const totalPrice = useMemo(
        () => cart.reduce((sum, item) => sum + item.price, 0),
        [cart]
    );

    const value: CartContextValue = {
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        totalPrice,
    };

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
    const ctx = useContext(CartContext);
    if (!ctx) throw new Error("useCart måste användas inom CartProvider");
    return ctx;
}

