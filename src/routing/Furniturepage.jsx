import React from 'react'
import Navbar from '../landingpage/Navbar'
import { furnitureData } from '../data/furniture'
import { Link } from 'react-router-dom'
function Furniturepage() {
  return (
    
    <div>
      <>
        <Navbar/>
        <div style={{paddingTop:180,display:'flex'}}id="separate">
        {furnitureData.map((item)=>{ return(
          <div id="figure" key={item.id}>
            <Link to={`/furniturepage/${item.id}`}>
            <img  src={item.image} alt='funiture'></img>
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

export default Furniturepage