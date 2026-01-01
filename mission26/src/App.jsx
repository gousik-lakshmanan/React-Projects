// import { LearnComponent } from "./compoents/LearnComponent"
// import { Header } from "./components/Header"
import { ArraySample } from "./components/ArraySample"
import { ChildComponent } from "./components/ChildComponent"
import { PropTut } from "./components/PropTut"

function App() {
  const items = [
    { id:1, name: "Item1"},
    { id:2, name: "Item2"},
    { id:3, name: "Item3"}
  ]

  return (
    <>
      {/* <Header/> */}
      <PropTut name="John" age={20} grade="A" isMarried={false} />
      <PropTut name="Bose" age={29} grade="B" isMarried={true} />
      <PropTut name="Angel" grade="B" isMarried={true} />
      <PropTut name="Maha" age={29} isMarried={true} />

      <ChildComponent>
        <p>This is sample para 1</p>
        <p>This is sample para 2</p>
      </ChildComponent>
      
      <ArraySample items={items}/>
    </>
  )
}

export default App
