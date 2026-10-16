
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitWord from '../SplitWord';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const useSorryMojoAnimations = ({
  scrollRef, letterRef, section2Ref}) => {


  useGSAP(
    () => {
        const tl = gsap.timeline();
      tl.from(".scroll",{
        opacity:0,
        scale:1.2,
        duration:1,
        // delay:0.5,
      });

      tl.from(".scroll-icon",{

        y:-500,
        opacity:0,
        duration:1,
      });
},{ scope: scrollRef });

useGSAP(
    () => {

        const tl =gsap.timeline();

        tl.from(letterRef.current,{

            opacity:0,
            duration:2,
            y:100,
            ease: "power2.out",

            scrollTrigger:{
                trigger:letterRef.current,

                toggleActions: "play none none none reverse",
                
                // markers: true,
                
                start: "top 85%",
                end:"top 50%",
                scrub:2,

            }

        });



        tl.from(".tape.tape-left",{
            opacity:0,
            duration:2,
            x:-100,
            ease: "power2.out",

            scrollTrigger:{
                trigger:letterRef.current,

                toggleActions: "play none none none reverse",
                
                // markers: true,
                
                start: "top 85%",
                end:"top 50%",
                scrub:2,

            }


            

        })

                tl.from(".tape.tape-right",{
            opacity:0,
            duration:2,
            x:100,
            ease: "power2.out",

            scrollTrigger:{
                trigger:letterRef.current,

                toggleActions: "play none none none reverse",
                
                // markers: true,
                
                start: "top 85%",
                end:"top 50%",
                scrub:2,

            }


            

        })


                tl.from(".dear",{
                    color: "#352B2B",
            opacity:0,
            duration:3,
            x:-500,
            ease: "power2.out",

            scrollTrigger:{
                trigger:letterRef.current,

                toggleActions: "play none none none reverse",
                
                // markers: true,
                
                start: "top 85%",
                end:"top 50%",
                scrub:2,

            }


            

        })
        




            tl.from(".Moulshree",{
            opacity:0,
            duration:3,
            // scale:0.5,
            x:100,
            filter: "blur(10px)",
            
            ease: "slow(0.7,0.7,true)",

            scrollTrigger:{
                trigger:letterRef.current,

                toggleActions: "play none none none reverse",
                
                // markers: true,
                
                start: "top 50%",
                end:"top 50%",
                scrub:2,

            }


            

        })
       gsap.to(".dear", {
    color: "#C5263B",
    scrollTrigger: {
        trigger: letterRef.current,
        // Starts at 40% (after the entrance finishes at 50%)
        start: "top 30%", 
        end: "top 20%",
        scrub: 2,
    }
});


        //     tl.from(".paraOne .word",{
        //     opacity:0,
        //     // duration:3,
        //     // scale:0.5,
        //     // delay:6,
        //     // x:100,
        //     filter: "blur(10px)",
            
        //     ease: "slow(0.7,0.7,true)",
        //     stagger:5,

        //     scrollTrigger:{
        //         trigger:letterRef.current,

        //         toggleActions: "play none none none reverse",
                
        //         markers: true,
                
        //         start: "top 0%",
        //         end:"top -400%",
        //         scrub:1,
        //         pin:true

        //     }


            

        // })

        //             tl.from(".paraTwo .word",{
        //     opacity:0,
        //     // duration:3,
        //     // scale:0.5,
        //     delay:6,
        //     // x:100,
        //     filter: "blur(10px)",
            
        //     ease: "slow(0.7,0.7,true)",
        //     stagger:5,

        //     scrollTrigger:{
        //         trigger:letterRef.current,

        //         toggleActions: "play none none none reverse",
                
        //         markers: true,
                
        //        start: "top 0%",
        //         end:"top -400%",
        //         scrub:1,
        //         pin:true

        //     }


            

        // })



        //     tl.from(".paraTwo",{
        //     opacity:0,
        //     duration:3,
        //     // scale:0.5,
        //     delay:6,
        //     y:100,
        //     filter: "blur(10px)",
            
        //     ease: "slow(0.7,0.7,true)",

        //     scrollTrigger:{
        //         trigger:letterRef.current,

        //         toggleActions: "play none none none reverse",
                
        //         markers: true,
                
        //         start: "top 30%",
        //         end:"top 60%",
        //         scrub:2,    

        //     }


            

        // })

        //             tl.from(".paraThree",{
        //     opacity:0,
        //     duration:3,
        //     // scale:0.5,
        //     delay:6,
        //     y:100,
        //     filter: "blur(10px)",
            
        //     ease: "slow(0.7,0.7,true)",

        //     scrollTrigger:{
        //         trigger:letterRef.current,

        //         toggleActions: "play none none none reverse",
                
        //         markers: true,
                
        //         start: "top 5%",
        //         end:"top 75%",
        //         scrub:2,    

        //     }


            

        // })

        //                     tl.from(".paraFour",{
        //     opacity:0,
        //     duration:3,
        //     // scale:0.5,
        //     delay:6,
        //     y:100,
        //     filter: "blur(10px)",
            
        //     ease: "slow(0.7,0.7,true)",

        //     scrollTrigger:{
        //         trigger:letterRef.current,

        //         toggleActions: "play none none none reverse",
                
        //         markers: true,
                
        //         start: "top -10%",
        //         end:"top 100%",
        //         scrub:2,    

        //     }


            

        // })



        

},{scope: letterRef });

useGSAP(() => {
    
    // 1. Create ONE timeline with ONE ScrollTrigger inside the hook
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: letterRef.current,
            toggleActions: "play none none none reverse",
            // markers: true,
            start: "top 0%",
            end: "top -400%",
            scrub: 1,
            pin: true
        }
    });

    // 2. Chain the animations directly to 'tl'
    tl.from(".paraOne .word", {
        opacity: 0,
        filter: "blur(10px)",
        ease: "slow(0.7,0.7,true)",
        stagger: 0.1 
    })
    // GSAP automatically waits for paraOne to finish before starting paraTwo
    .from(".paraTwo .word", {
        opacity: 0,
        filter: "blur(10px)",
        ease: "slow(0.7,0.7,true)",
        stagger: 0.1
    });

}, { scope: letterRef });

