'use client';

import { motion } from 'framer-motion';

export default function PageSections() {
  return (
    <div className="bg-black text-white relative z-20">

      {/* The Craft Section */}
      <section className="py-32 px-6 md:px-12 max-w-7xl mx-auto border-t border-white/10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h3 className="text-sm tracking-[0.3em] text-[#8B9467] mb-4 uppercase">The Craft</h3>
            <h2 className="text-4xl md:text-6xl font-light mb-8">
              Meticulous Roasting.<br />Zero Compromise.
            </h2>
            <p className="text-white/60 text-lg md:text-xl font-light mb-6">
              At d. roastery, we believe coffee is a canvas. Every bean is ethically sourced, roasted to its absolute peak, and pulled with scientific precision.
            </p>
            <p className="text-white/60 text-lg md:text-xl font-light">
              Our signature Dirty Matcha bridges two worlds—the ancient tranquility of stone-milled Japanese green tea and the violent, beautiful energy of modern espresso extraction.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="aspect-square bg-[#111] relative overflow-hidden rounded-sm group flex items-center justify-center border border-white/10 hover:border-[#8B9467] transition-colors duration-500"
          >
            <img
              src="/roastery_craft.png"
              alt="Artisan Roastery"
              className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10 text-[#8B9467] tracking-[0.5em] text-sm uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-y-4 group-hover:translate-y-0">
              Artisan Roastery
            </div>
          </motion.div>
        </div>
      </section>

      {/* The Menu Section */}
      <section className="py-32 px-6 md:px-12 bg-[#050505]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center text-center mb-24"
          >
            <h3 className="text-sm tracking-[0.3em] text-[#8B9467] mb-4 uppercase">Signatures</h3>
            <h2 className="text-4xl md:text-6xl font-light">The Menu</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Iced Dirty Matcha",
                desc: "Ceremonial grade matcha, oat milk, double ristretto.",
                price: "$7.50"
              },
              {
                title: "V60 Pour Over",
                desc: "Single-origin Ethiopian Yirgacheffe, floral and bright.",
                price: "$6.00"
              },
              {
                title: "Nitro Cold Brew",
                desc: "Steeped 24 hours, infused with nitrogen for a creamy finish.",
                price: "$5.50"
              }
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="group border border-white/10 p-10 hover:bg-white/5 hover:border-[#8B9467] transition-colors duration-500 cursor-pointer"
              >
                <div className="flex justify-between items-start mb-6">
                  <h4 className="text-2xl font-light group-hover:text-[#8B9467] transition-colors duration-500">{item.title}</h4>
                  <span className="text-white/40 tracking-widest">{item.price}</span>
                </div>
                <p className="text-white/50 font-light leading-relaxed">
                  {item.desc}
                </p>
                <div className="mt-12 h-[1px] w-12 bg-white/20 group-hover:w-full group-hover:bg-[#8B9467] transition-all duration-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer / Visit Us */}
      <footer className="py-24 px-6 md:px-12 border-t border-white/10 bg-black text-center md:text-left">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <h2 className="text-3xl font-light tracking-tight mb-6 lowercase">d. roastery</h2>
            <p className="text-white/40 font-light max-w-sm mx-auto md:mx-0">
              Pushing the boundaries of modern coffee culture. One perfect pour at a time.
            </p>
          </div>

          <div>
            <h4 className="text-sm tracking-[0.2em] text-[#8B9467] mb-6 uppercase">Visit Us</h4>
            <ul className="space-y-3 text-white/70 font-light">
              <li>Vandematram, Ahmedabad</li>
              <li className="pt-4 text-white">Mon - Sun: 7AM - 7PM</li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm tracking-[0.2em] text-[#8B9467] mb-6 uppercase">Connect</h4>
            <ul className="space-y-3 text-white/70 font-light">
              <li><a href="#" className="hover:text-[#8B9467] transition-colors">Instagram</a></li>
              <li><a href="#" className="hover:text-[#8B9467] transition-colors">Twitter</a></li>
              <li><a href="#" className="hover:text-[#8B9467] transition-colors">Journal</a></li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-white/30 text-xs tracking-widest">
          <p>© {new Date().getFullYear()} d. roastery. All rights reserved.</p>
          <p className="mt-4 md:mt-0">Designed with passion.</p>
        </div>
      </footer>
    </div>
  );
}
