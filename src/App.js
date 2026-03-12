import './App.css';
import Navbar from './Component/Navbar/Navbar';
import { Route,Routes } from 'react-router';
import Home from './Pages/Home/Home';
import Footer from './Component/Footer/Footer';
import CoinDeta from './Pages/CoinDeta/CoinDeta';
import LoginPopup from './Component/LoginPopup/LoginPopup';
import { useState } from 'react';


function App() {
  const [showLogin, setShowLogin] = useState(false);
  return (
    <>
    {showLogin ? <LoginPopup setShowLogin={setShowLogin} /> : <></>}
      <div className="app"></div>
    <div>
      <Navbar setShowLogin={setShowLogin} />
      <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/coinDeta/:coinDetaId" element={<CoinDeta/>}></Route>
      </Routes>
      <Footer/>
    </div>
    </>
  );
}

export default App;