useGSAP(() => {
    
    // 1. Create ONE timeline with ONE ScrollTrigger inside the hook
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: letterRef.current,
            toggleActions: "play none none none reverse",
            // markers: true,
start: "50% 50%", 
            
            end: "bottom -400%",
            scrub: 1,
            pin: true
        }
    });

    // 2. Chain the animations directly to 'tl'
    tl.from(".paraThree .word", {
        opacity: 0,
        filter: "blur(10px)",
        ease: "slow(0.7,0.7,true)",
        stagger: 0.1 
    })
    // GSAP automatically waits for paraOne to finish before starting paraTwo
    .from(".paraFour .word", {
        opacity: 0,
        filter: "blur(10px)",
        ease: "slow(0.7,0.7,true)",
        stagger: 0.1
    });

}, { scope: letterRef });

useGSAP(() => {
        
        // 1. Animate the section titles
        gsap.from(".midSectionTitle", {
            scrollTrigger: {
                trigger: ".midSectionTitle",
                start: "top 80%", // Starts when title is 80% down the screen
                toggleActions: "play none none reverse",
            },
            y: 50,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        });

        // 2. Animate all cards individually as they scroll into view
        // This targets all 4 of your cards at once
        const cards = gsap.utils.toArray('.cardOne, .cardTwo, .lastCard');
        
        cards.forEach((card) => {
            gsap.from(card, {
                scrollTrigger: {
                    trigger: card,
                    start: "top 85%", // Starts a bit lower so the user sees it slide up
                    toggleActions: "play none none reverse",
                },
                y: 80, // Slides up from 80px below
                opacity: 0,
                duration: 1,
                ease: "power2.out"
            });
        });

    }, { scope: section2Ref });















};

export default useSorryMojoAnimations;
