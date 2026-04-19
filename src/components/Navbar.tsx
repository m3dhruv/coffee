'use client';

import { motion, useScroll, useTransform } from 'framer-motion';

export default function Navbar() {
  const { scrollY } = useScroll();
  const backgroundColor = useTransform(
    scrollY,
    [0, 100],
    ['rgba(0, 0, 0, 0)', 'rgba(0, 0, 0, 0.8)']
  );

  const backdropBlur = useTransform(
    scrollY,
    [0, 100],
    ['blur(0px)', 'blur(8px)']
  );

  return (
    <motion.nav 
      style={{ backgroundColor, backdropFilter: backdropBlur, WebkitBackdropFilter: backdropBlur }}
      className="fixed top-0 left-0 w-full z-[100] px-6 md:px-12 py-6 flex justify-between items-center transition-colors duration-300 border-b border-white/5"
    >
      <div className="text-white font-bold tracking-widest lowercase text-lg">
        d. roastery
      </div>
      <div className="hidden md:flex gap-8 text-white/60 text-sm tracking-widest uppercase font-light">
        <a href="#" className="hover:text-white hover:text-[#8B9467] transition-colors">The Craft</a>
        <a href="#" className="hover:text-white hover:text-[#8B9467] transition-colors">Menu</a>
        <a href="#" className="hover:text-white hover:text-[#8B9467] transition-colors">Visit</a>
      </div>
      <button className="text-white/80 hover:text-white tracking-widest uppercase text-sm border border-white/20 hover:border-white px-4 py-2 transition-all">
        Order Now
      </button>
    </motion.nav>
  );
}
