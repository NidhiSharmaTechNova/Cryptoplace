import React from 'react'
import './Navbar.css'
import image_1 from '../../assts/download (13).png'
import image_2 from '../../assts/download (14).png'
import { useContext } from 'react'
import { CoinContext } from '../../Context/CoinContext'
import { Link } from 'react-router-dom'

function Navbar({setShowLogin}) {

    const {setCurrency} = useContext(CoinContext);
    
    const currencyHandler =(event)=>{
       switch (event.target.value) {
        case "usd":{
            setCurrency({name:"usd",symbol:"$"})
            break;
        }
        case "eur":{
            setCurrency({name:"eur",symbol:"$"})
            break;
        }
        case "inr":{
            setCurrency({name:"inr",symbol:"$"})
            break;
        } 
        default:{
            setCurrency({name:"usd",symbol:"$"})
            break;
        }
      
       }
    }

   
  return (
    <div className="navbar">
      <div className="navbar-bout">
        <Link to={'/'}>
        <img src={image_1} alt=""/>
        </Link>
      </div>
      <div className="navbar-links">
        <ul>
           <Link to={'/'}><li><a href="#">Home</a></li></Link>
            <li><a href="#">Features</a></li>
            <li><a href="#">Pricing</a></li>
            <li><a href="#">Blog</a></li>
        </ul>
      </div>
    <div className="nav-right">
      <select className="select" onChange={currencyHandler}>
        <option value="usd">USD</option>
        <option value="eur">EUR</option>
        <option value="inr">INR</option>
      </select>
      <button onClick={()=>setShowLogin(true)}>Sign up<img src={image_2 } alt=""/></button>
      </div>
    </div>
  )
}

export default Navbar
