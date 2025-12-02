import React from 'react';
import { motion } from 'framer-motion';

export default function Experience() {
  return (
    <section className="section" id="experiencia">
      <h2 className="text-[22px] font-bold tracking-tight mb-4">Experiencia</h2>
      <div className="grid md:grid-cols-2 gap-6 items-start">
        <div className="space-y-2">
          <p className="text-base font-bold">Proyecto SharkArts</p>
          <p className="text-sm text-[#756189]">
            SharkArts fue desarrollado en ORT y presentado en <span className="mark-underline">MVP Experience</span> y <span className="mark-underline">TIC Experience</span>. Es uno de mis logros más sólidos como programadora de videojuegos, demostrando dominio de mecánicas, sistemas y presentación.
          </p>
        </div>
        <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="rounded-lg overflow-hidden border border-[#e0dbe6]">
          <img
            className="w-full aspect-video object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCX31ayqU9L3ghaOhdHpti57rdw_62ihjd-164EWOVk-RTyHHkFhRpsfV3UXhX6qQokIJQkNeChUl1RQ5dUALZjIe8M6dbTWVRh2vFfWIJvsEJ0yGzxhrjr75hmn7rnVF2USHpxmHeTRYVJ2IK-7CQ_IjIFL2l_ux5n52l1w432gnwmDUlL5BtAwL5p_Cnztc2GzNq1P3YipIMBEau4KKopLdraoVayCx3t34NWk8TiUW51K5WBsxv6tcEUkbBiUDnRbu-M1qRNSto"
            alt="SharkArts"
          />
        </motion.div>
      </div>
    </section>
  );
}
