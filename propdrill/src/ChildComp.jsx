import { useContext } from "react";
import { GrandContext } from "./GrandParent";

export const ChildComp = ({handleClick}) => {

    const value = useContext(GrandContext);
  return (
    <div className='box'>
        <h5>ChildComp</h5>
        <p>{value}</p>
        <button onClick={handleClick}>Click</button>
    </div>
  );
};
