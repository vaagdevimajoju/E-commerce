import React from 'react'
import Navbar from '../landingpage/Navbar'
import { booksData } from '../data/books'
import { Link } from 'react-router-dom'
function Bookspage() {
  return (
    
    <div>
      <>
        <Navbar/>
        <div style={{paddingTop:180,display:'flex'}}id="separate">
        {booksData.map((item)=>{ return(
          <div id="figure" key={item.id}>
            <Link to={`/bookspage/${item.id}`}>
            <img  src={item.image} alt='books'></img>
            </Link>
              <h3 style={{paddingLeft:90}}>{item.author}</h3>
          </div>
        )
        })}
        </div>
        </>
    </div>
  )
}

export default Bookspage