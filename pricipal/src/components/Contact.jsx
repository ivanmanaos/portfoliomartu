import React from 'react';

export default function Contact() {
  return (
    <section className="section" id="contacto">
      <h2 className="text-[22px] font-bold tracking-tight mb-4">Contacto</h2>
      <form className="max-w-md space-y-4">
        <label className="block">
          <p className="text-base font-medium mb-2">Correo Electrónico</p>
          <input type="email" placeholder="Tu correo electrónico" className="w-full h-14 rounded-lg border border-[#e0dbe6] p-4" />
        </label>
        <label className="block">
          <p className="text-base font-medium mb-2">Mensaje</p>
          <textarea placeholder="Tu mensaje" className="w-full h-28 rounded-lg border border-[#e0dbe6] p-4" />
        </label>
        <button type="button" className="btn-band h-12 px-5 rounded-lg inline-flex items-center justify-center text-base">Enviar</button>
      </form>
    </section>
  );
}
