import React from 'react'
import { Routes,Route } from 'react-router-dom'
import './App.css'
import Loginpage from './routing/Loginpage'
import Landingpage from './Landingpage'
import Menpage from './routing/Menpage'
import Womenpage from'./routing/Womenpage'
import Kidspage from './routing/Kidspage'
import Furniturepage from './routing/Furniturepage'
import Kitchenpage from './routing/Kitchenpage'
import Bookspage from './routing/Bookspage'
import Menproduct from './separatedata/Menproduct'
import Womenproduct from './separatedata/Womenproduct'
import Kidproduct from './separatedata/Kidproduct'
import Kitchenproduct from './separatedata/Kitchenproduct'
import Furnitureproduct from './separatedata/Furnitureproduct'
import Bookproduct from './separatedata/Bookproduct'
const App=()=> {
  return (
  
    <div>
       <Routes>
       <Route path="/" element={<Landingpage/>}/>
       <Route path="/loginpage" element={<Loginpage/>}/>
       <Route path="/menpage" element={<Menpage/>}/>
       <Route path="/womenpage" element={<Womenpage/>}/>
       <Route path="/kidspage" element={<Kidspage/>}/>
       <Route path="/kitchenpage" element={<Kitchenpage/>}/>    
       <Route path="/furniturepage" element={<Furniturepage/>}/>
       <Route path="/bookspage" element={<Bookspage/>}/>
       <Route path="/menpage/:id" element={<Menproduct/>}/>
       <Route path="/womenpage/:id" element={<Womenproduct/>}/>
       <Route path="/kidspage/:id" element={<Kidproduct/>}/>
       <Route path="/kitchenpage/:id" element={<Kitchenproduct/>}/>
       <Route path="/furniturepage/:id" element={<Furnitureproduct/>}/>
       <Route path="/bookspage/:id" element={<Bookproduct/>}/>


       </Routes>
       
    </div>
  )
}
export default App