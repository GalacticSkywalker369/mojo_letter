import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Headphones } from 'lucide-react';
import './Home.css';
import waxSeal from '../assets/wax-seal.svg'; 

// 1. Import your song here
import mySong from '../assets/Song.mp3';

// 2. Create a global audio object OUTSIDE the component so it doesn't stop when the page changes
const bgAudio = new Audio(mySong);
bgAudio.loop = true;

export default function Home() {
  const [isOpened, setIsOpened] = useState(false);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [showAlert, setShowAlert] = useState(true);
  
  const navigate = useNavigate(); 

  const handleOpen = () => {
    if (isOpened) return;
    setIsOpened(true);

    // 3. Play the audio EXACTLY when the user clicks!
    // The browser will always allow this because it's a direct reaction to a click.
    bgAudio.play().catch(error => console.log("Audio error:", error));

    setTimeout(() => {
      setIsFadingOut(true);
      setTimeout(() => {
        navigate('/sorryMoulshree'); 
      }, 800); 
    }, 1500); 
  };

  return (
    <>
      {showAlert && (
        <div className="alert-overlay">
          <div className="alert-box">
            <div className="alert-icon-wrapper">
              <Headphones size={28} color="#D98A92" />
            </div>
            <h2 className="alert-title">Earphones Recommended</h2>
            <p className="alert-text">
              And before opening this letter, put your earphones on!
            </p>
            <button className="alert-btn" onClick={() => setShowAlert(false)}>
              Okay, I'm ready
            </button>
          </div>
        </div>
      )}

      <div className={`home-container ${isFadingOut ? 'fade-out' : ''}`}>
        <main className="hero-section">
          
          <p className="subtitle">Written for Moulshree</p>
          <h1 className="title">
            A quiet apology,<br />
            <span className="italic-title">and an honest reflection.</span>
          </h1>
          <p className="description">
            A handcrafted letter from Chaitanya. Take your time, whenever you feel comfortable.
          </p>

          <div className="envelope-wrapper" onClick={handleOpen}>
            <div className="envelope-pocket">
              <div className={`peek-letter ${isOpened ? 'opened' : ''}`}>
                <div className="letter-line pink-line"></div>
                <div className="letter-line grey-line-1"></div>
                <div className="letter-line grey-line-2"></div>
                <div className="letter-line grey-line-3"></div>
              </div>
            </div>

            <div className="lower-flaps">
              <svg viewBox="0 0 320 208" className="flap-svg" preserveAspectRatio="none">
                <polygon points="0,0 160,110 0,208" fill="#F4ECE2" stroke="#E5DACD" strokeWidth="0.8" />
                <polygon points="320,0 160,110 320,208" fill="#F4ECE2" stroke="#E5DACD" strokeWidth="0.8" />
                <polygon points="0,208 160,105 320,208" fill="#FBF7F1" stroke="#DFD3C6" strokeWidth="0.8" />
              </svg>
            </div>

            <div className={`envelope-flap ${isOpened ? 'opened' : ''}`}>
              <svg viewBox="0 0 320 128" className="flap-svg drop-shadow" preserveAspectRatio="none">
                <polygon points="0,0 160,128 320,0" fill="#EFE5DA" stroke="#DFD3C6" strokeWidth="0.8" />
              </svg>
            </div>

            <div className={`wax-seal-container ${isOpened ? 'hidden' : ''}`}>
              <img 
                src={waxSeal} 
                alt="Wax Seal" 
                className="wax-seal-img" 
              />
            </div>
          </div>

          <button className="open-btn" onClick={handleOpen}>
            <span className="open-text">Open the letter</span>
            <ArrowRight size={16} className="arrow-icon" color="#D98A92" />
          </button>

          <p className="hint-text">Click the wax seal or tap open</p>

        </main>
      </div>
    </>
  );
}