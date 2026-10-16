import React, { useEffect, useRef } from 'react';
import lottie from 'lottie-web';

const LottieAnimation = ({ 
  animationData, 
  width = '100%', 
  height = '100%', 
  loop = true, 
  autoplay = true 
}) => {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current || !animationData) return;

    const anim = lottie.loadAnimation({
      container: containerRef.current,
      renderer: 'svg',
      loop: loop,
      autoplay: autoplay,
      // Automatically handles Vite's import quirks
      animationData: animationData.default || animationData, 
    });

    return () => anim.destroy();
  }, [animationData, loop, autoplay]);

  return <div ref={containerRef} style={{ width, height }} />;
};

export default LottieAnimation;