import { useState, useEffect } from 'react';
import "./Cart.css";
import { useContext } from 'react';
import { cartContext } from '../App';

export const Cart = () => {

    const {cart} = useContext(cartContext);
    const [total, setTotal] = useState(0);

    useEffect(() => {
        const sum = cart.reduce((acc, curr) => acc + parseInt(curr.amt), 0);
        setTotal(sum);
    }, [cart]);

    return (
        <>
            <h1 className="cart-head">Cart Products</h1>

            <div className="cart-container">
                {cart.length === 0 && <p>Cart is empty</p>}

                {cart.map((product) => (
                    <div className="cart-product" key={product.id}>
                        <div className="img">
                            <img src={product.pic} alt={product.name} />
                        </div>

                        <div className="cart-product-details">
                            <h3>{product.name}</h3>
                            <p>Price Rs: {product.amt}</p>
                        </div>
                    </div>
                ))}
            </div>

            <h1 className="cart-amt">Total Amt: Rs {total}</h1>
        </>
    );
};
