import React from 'react'
import { useParams } from 'react-router-dom'
import {menData} from '../data/men'
import Navbar from '../landingpage/Navbar'
function Menproduct() {
  const {id}=useParams()
  const detail=menData.find((item)=>item.id==id);
  return (
    <div>
      <>
    <Navbar/>
      <div style={{paddingTop:180}} id="totaldata">
      <div id="sepimage" >
        <img src={detail.image} alt="menwear"/>
        </div>
        <div  id="sepdata">
          <h2>{detail.model}</h2>
          <h3>{detail.type}</h3>
          <h3>{detail.price}</h3>
          <p>{detail.description}</p>
          <button id="addtocart">Add to cart</button>
        </div>
        </div>
        </>
    </div>
  )
}

export default Menproduct