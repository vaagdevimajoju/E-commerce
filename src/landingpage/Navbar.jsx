import React from 'react'
import { Link } from 'react-router-dom';
function Navbar() {
  return (
  <div>
    <nav id="navbar">
      <h1 id="shopee">SHOPEE</h1>
      <Link id="link" to="/menpage">
      <li id="men">MEN</li>
      </Link>
      <Link id="link" to="/womenpage">
      <li>WOMEN</li>
      </Link>
      <Link id="link" to="/kidspage">
      <li>KIDS</li>
      </Link>
      <Link id="link" to="/furniturepage">
      <li>FURNITURE</li>
      </Link>
      <Link id="link" to="/kitchenpage">
      <li>KITCHEN</li>
      </Link>
      <Link id="link" to="/bookspage">
      <li>BOOKS</li>
      </Link>
      <form>
      <input type="textbox"  placeholder='  Search SHOPEE' id="textbox" />
      <button id="symbol" type="submit"><i className="fa fa-search" ></i></button>
      </form>
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.6.0/css/all.min.css"/>
      <Link id="link" to="/loginpage">
      <li  className="log">Login</li>
      </Link>
      <li  id="cart">Cart</li>
      </nav>
     </div>
  )
}
export default Navbar
