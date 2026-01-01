import { useState } from "react"

export const UserDetail = () => {
    // const [name, setName] = useState("Gousik");
    // const [age, setAge] = useState(19)

    // function UpdateName(){
    //     name == "Gousik" ? setName("Vishnu") : setName("Gousik")
    // }

    // function UpdateAge(){
    //     age === 19 ? setAge(20) : setAge(19)
    // }

    const [user, setUser] = useState({ name: "Gousik", age: 19});

    function UpdateName(){
        setUser({...user, name:"Vishnu"});
    }

    function UpdateAge(){
        setUser({...user, age:20});
    }
  return (
    <>
        <h1>User Details Form Sample</h1>
        {/* <h1>{name}</h1>
        <h1>{age}</h1> */}
        <h1>{user.name}</h1>
        <h1>{user.age}</h1>
        <button onClick={UpdateName}>Update User Name</button>
        <button onClick={UpdateAge}>Update User Age</button>
    </>
  )
}
