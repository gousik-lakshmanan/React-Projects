import { useState } from "react"

export const FormEx = () => {
    cconst [User, setUser] = useState({ name:"Gousik", age:19})

    function changeName(e){
        setUser((oldState) => {
            return {...oldState, name:e.target.value}
        })
    }

    function changeAge(e){
        setUser((oldState) => {
            return {...oldState, age:e.target.value}
        })
    }

  return (
    <>
        <form action="">
            <input type="text" placeholder='Enter User Name' onChange={changeName} />
            <input type="text" placeholder='Enter User Age' onChange={changeAge} />
        </form>
    </>
  )
}
