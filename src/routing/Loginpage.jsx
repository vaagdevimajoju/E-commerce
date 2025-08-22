import React from 'react'
import Navbar from '../landingpage/Navbar'
import{ToastContainer,toast} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
function Loginpage() {
  const a=toast("You are successfully signed in");
  return (
    <div>
        <Navbar/><br/><br/><br/><br/><br/><br/><br/><br/><br/>
    <div id="total">
    <h1 id="name1">SHOPEE</h1>
    <input id="name2" type="email" placeholder="Email Address or User Id"/><br/>
    <input id="name3"type="password" placeholder="Password"/><br/>
    <button id="signin" onClick={Loginpage}>SINGIN</button><br/><br/>
    <h4 className="name1">Forgot Password?</h4>
    </div>
    <ToastContainer/>
    </div>
  )
}

export default Loginpage