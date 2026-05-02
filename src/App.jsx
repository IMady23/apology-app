import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import './index.css';

const ProgressIndicator = ({ step }) => {
  return (
    <div className="progress-indicator">
      {[1, 2, 3].map(s => (
        <div key={s} className={`progress-dot ${step >= s ? 'active' : ''}`} />
      ))}
    </div>
  );
};

export default function App() {
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [isShaking, setIsShaking] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const [noClicks, setNoClicks] = useState(0);
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });

  const handleNext = (e) => {
    e.preventDefault();
    const sanitizedInput = name.trim().toLowerCase();
    
    if (sanitizedInput === 'manaswini') {
      setError('');
      setIsSuccess(true);
      // Personal unlock moment: soft glow, scale up, then transition
      setTimeout(() => {
        setStep(2);
        setIsSuccess(false);
      }, 400);
    } else {
      setError("This page isn’t for you 🙂 (Enter your name correctly)");
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 500);
    }
  };

  const handleYes = () => {
    setStep(3);
  };

  const handleNoInteraction = (e) => {
    e.preventDefault();
    if (noClicks >= 3) return; // Stop moving after 3 dodges
    
    setNoClicks((prev) => prev + 1);

    // Keep within bounds
    const newX = (Math.random() * 200) - 100;
    const newY = (Math.random() * 120) - 60;
    setNoPosition({ x: newX, y: newY });
  };

  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    in: { opacity: 1, y: 0 },
    out: { opacity: 0, y: -20 }
  };

  const pageTransition = {
    type: 'tween',
    ease: 'anticipate',
    duration: 0.5
  };

  // Typewriter effect component
  const TypewriterLine = ({ text, delay = 0, showCursor = false }) => {
    const characters = Array.from(text);
    return (
      <motion.span
        initial="hidden"
        animate="visible"
        variants={{
          visible: { transition: { staggerChildren: 0.04, delayChildren: delay } }
        }}
      >
        {characters.map((char, index) => (
          char === '\n' ? <br key={index} /> :
          <motion.span
            key={index}
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1 }
            }}
          >
            {char}
          </motion.span>
        ))}
        {showCursor && (
          <motion.span
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1 }
            }}
          >
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
              style={{ 
                display: 'inline-block', 
                width: '2px', 
                backgroundColor: 'var(--color-text)', 
                height: '1.1em', 
                verticalAlign: 'middle', 
                marginLeft: '4px',
                marginBottom: '2px'
              }}
            />
          </motion.span>
        )}
      </motion.span>
    );
  };

  const FloatingEmojis = () => {
    const emojis = ['🥺', '🌸', '✨', '🌻', '🍃', '☁️', '🕊️', '🪴', '🌟', '🤍'];
    return (
      <div className="floating-emojis-container">
        {[...Array(15)].map((_, i) => {
          const emoji = emojis[Math.floor(Math.random() * emojis.length)];
          const size = Math.random() * 20 + 15;
          const left = Math.random() * 100;
          const delay = Math.random() * 5;
          const duration = Math.random() * 10 + 15;
          return (
            <motion.div
              key={i}
              className="floating-emoji"
              initial={{ y: "100vh", opacity: 0 }}
              animate={{
                y: ["100vh", "-20vh"],
                opacity: [0, 0.8, 0.8, 0],
                x: [0, Math.random() * 100 - 50, 0]
              }}
              transition={{
                duration: duration,
                repeat: Infinity,
                delay: delay,
                ease: "linear"
              }}
              style={{
                left: `${left}vw`,
                fontSize: `${size}px`
              }}
            >
              {emoji}
            </motion.div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="app-container">
      <ProgressIndicator step={step} />
      {step === 3 && <FloatingEmojis />}
      
      <AnimatePresence mode="wait">
        
        {/* SCREEN 1 */}
        {step === 1 && (
          <motion.div
            key="step1"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
          >
            <h1>Hey… can you read this once?</h1>
            <form onSubmit={handleNext}>
              <motion.input
                type="text"
                className="input-field"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => { 
                  setName(e.target.value); 
                  if (error) setError(''); 
                }}
                autoFocus
                animate={isShaking ? { x: [-10, 10, -8, 8, -5, 5, 0] } : (isSuccess ? { scale: 1.05 } : { x: 0, scale: 1 })}
                transition={{ duration: isSuccess ? 0.3 : 0.4 }}
                style={{ 
                  borderColor: error ? 'var(--color-error)' : (isSuccess ? 'var(--color-primary)' : ''),
                  borderWidth: (error || isSuccess) ? '2px' : '',
                  boxShadow: isSuccess ? '0 0 15px rgba(133, 193, 233, 0.5)' : ''
                }}
              />
              <AnimatePresence>
                {error && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }} 
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    style={{ color: 'var(--color-error)', fontSize: '0.9rem', marginBottom: '1rem', textAlign: 'center', fontWeight: 500 }}
                  >
                    {error}
                  </motion.div>
                )}
              </AnimatePresence>
              <motion.button 
                type="submit" 
                className="btn btn-primary"
                disabled={!name.trim()}
                whileHover={name.trim() ? { scale: 1.03, boxShadow: "0 8px 20px rgba(133, 193, 233, 0.4)" } : {}}
              >
                Continue <ArrowRight size={20} />
              </motion.button>
            </form>
          </motion.div>
        )}

        {/* SCREEN 2 */}
        {step === 2 && (
          <motion.div
            key="step2"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
          >
            <h1>Do you forgive me?</h1>
            
            <div className="button-group">
              <motion.button 
                onClick={handleYes} 
                className="btn btn-primary" 
                style={{ position: 'relative', zIndex: 2 }}
                whileHover={{ scale: 1.03, boxShadow: "0 8px 20px rgba(133, 193, 233, 0.4)" }}
              >
                Yes, I forgive you 🙂
              </motion.button>

              <motion.button 
                onMouseEnter={handleNoInteraction}
                onClick={handleNoInteraction}
                className="btn btn-secondary"
                animate={noClicks > 0 && noClicks < 3 ? {
                  x: noClicks === 1 ? [-8, 8, -8, 8, 0, noPosition.x] : noPosition.x,
                  y: noClicks === 1 ? [0, 0, 0, 0, 0, noPosition.y] : noPosition.y,
                } : (noClicks >= 3 ? { x: noPosition.x, y: noPosition.y } : { x: 0, y: 0 })}
                transition={{ 
                  duration: noClicks === 1 ? 0.6 : 0.3, 
                  ease: "easeInOut" 
                }}
                whileHover={noClicks < 3 ? { scale: 0.95 } : { scale: 1.03, boxShadow: "0 5px 15px rgba(0,0,0,0.1)" }}
                style={{ position: 'relative', zIndex: 10 }}
              >
                No… not yet 😐
              </motion.button>
            </div>

            <AnimatePresence mode="wait">
              {noClicks > 0 && noClicks < 3 && (
                <motion.div 
                  key="msg-think"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="message-alert"
                  style={{ marginTop: '1.5rem' }}
                >
                  Think once again… I really didn’t mean to hurt you.
                </motion.div>
              )}
              {noClicks >= 3 && (
                <motion.div 
                  key="msg-choice"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="message-alert"
                  style={{ marginTop: '1.5rem', background: 'rgba(133, 193, 233, 0.15)', color: 'var(--color-text)' }}
                >
                  Okay… your choice. I still mean what I said.
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {/* SCREEN 3 */}
        {step === 3 && (
          <motion.div
            key="step3"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
            className="letter-container"
          >
            {(() => {
              const paragraphs = [
                { text: `Hello ${name || 'Manaswini'},`, className: 'letter-greeting', type: 'typewriter' },
                { text: "Nijam ga cheptunna… last 2 days lo mana madhya jarigindhi naaku kuda full ga ardham kaaledu.", type: 'typewriter' },
                { text: "Konni messages mis-interpret ayyayi emo, leda na situation baaleakapovadam valla… but end result okkate — ninnu hurt chesa.", type: 'typewriter' },
                { text: "And adhi na thappu.", type: 'fade' },
                { text: "2 days back manchiga unnam… sudden ga ila ayipovadam chala off ga anipinchindhi.\nNinna night kuda chala heavy ga feel ayya… reason clear ga teliyakapoina.", type: 'fade' },
                { text: "“Nuvve chesko, nannu em adagaku” ani nuv anaga…\nadhi naaku chala strong ga hit ayyindhi.\nNenu antha wrong em chesana ani alochistune unna.", type: 'fade' },
                { text: "Maybe na replies lo mistakes undachu.\nBut nenu justify cheyatledhu.", type: 'fade' },
                { text: "Just… sorry cheptunna.", type: 'fade' },
                { text: "Simple ga cheppali ante —\nnenu ninnu hurt cheyali ani cheyyaledu.", type: 'fade' },
                { text: "If you’re okay,\nlet’s talk once… normal ga.", type: 'fade' }
              ];

              let cumulativeDelay = 0.5;
              const typeStagger = 0.04; // 40ms per character
              const typePause = 0.5; 
              const fadeStagger = 0.08; // 80ms stagger for fade paragraphs

              return (
                <>
                  <div className={paragraphs[0].className}>
                    <TypewriterLine text={paragraphs[0].text} delay={cumulativeDelay} />
                  </div>
                  
                  <div className="letter-content">
                    {paragraphs.slice(1).map((para, index) => {
                      const actualIndex = index + 1; // offset because of slice
                      
                      if (para.type === 'typewriter') {
                        cumulativeDelay += paragraphs[index].text.length * typeStagger + typePause;
                        const isLastTypewriter = paragraphs[actualIndex + 1]?.type !== 'typewriter';
                        
                        return (
                          <p key={index}>
                            <TypewriterLine 
                              text={para.text} 
                              delay={cumulativeDelay} 
                              showCursor={isLastTypewriter} 
                            />
                          </p>
                        );
                      } else {
                        // Fade in paragraphs
                        cumulativeDelay += fadeStagger;
                        return (
                          <motion.p 
                            key={index}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: cumulativeDelay, duration: 0.6, ease: "easeOut" }}
                          >
                            {para.text.split('\n').map((line, i, arr) => (
                              <span key={i}>{line}{i < arr.length - 1 && <br/>}</span>
                            ))}
                          </motion.p>
                        );
                      }
                    })}
                  </div>
                  
                  {(() => {
                    cumulativeDelay += fadeStagger * 2;
                    return (
                      <motion.div 
                        className="letter-footer"
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: cumulativeDelay, duration: 0.8 }}
                      >
                        No pressure… just felt like saying this.
                      </motion.div>
                    );
                  })()}
                </>
              );
            })()}
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}
