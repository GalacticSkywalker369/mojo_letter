import React, { useEffect, useRef } from 'react';
import mySong from '../assets/Song.mp3'; // Ensure this path is correct

export default function BackgroundMusic() {
  const audioRef = useRef(null);

  useEffect(() => {
    if (audioRef.current) {
      // Attempt to play the audio immediately on load
      const playPromise = audioRef.current.play();
      
      if (playPromise !== undefined) {
        playPromise.then(() => {
          // Autoplay successful
        }).catch(error => {
          console.log("Autoplay prevented by browser:", error);
        });
      }
    }
  }, []);

  return (
    <audio 
      ref={audioRef} 
      src={mySong} 
      loop // Loops the song automatically when it finishes
      style={{ display: 'none' }} // Keeps the player completely invisible
    />
  );
}