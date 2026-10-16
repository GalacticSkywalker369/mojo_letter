import React, { useState, useRef, useEffect } from 'react';
import LiquidGlass from 'liquid-glass-react';
import { Play, Pause, SkipForward, SkipBack, Heart, MoreVertical } from 'lucide-react';
import './MusicPlayer.css';
import albumCover from '../assets/album-cover.jpg';
import mySong from '../assets/Song.mp3';

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  // --- NEW: Autoplay logic ---
  useEffect(() => {
    if (audioRef.current) {
      // Attempt to play the audio immediately on load
      const playPromise = audioRef.current.play();
      
      if (playPromise !== undefined) {
        playPromise.then(() => {
          // Autoplay was successful
          setIsPlaying(true);
        }).catch(error => {
          // Autoplay was blocked by the browser (failsafe)
          console.log("Autoplay prevented by browser:", error);
          setIsPlaying(false);
        });
      }
    }
  }, []); // The empty brackets [] mean this runs exactly once when the page opens

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="player-container">
      <div className="player-inner">
        
        <audio ref={audioRef} src={mySong} />

        <LiquidGlass
          displacementScale={20}
          blurAmount={0}
          saturation={100}
          elasticity={0.1}
          cornerRadius={100} 
          aberrationIntensity={2}
          padding="9px"
        >
          <div className="glass-music-bar">
            
            <img src={albumCover} alt="Album Art" className="album-art" />

            <div className="track-info">
              <h3 className="track-title">Jaan 'Nisaar</h3>
              <p className="track-artist">Amit Trivedi</p>
              
              <div className="progress-container">
                <span className="time">1:24</span>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: '30%' }}></div>
                </div>
                <span className="time">4:58</span>
              </div>
            </div>

            <div className="controls">
              <button className="control-btn"><SkipBack size={20} color="white" /></button>
              
              <button className="play-btn" onClick={togglePlay}>
                {isPlaying ? <Pause size={24} color="white" /> : <Play size={24} color="white" />}
              </button>
              
              <button className="control-btn"><SkipForward size={20} color="white" /></button>
              <button className="control-btn hidden-mobile"><Heart size={20} color="white" /></button>
              <button className="control-btn hidden-mobile"><MoreVertical size={20} color="white" /></button>
            </div>

          </div>
        </LiquidGlass>
      </div>
    </div>
  );
}