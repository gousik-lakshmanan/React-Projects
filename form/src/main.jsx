import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
// import { Cart } from './formSamples/cart.jsx'
// import { UserDetail } from './formSamples/UserDetail.jsx'
import { ProForm } from './ProForm.jsx'
import './ProForm.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <Cart /> */}
    {/* <UserDetail /> */}
    <ProForm />
  </StrictMode>,
)
