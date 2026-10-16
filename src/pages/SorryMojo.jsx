import React, { useRef, useState } from 'react'
import './SorryMojo.css'
import LottieAnimation from '../components/LottieAnimation'; 
import rocketAnimation from "../assets/rocket.json"
import mindfulnessAnimation from "../assets/mindfulness.json"
import accountibilityAnimation from "../assets/accountibility.json"
import respectAnimation from "../assets/respect.json"
import timeAnimation from "../assets/time.json"
import boxing from "../assets/boxingGlove.json"
import scrollIconAnimation from "../assets/scrollDown.json"
import FallingPetals from "../components/FallingPetals";
import Animated from "../components/animations/useSorryMojoAnimations"
import BackgroundMusic from '../components/BackgroundMusic';
import SplitWord from '../components/SplitWord';
import { useNavigate } from 'react-router-dom';

//  const scrollRef = useRef(null);
//  Animated(scrollRef);

const SorryMojo = () => {


    const letterRef = useRef(null);
    const scrollRef = useRef(null);
    const section2Ref = useRef(null)
    Animated({ scrollRef, letterRef, section2Ref });
    const navigate = useNavigate();

    
    





    const [petalCount, setPetalCount] = useState(28);
    const [releaseCount, setReleaseCount] = useState(0);

    const handleReleasePetals = () => {

    setPetalCount(prev => prev + 32); 
    

    setReleaseCount(prev => prev + 1); 
};
    

  return (
  
    
    
    <>
        <FallingPetals count={petalCount}/>
        <main>
            <div className="player-wrapper" style={{ marginTop: 'auto', paddingBottom: '20px' }}>
                    
                  </div>
            <section>
                <div className="scrollContainer" ref ={scrollRef}>
                    <div className="scroll">
                        Scroll Down to Read
                    </div>
                    <div className="scroll-icon-container">
                        <div className="scroll-icon">
                            <LottieAnimation animationData={scrollIconAnimation} />
                        </div>
                    </div>
                </div>
                
                <div className="letterbox" ref ={letterRef}>
                    <div className="tape tape-left"></div>
                    <div className="tape tape-right"></div>
                    <div className="letterContent">
                        <div className="header">
                    <h1 className='dearMoulshree'> <div className="dear">  Dear </div><h1 className='Moulshree'>Moulshree</h1></h1>
                    <div className="titleLine"></div>
                    </div>
                    <div className="paragraphContainer">
                        <div className="paraOne">
                            <SplitWord text= "I'm writing this because I've been sitting with my thoughts and reflecting on how showed up in our conversations recently, especially the audio message where i jokingly criticised your Instagram account, see that’s how i tagged it in my brain but i realised that i have said a lot bad about your face which was never my intent, i toh jus wanted say the camera angle things but i made very stupid and unnecessary comparisons."/>
                        </div>
                        <div className="paraTwo">
                            <SplitWord text= "Moulshree tum bohot Sundar ho ❤️🥺, sach mai tum bohot Sundar ho, tumhara chehra naturally bohot striking aur perfectly balanced hai, like really i have never seen someone so beautiful in my entire life but tumhe pata hai uss se bhi badh kar tum ek bohot achhi insaan ho, ek bohot achhi dost, that makes you like infinitely beautiful, like i find your soul to be very very pure and a lot of good intent in it." />
                        </div>
                        <div className="paraThree">
                            <SplitWord text= "You have always been thoughtful, graceful, and generous with me. In long distance friendships, when so much of our bond relies on our voices and our trust, being considerate isn’t optional, it’s the entire foundation. Carelessness on my end damages that ease, and I regret making you feel uncomfortable in any way." /> 
                        </div>
                        <div className="paraFour">
                            <SplitWord text= "I value our friendship deeply. I value our talks, the humor we share, and the space we’ve had to be open with one another. Because I respect you so much, I want to hold myself accountable rather than sweep things under the rug or justify clumsy words."/>
                        </div>
                    </div>

                    <div className="footerContainer">
                        <div className="footerLine"></div>
                        <div className="footerText">
                            <div className="footerT1" >Your Stupid Friend ,</div>
                            <div className="footerUltimate"><div className="footerT2">Chaitanya</div><div className="rocket-icon">
                            <LottieAnimation 
                            animationData={rocketAnimation} 
                            /></div></div>
                            <div className="footerLowerText">
                            <span className="footerT3">Written with care</span>
                            <span className="footerDot">•</span>
                            <span className="footerT4">No conditions attached</span>
                            </div>
                        </div>
                        

                    </div>

                    </div>

                </div>
            </section>

            <section className='section2' ref={section2Ref}>
                <div className="midSectionTitle">
                    <div className="redHeading">What I want you to know</div>
                    <div className="blackHeading">Reflections I am holding myself to</div>
                </div>
                <div className="Cards">
                    <div className="cardOne">
                        <div className="mindfulnessContainer">
                        <div className="mindfulness-icon">
                            <LottieAnimation animationData={mindfulnessAnimation}/>
                        </div>
                        </div>
                        <div className="CardText">
                            <div className="cardTitle">Mindfulness Over Casual Remarks</div>
                            <div className="card-inner-text">Jokes stop being jokes the moment they make the other person feel judged or uncomfortable. True friendship means protecting each other’s comfort, not testing it.</div>
                        </div>
                        

                    </div>

                    <div className="cardTwo">
                        <div className="accountabilityContainer">
                        <div className="mindfulness-icon">
                            <LottieAnimation animationData={accountibilityAnimation}/>
                        </div>
                        </div>
                        <div className="CardText">
                            <div className="cardTitle">Accountability Without Defensiveness</div>
                            <div className="card-inner-text">I own the impact of my words entirely. I don't need you to tell me "it’s totally fine" just to ease my conscience. The responsibility to be kinder rests on me.</div>
                        </div>
                    </div>

                        <div className="cardTwo">
                        <div className="respectContainer">
                        <div className="respect-icon">
                            <LottieAnimation animationData={respectAnimation}/>
                        </div>
                        </div>
                        <div className="CardText">
                            <div className="cardTitle">Respecting Your Space</div>
                            <div className="card-inner-text">You do not owe me an explanation, a swift reply, or reassurance. Your boundaries, pace, and comfort come first, unconditionally.</div>
                        </div>
                    </div>

                </div>
                <div className="lastCardContainer">
                <div className="lastCard">
                    <div className="timeContainer">
                        <div className="time-icon">
                            <LottieAnimation animationData={timeAnimation} />
                        </div>
                    </div>

                    <div className="lastCardTitle">
                        Take all the time you need.
                    </div>
                    <div className="lastCardText">
                        There is no requirement to reply, no expectation to address this right away, and certainly no pressure to say anything. I just wanted you to have my honest words and my apology. 
                    </div>

                    <div className="theButtonContainer">
                        <button onClick={handleReleasePetals} className='petal-btn'>
                        
                            <div className="btn-text">Release petals into the breeze</div> </button>
                        <button className='punch-btn' onClick={() => navigate('/punch-HIM')}>
                            <div className="punch-btn-icon-container">
                        <div className="punch-btn-icon">
                            <LottieAnimation animationData={boxing} />
                        </div>
                    </div>
                            <div className="btn-text">Punch HIM</div>
                        </button>
                    </div>
            
                    

                </div>
                </div>

            </section>

        </main>
       <BackgroundMusic />
        </>
    
  )
}

export default SorryMojo;

