import { Children, createContext, useState } from "react";

export const CartContext = createContext()

export const CartProvider = ({children}) => {
    const [cartItem , setCartItem] = useState([])

   const addToCart = (item) => {
    setCartItem((prev) => [...prev , item])
   }

   return(
    <CartContext.Provider value={{cartItem , addToCart}}>
        {children}
    </CartContext.Provider>
   )
}