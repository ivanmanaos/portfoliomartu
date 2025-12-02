import React from 'react';
import Underline from './Underline';
import TagTilt from './TagTilt';
import ArrowHand from './ArrowHand';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="section" id="hero">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div className="relative">
          <div className="rounded-xl overflow-hidden shadow-sm border border-[#e0dbe6]">
            <img
              className="w-full aspect-video object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA8kwdQ8573whC3_HJvqGsljS3TkIsMtGUFnzEcbM7XX83cd7dW3OKuUOgomm0tNUYUkZ-ujyiN_QKfi4eyC3MTAZ93Cbjk-dzk4L_v2Bm3qd8KNtEafWw3r3MZu70M3iE06SRQDv40nkOrXRTM5_iyEhRF29KXUAr9qYydIYE6Gox6dNLgsMVll-f_WJjMw1EXyuzR8VRPeN-MqEGCms_bvTW3D1XnLPadLQ7owPD70WEPwnoXZH65vQXvyflSNC9Jj2q6uTIclyk"
              alt="Martina"
            />
          </div>
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="absolute -top-4 -left-6">
            <TagTilt>Martina</TagTilt>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
            className="absolute -bottom-6 left-6 rotate-6">
            <ArrowHand />
          </motion.div>
        </div>
        <div className="space-y-5">
          <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-4xl md:text-5xl font-black tracking-tight">
            <Underline>Game Developer</Underline>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
            className="text-base md:text-lg text-[#141118]">
            Programadora de videojuegos con enfoque en crear experiencias inmersivas y sistemas de juego pulidos. Combina código y diseño para dar vida a ideas.
          </motion.p>
          <a href="#proyectos" className="btn-band h-12 px-5 rounded-lg inline-flex items-center justify-center text-base">Ver Proyectos</a>
        </div>
      </div>
    </section>
  );
}
