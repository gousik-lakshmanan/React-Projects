import { useState } from "react"

export const Cart = () => {
    const [cartCount, setCartCount] = useState(0);
  return (
    <>
        <h1>Number of items in the cart : {cartCount}</h1>
        <button onClick={() => setCartCount(cartCount + 1)}>Add to Cart</button>
    </>
  )
}
