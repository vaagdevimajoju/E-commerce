import React from 'react'
import Navbar from '../landingpage/Navbar'
import {menData}  from '../data/men'
import { Link } from 'react-router-dom'
function Menpage() {
  return (
    
    <div>
      <>
        <Navbar/>
        <div style={{paddingTop:180,display:'flex'}}id="separate">
        {menData.map((item)=>{ return(
          <div id="figure" key={item.id}>
             <Link to={`/menpage/${item.id}`}>
            <img  src={item.image} alt='menwear'></img>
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

export default Menpage