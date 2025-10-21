import React from 'react'
import {Routes,Route} from 'react-router-dom'
import Header from './components/Header'
import OrderPage from './pages/OderPage'
import AllOrders from './pages/AllOder'
import OrderById from './pages/OderBYid'
import UpdateOrder from './pages/UpdateOder'
const App = () => {
  return (
    <>
    <main >
<Header />
    </main>

<Routes>
  <Route path="/" element={<OrderPage />} />
  <Route path="/allorder" element={<AllOrders />} />
  <Route path="/ordersbyid/:id" element={<OrderById />} />
  <Route path="/updateorder/:id" element={<UpdateOrder />} />
</Routes>
    
   

    </>
  )
}

export default App