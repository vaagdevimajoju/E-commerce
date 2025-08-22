import React from 'react'
import Navbar from '../landingpage/Navbar'
import { kitchenData } from '../data/kitchen'
import { Link } from 'react-router-dom'
function Kitchenpage() {
  return (
    
    <div>
      <>
        <Navbar/>
        <div style={{paddingTop:180,display:'flex'}}id="separate">
        {kitchenData.map((item)=>{ return(
          <div id="figure" key={item.id}>
            <Link to={`/kitchenpage/${item.id}`}>
            <img  src={item.image} alt='kitchenitems'></img>
            </Link>
              <h3 style={{paddingLeft:90}}>{item.model}</h3>
          </div>
        )
        })}
        </div>
        </>
    </div>
  )
}

export default Kitchenpage