'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

const FRAME_COUNT = 120;

export default function MatchaScrollSequence() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loadedCount, setLoadedCount] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  // Framer Motion scroll hooks
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // Preload images
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loaded = 0;

    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.src = `/sequence/frame_${i}.jpg`;
      img.onload = () => {
        loaded++;
        setLoadedCount(loaded);
        if (loaded === FRAME_COUNT) {
          setIsLoaded(true);
        }
      };
      img.onerror = () => {
        console.error(`Failed to load image: /sequence/frame_${i}.jpg`);
        loaded++;
        setLoadedCount(loaded);
        if (loaded === FRAME_COUNT) {
          setIsLoaded(true);
        }
      };
      loadedImages.push(img);
    }
    setImages(loadedImages);
  }, []);

  // Draw on canvas based on scroll
  useEffect(() => {
    if (!isLoaded || !canvasRef.current || images.length === 0) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Handle resizing
    const resizeCanvas = () => {
      // Set actual canvas size to window size for sharp rendering
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      renderFrame(Math.floor(smoothProgress.get() * (FRAME_COUNT - 1)));
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas(); // initial sizing

    // Render a specific frame
    function renderFrame(frameIndex: number) {
      if (!ctx || !canvas || !images[frameIndex]) return;
      
      const img = images[frameIndex];
      
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Calculate object-fit: cover logic
      const hRatio = canvas.width / img.width;
      const vRatio = canvas.height / img.height;
      const ratio = Math.max(hRatio, vRatio); // Use max for cover
      
      const centerShift_x = (canvas.width - img.width * ratio) / 2;
      const centerShift_y = (canvas.height - img.height * ratio) / 2;  
      
      ctx.drawImage(
        img,
        0, 0, img.width, img.height,
        centerShift_x, centerShift_y, img.width * ratio, img.height * ratio
      );
    }

    // Subscribe to smooth progress changes
    const unsubscribe = smoothProgress.on('change', (latest) => {
      const frameIndex = Math.floor(latest * (FRAME_COUNT - 1));
      requestAnimationFrame(() => renderFrame(frameIndex));
    });

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      unsubscribe();
      // Optional: Clear canvas on unmount
      ctx.clearRect(0, 0, canvas?.width || 0, canvas?.height || 0);
    };
  }, [isLoaded, images, smoothProgress]);

  return (
    <div ref={containerRef} className="relative bg-black" style={{ height: isLoaded ? '400vh' : '100vh' }}>
      {!isLoaded ? (
        <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center bg-black text-white/90 z-50">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-center"
          >
            <motion.div 
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="text-xs md:text-sm tracking-[0.4em] text-white/50 mb-6 lowercase"
            >
              d. roastery
            </motion.div>
            <div className="text-6xl md:text-8xl font-light tracking-tighter mb-8 tabular-nums">
              {Math.round((loadedCount / FRAME_COUNT) * 100)}<span className="text-white/20">%</span>
            </div>
            <div className="w-48 md:w-64 h-[1px] bg-white/10 relative overflow-hidden">
              <motion.div 
                className="absolute top-0 left-0 h-full bg-white"
                initial={{ width: "0%" }}
                animate={{ width: `${(loadedCount / FRAME_COUNT) * 100}%` }}
                transition={{ ease: "circOut", duration: 0.3 }}
              />
            </div>
          </motion.div>
        </div>
      ) : (
        <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
          {/* Canvas */}
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full"
          />

          {/* Scroll Indicator */}
          <ScrollIndicator progress={smoothProgress} />

          {/* Text Overlays */}
          <div className="relative z-10 w-full max-w-7xl px-6 md:px-12 mx-auto h-full pointer-events-none">
            
            {/* Beat A: 0-20% */}
            <TextBeat 
              progress={smoothProgress}
              start={0}
              end={0.2}
              className="flex flex-col items-center justify-center h-full text-center"
            >
              <h1 className="text-5xl md:text-7xl lg:text-9xl font-bold tracking-tight text-white/90 mb-4 lowercase">
                d. roastery signature pour
              </h1>
              <p className="text-xl md:text-2xl text-white/60 font-light max-w-2xl">
                Experience the harmony of earthy matcha and bold espresso.
              </p>
            </TextBeat>

            {/* Beat B: 25-45% */}
            <TextBeat 
              progress={smoothProgress}
              start={0.25}
              end={0.45}
              className="flex flex-col items-start justify-center h-full text-left"
            >
              <h2 className="text-4xl md:text-6xl lg:text-8xl font-bold tracking-tight text-white/90 mb-4">
                EARTH & ICE
              </h2>
              <p className="text-lg md:text-xl text-white/60 font-light max-w-md">
                Crystalline ice suspended in motion, cooling the vibrant, stone-milled base.
              </p>
            </TextBeat>

            {/* Beat C: 50-70% */}
            <TextBeat 
              progress={smoothProgress}
              start={0.5}
              end={0.7}
              className="flex flex-col items-end justify-center h-full text-right"
            >
              <div className="max-w-md flex flex-col items-end">
                <h2 className="text-4xl md:text-6xl lg:text-8xl font-bold tracking-tight text-white/90 mb-4">
                  THE BOLD CONTRAST
                </h2>
                <p className="text-lg md:text-xl text-white/60 font-light text-right">
                  A rich, dark roasted espresso shot cascading through the air, ready to pierce the creamy milk layer.
                </p>
              </div>
            </TextBeat>

            {/* Beat D: 75-95% */}
            <TextBeat 
              progress={smoothProgress}
              start={0.75}
              end={0.95}
              className="flex flex-col items-center justify-center h-full text-center"
            >
              <h2 className="text-5xl md:text-7xl lg:text-9xl font-bold tracking-tight text-white/90 mb-4">
                TASTE THE ART
              </h2>
              <p className="text-xl md:text-2xl text-white/60 font-light mb-8 lowercase">
                crafted by d. roastery
              </p>
              <button className="px-8 py-4 border border-white/30 text-white hover:bg-white hover:text-black transition-colors duration-300 tracking-widest uppercase text-sm pointer-events-auto">
                Order Now
              </button>
            </TextBeat>

          </div>
        </div>
      )}
    </div>
  );
}

// Sub-component for individual text beats
function TextBeat({ 
  progress, 
  start, 
  end, 
  children, 
  className 
}: { 
  progress: any, 
  start: number, 
  end: number, 
  children: React.ReactNode,
  className?: string
}) {
  const opacity = useTransform(
    progress,
    [start, start + 0.1, end - 0.1, end],
    [0, 1, 1, 0]
  );

  const y = useTransform(
    progress,
    [start, start + 0.1, end - 0.1, end],
    [20, 0, 0, -20]
  );

  return (
    <motion.div 
      style={{ opacity, y }} 
      className={`absolute inset-0 ${className}`}
    >
      {children}
    </motion.div>
  );
}

// Sub-component for the scroll indicator at the start
function ScrollIndicator({ progress }: { progress: any }) {
  const opacity = useTransform(progress, [0, 0.1], [1, 0]);
  
  return (
    <motion.div 
      style={{ opacity }}
      className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center text-white/60 pointer-events-none z-20"
    >
      <span className="text-xs uppercase tracking-[0.2em] mb-2 font-light">Scroll to Explore</span>
      <div className="w-[1px] h-12 bg-gradient-to-b from-white/60 to-transparent" />
    </motion.div>
  );
}
