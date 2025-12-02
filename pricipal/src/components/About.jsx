import React from 'react';
import { motion } from 'framer-motion';
import Underline from './Underline';

export default function About() {
  return (
    <section className="section" id="acerca">
      <h2 className="text-[22px] font-bold tracking-tight mb-3">Sobre Mí</h2>
      <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
        className="text-base leading-relaxed">
        Realicé el curso <Underline>Madrijim</Underline>, programa de capacitación para jóvenes líderes dentro de organizaciones juveniles judías. También completé exámenes internacionales de <Underline>Cambridge</Underline>. Me apasiona crear experiencias interactivas y aprender continuamente.
      </motion.p>
    </section>
  );
}
