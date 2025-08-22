import React from 'react'
import Navbar from '../landingpage/Navbar'
import { kidsData } from '../data/kids'
import { Link } from 'react-router-dom'
function Kidspage() {
  return (
    
    <div>
      <>
        <Navbar/>
        <div style={{paddingTop:180,display:'flex'}}id="separate">
        {kidsData.map((item)=>{ return(
          <div id="figure" key={item.id}>
            <Link to={`/kidspage/${item.id}`}>
            <img  src={item.image} alt='kidswear'></img>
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

export default Kidspage