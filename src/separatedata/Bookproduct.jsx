import React from 'react'
import { useParams } from 'react-router-dom'
import { booksData } from '../data/books'
import Navbar from '../landingpage/Navbar'


function Bookproduct() {
  const {id}=useParams()
  const detail=booksData.find((item)=>item.id===id);
  return (
    <div>
      <>
    <Navbar/>
      <div style={{paddingTop:180}} id="totaldata">
      <div id="sepimage" >
        <img src={detail.image}  alt="book"></img>
      </div>
        <div  id="sepdata">
          <h2>{detail.title}</h2>
          <h3>{detail.author}</h3>
          <h3>{detail.price}</h3>
          <p>{detail.description}</p>
           <button id="addtocart">Add to cart</button>
        </div>
        </div>
        </>
    </div>
  )
}

export default Bookproduct