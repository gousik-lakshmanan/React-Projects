import { Link } from "react-router-dom"
import "./Header.css";

export const Header = ({cart}) => {
  return (
    <>
        <div className="navbar">
        <div className="logo">Food Cart</div>
        <ul>
            <li>
                <Link to={"/"}>Home</Link>
            </li>
        </ul>
        <ul>
            <li>
                <Link to={"/cart"}><span className="cart-count">{cart.length}</span>View Cart</Link>
            </li>
        </ul>
        </div>
    </>
  )
}
