
import { ChildComp } from './ChildComp'

export const ParentComp = (props) => {

    const handleClick = () => {
        console.log("Button Clicked")
    }
  return (
    <div className='box'>
        <h3>ParentComp</h3>
        <ChildComp handleClick={handleClick}/>
    </div>
  )
}
