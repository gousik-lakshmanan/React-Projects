import { useContext } from "react";
import "./Product.css";
import { cartContext } from "../App";

export const Product = ({ product }) => {

    const {cart, setCart} = useContext(cartContext)

    const addCart=() => {
        setCart([...cart, product]);
    };
    const removeCart = () => {
        setCart(cart.filter((c) => c.id !== product.id));
    };

    const name = product.name.length > 21 ? product.name.substring(0,20) + ".." : product.name;
    return (
        <div className='product'>
            <div className="img">
                <img src={product.pic} alt={product.name} />
            </div>
            <div className="details">
                <h3>{product.name}</h3>
                <p>Pricr Rs:{product.amt}</p>
                {cart.includes(product)? <button className="btn-remove" onClick={removeCart}>Remove From Cart</button>: 
                <button onClick={addCart}>Add To Cart</button>}
            </div>
        </div>
    )
}
