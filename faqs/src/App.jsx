import { useState } from 'react'
import './App.css'

const FaqAccordions = ({data}) => {
  return (
    <div className='faq-accordions'>
      <h2>FAQs</h2>
      {data.map((item) => (<FaqItem key={item.id} question={item.question} answer={item.answer} />))}
    </div>
  );
}

const data = [
  {id: 1, question: "What is React?", answer: "React is a front-end javascript library for building user interfaces or components"},
  {id: 2, question: "What is React?", answer: "React is a front-end javascript library for building user interfaces or components"},
  {id: 3, question: "What is React?", answer: "React is a front-end javascript library for building user interfaces or components"},
  {id: 4, question: "What is React?", answer: "React is a front-end javascript library for building user interfaces or components"},
]

const FaqItem = ({question, answer}) => {

  const [show, setShow] = useState(false);

  const toggleShow = () => {
    setShow(!show)
  }
  return(
    <div className={`faq-item ${show ? "active" : ""}`}>
      <div className="faq-item-header" onClick={toggleShow}>{question}</div>
      <div className="faq-item-body">
        <div className="faq-item-body-content">{answer}</div>
      </div>
    </div>
  )
}

function App() {

  return (
    <>
      <div className='App'>
        <FaqAccordions data={data} />
      </div>
    </>
  )
}

export default App
