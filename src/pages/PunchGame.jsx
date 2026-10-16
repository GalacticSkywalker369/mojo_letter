import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './PunchGame.css';

// ONLY import your custom face and speech here.
// Make sure "face.png" and "speech.mp3" actually exist in your src/assets/ folder!
import customFace from '../assets/Face.png';
import customSpeechAudio from '../assets/speech.mp3';
import customVest from '../assets/vest.png';
import customFist from '../assets/fist.png';

export default function PunchGame() {
    const navigate = useNavigate();

    const [gameState, setGameState] = useState('start');
    const [score, setScore] = useState(0);
    const [time, setTime] = useState(0);
    const [brain, setBrain] = useState(100);
    const [isMuted, setIsMuted] = useState(false);

    const [badmanAnim, setBadmanAnim] = useState('');
    const [leftArmAnim, setLeftArmAnim] = useState('');
    const [rightArmAnim, setRightArmAnim] = useState('');

    const timerRef = useRef(null);
    const timeRef = useRef(0);
    const talkRef = useRef(0);
    const punchReady = useRef(true);

    const audioSpeech = useRef(null);
    const audioPunch = useRef(null);

    const startGame = () => {
        setGameState('playing');
        setScore(0);
        setTime(0);
        setBrain(100);
        timeRef.current = 0;
        talkRef.current = 0;

        if (audioSpeech.current) {
            audioSpeech.current.currentTime = 0;
            audioSpeech.current.play().catch(e => console.log(e));
        }

        timerRef.current = setInterval(gameTick, 250);
    };

    const gameTick = () => {
        timeRef.current += 1;
        setTime(Math.floor(timeRef.current / 4));

        if (punchReady.current) {
            talkRef.current += 1.5;
            const newBrain = 100 - talkRef.current;

            if (newBrain < 1) {
                gameOver();
            } else {
                setBrain(newBrain);
            }
        }
    };

    const gameOver = () => {
        setGameState('gameover');
        clearInterval(timerRef.current);
        if (audioSpeech.current) audioSpeech.current.pause();
    };

    const handlePunch = (side) => {
        if (!punchReady.current || gameState !== 'playing') return;
        punchReady.current = false;

        if (audioPunch.current) {
            audioPunch.current.currentTime = 0;
            audioPunch.current.play().catch(e => console.log(e));
        }
        if (audioSpeech.current) audioSpeech.current.pause();

        setTimeout(() => {
            if (gameState === 'playing' && audioSpeech.current) {
                audioSpeech.current.play().catch(e => console.log(e));
            }
        }, 500);

        if (side === 'left') {
            setLeftArmAnim('punch');
            setBadmanAnim('punched left');
        } else {
            setRightArmAnim('punch');
            setBadmanAnim('punched right');
        }

        talkRef.current = Math.max(0, talkRef.current - 10);
        setScore(prev => prev + 10);

        setTimeout(() => {
            setLeftArmAnim('');
            setRightArmAnim('');
        }, 200);

        setTimeout(() => {
            setBadmanAnim('');
            punchReady.current = true;
        }, 200);
    };

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.ctrlKey) {
                if (e.location === 1) handlePunch('left');
                if (e.location === 2) handlePunch('right');
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [gameState]);

    useEffect(() => {
        return () => clearInterval(timerRef.current);
    }, []);

    const toggleMute = () => {
        setIsMuted(!isMuted);
    };

    return (
        <div className="punch-game-body">

            <audio ref={audioSpeech} src={customSpeechAudio} loop muted={isMuted} />
            {/* Kept original URL for punch sound as audio usually doesn't have strict hotlink blocking */}
            <audio ref={audioPunch} src="https://assets.w23.fr/audio/punch.ogg" muted={isMuted} />

            <button id="mute" className={isMuted ? 'on' : ''} onClick={toggleMute}></button>
            <button className="back-btn" onClick={() => navigate('/sorryMoulshree')}>Back</button>

            <div id="scene">
                <div className="optionsbar" id="topbar">
                    <div className="left"><div id="time">{time}</div></div>
                    <div className="right"><div id="score">{score}</div></div>
                </div>

                <div id="talk" style={{ height: `${brain}%` }}></div>

                <main>
                    <div id="badman" className={`${badmanAnim} ${punchReady.current ? 'talk' : ''}`}>
                        {/* 2. USE LOCAL VEST */}
                        <div
                            className="vest"
                            style={{ backgroundImage: `url(${customVest})` }}
                        ></div>
                        {/* 3. USE LOCAL FACE */}
                        <div
                            className="head"
                            style={{
                                backgroundImage: `url(${customFace})`,
                                filter: "url('#swirl')"
                            }}
                        ></div>
                    </div>

                    <div id="player" className={gameState !== 'playing' ? 'hidden' : ''}>
                        <div className="weapons">
                            <div className="active" id="arms">
                                <div className={`leftarm ${leftArmAnim}`}>
                                    {/* 4. USE LOCAL FISTS */}
                                    <div className="hand" style={{ backgroundImage: `url(${customFist})` }}></div>
                                </div>
                                <div className={`rightarm ${rightArmAnim}`}>
                                    <div className="hand" style={{ backgroundImage: `url(${customFist})` }}></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>

                <div className="optionsbar" id="bottombar">
                    <div className="left"><button id="punch-left" onClick={() => handlePunch('left')}></button></div>
                    <div className="right"><button id="punch-right" onClick={() => handlePunch('right')}></button></div>
                </div>
            </div>

            {gameState !== 'playing' && (
                <div id="overlay">
                    {gameState === 'start' && (
                        <div className="start">
                            <h1>STRESS<br />RELIEF!</h1>
                            <p>Make him shut up</p>
                            <div className="instructions">[CTRL] to punch</div>
                            <button id="start" onClick={startGame}>LET'S GO!</button>
                        </div>
                    )}
                    {gameState === 'gameover' && (
                        <div className="gameover">
                            <h1>GAME OVER!</h1>
                            <h2 className="score">{score * time} points</h2>
                            <h3>You can always try again...</h3>
                            <button id="reload" onClick={startGame}>TRY AGAIN</button>
                        </div>
                    )}
                </div>
            )}

            <svg style={{ position: 'absolute', width: 0, height: 0, pointerEvents: 'none' }}>
                <filter id="swirl">
                    <feTurbulence baseFrequency="0.01" numOctaves="1" result="wrap" type="fractalNoise"></feTurbulence>
                    <feDisplacementMap
                        id="distord"
                        in="SourceGraphic"
                        in2="wrap"
                        scale={score / 10}
                        xChannelSelector="R"
                        yChannelSelector="B"
                    ></feDisplacementMap>
                </filter>
            </svg>
        </div>
    );
}