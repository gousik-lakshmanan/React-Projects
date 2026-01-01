import { createContext } from "react"
import { ParentComp } from "./ParentComp"

export const GrandContext = createContext();

export const GrandParent = () => {

    const data = "Hello from Grand parent oi"
  return (
    <div className="box">
        <h1>Grand parent</h1>
        <GrandContext.Provider value={data}>
            <ParentComp/>
        </GrandContext.Provider>
    </div>
  )
}
