import React from 'react';

const items = [
  { title: 'Proyecto 1', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCb75eScAv7Vkv4YAG7Hk9oj8jHbyiiyv-zS5V47j9fs8yNKohUtZPA9CEnWgWIEZiSVT6ddtO9LtJ7WWOtXFfjnlRbEAVUjSq-T2fCLP5izEWmUNixUv-nkO7XFhVFmWWNKBmQ61ByiD7Uq0n0_fiZq2dc4oNBoeEpAjXOOe9O4zOa5e1gmjduZJa5B4XZmKvCr1HFfi6-uM2TbUN-kzBUQiuOONj_C4vCZPXZPuyXajNncPfXZs4KxNCJhrMd2x3BJEFMSXqgv0M' },
  { title: 'Proyecto 2', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA_BVwjaRIE9dLjnOO6fr2FmUrwEwR0IWnwfcuWgk45lp9Iay13OEEQrVLwnTQHX55rJy6EOtLeNmaoFs7ZRIf33gmiXWxbARrCzMskxJveGNGEt9vh7x6hIHOzBZETXbkRy33ByEcnn2sFk4liCU8QTn6QADqetRlkGo2P5bDsDPKdyWaWAYmNhd3OELGNLw5LaEby8FhhxVN3KA8H6Imm8gnM8AHpbGMKCBHv7NLSMxZIU0WyHhGTytocToi7y7f1uCEwqP6GiWY' },
  { title: 'Proyecto 3', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDL5IfYrQClVeLiem3GlrC-3C34Q9-KcAAyieipjY8EH-vQgDh0rJYAjKaze9Twj24SbpRHTyeh58moc8RqRuTNjEZvXa7LJIvc_sVXipElRHlrl8P3kk5PRDtNmFaVf79PlLAA87leoywAsOW1M8gDZzq1oJ8wKvvcbekH3WIrJsB6Dsfud86gBTZ5VeWG_p6WCjFDYCxRnsOrFVBV7M_pODdjU7Ouw1Qwpj1zVKrQKE_QU7M9FeUiTWMBy3ENi2UgF2JlcGJSjQM' },
];

export default function Projects() {
  return (
    <section className="section" id="proyectos">
      <h2 className="text-[22px] font-bold tracking-tight mb-4">Proyectos</h2>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-4">
        {items.map((p) => (
          <div key={p.title} className="space-y-3">
            <div className="rounded-lg overflow-hidden border border-[#e0dbe6]">
              <img className="w-full aspect-video object-cover" src={p.img} alt={p.title} />
            </div>
            <p className="text-base font-medium">{p.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
