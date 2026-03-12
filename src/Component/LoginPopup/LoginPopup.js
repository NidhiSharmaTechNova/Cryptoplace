import React,{useState} from 'react'
import './LoginPopup.css'
import image_1 from '../../assts/cross_icon.png'

function LoginPopup({setShowLogin}) {

   const [currentState, setCurrentState] = useState("Sign up")

  return (
    <div className="login-popup">
      <form className="login-popup-container">
        <div className="login-popup-title">
            <h2>{currentState}</h2>
            <img onClick={()=>setShowLogin(false)} src={image_1} alt=""/>
        </div>
        <div className="login-popup-inputs">
            {currentState==="Login"?<></>:<input type="text" placeholder="Your Name" required />}
            <input type="email" placeholder="Your Email" required/>
            <input type="password" placeholder="Your Password" required/>
        </div>
        <button>{currentState==="Login"?"Login":"Create Account"}</button>
        <div className="login-popup-condition">
            <input type="checkbox" required />
            <p>By continuing, I agree to the term of use & Privacy Policy</p>
        </div>
        { currentState=== "Login"
          ?<p>Create a new Account? <span onClick={()=>setCurrentState("Sign up")} >Click here</span> </p>
          : <p>Already have an Account? <span onClick={()=>setCurrentState("Login")}>Login here</span></p>
        }
        
       
      </form>
    </div>
  )
}

export default LoginPopup
