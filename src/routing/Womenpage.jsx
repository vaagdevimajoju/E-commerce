import React from 'react'
import Navbar from '../landingpage/Navbar'
import { womenData } from '../data/women'
import { Link } from 'react-router-dom'
function Womenpage() {
  return (
    
    <div>
      <>
        <Navbar/>
        <div style={{paddingTop:180,display:'flex'}}id="separate">
        {womenData.map((item)=>{ return(
          <div id="figure" key={item.id}>
            <Link to={`/womenpage/${item.id}`}>
            <img  src={item.image} alt='womenwear'></img>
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

export default Womenpage