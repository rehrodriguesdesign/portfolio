import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Mail, Instagram, Phone, PlayCircle, Star, Check } from "lucide-react";

const Section = ({ id, className = "", children }) => (
  <section id={id} className={`w-full max-w-6xl mx-auto px-4 md:px-6 ${className}`}>{children}</section>
);

const Title = ({ kicker, title, subtitle }) => (
  <div className="mb-10">
    {kicker && <p className="tracking-[.25em] text-xs md:text-sm uppercase text-gray-500">{kicker}</p>}
    <h2 className="text-3xl md:text-5xl font-serif leading-tight mt-2">{title}</h2>
    {subtitle && <p className="text-gray-600 mt-3 max-w-2xl">{subtitle}</p>}
  </div>
);

const Button = ({ children, href = "#", secondary }) => (
  <a href={href} className={`inline-flex items-center gap-2 px-5 py-3 rounded-2xl text-sm md:text-base transition shadow-sm ${secondary ? "bg-white border border-gray-300 hover:bg-gray-50" : "bg-black text-white hover:bg-gray-900"}`}>{children}</a>
);

const Hero = () => (
  <div className="bg-[#edecea]">
    <Section className="grid md:grid-cols-2 gap-8 py-16 md:py-24 items-center">
      <div>
        <p className="tracking-[.25em] text-xs md:text-sm uppercase text-gray-500">UGC • Portfolio</p>
        <h1 className="text-5xl md:text-7xl font-serif leading-[0.9] mt-4">Creator <span className="italic">Portfolio</span></h1>
        <p className="text-gray-600 mt-6 max-w-xl">Colaborações lindas com marcas. Conteúdos nativos, estéticos e com foco em conversão — prontos para anúncios e social.</p>
        <div className="flex flex-wrap gap-3 mt-8">
          <Button href="#contato">Fale comigo <ArrowRight size={18} /></Button>
          <Button href="#reel" secondary>Ver showreel <PlayCircle size={18} /></Button>
        </div>
        <div className="flex gap-8 mt-10 text-sm text-gray-600">
          <div><span className="text-2xl md:text-3xl font-semibold text-black">140k+</span><br/>views/mês</div>
          <div><span className="text-2xl md:text-3xl font-semibold text-black">87%</span><br/>retenção</div>
          <div><span className="text-2xl md:text-3xl font-semibold text-black">6.7k</span><br/>cliques</div>
        </div>
      </div>
      <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-lg">
        <img className="w-full h-full object-cover" src="https://images.unsplash.com/photo-1611162618071-b39a2ec3745b?q=80&w=1600&auto=format&fit=crop" alt="Capa UGC"/>
        <div className="absolute right-0 top-0 m-4 px-3 py-2 text-[10px] tracking-[.25em] uppercase bg-white/80 backdrop-blur rounded-full">Fácil de usar</div>
        <div className="absolute right-0 bottom-0 m-4 px-3 py-2 text-[10px] tracking-[.25em] uppercase bg-white/80 backdrop-blur rounded-full">100% Customizável</div>
      </div>
    </Section>
  </div>
);

const Sobre = () => (
  <Section id="sobre" className="py-16 md:py-24">
    <div className="grid md:grid-cols-[1.3fr,1fr] gap-10 items-start">
      <div className="bg-[#7da36e] text-white rounded-3xl p-8 md:p-12">
        <h3 className="text-3xl md:text-4xl font-serif">Introducing</h3>
        <p className="opacity-90 mt-3 max-w-xl">Sou criadora de conteúdo UGC focada em beleza, moda e lifestyle. Produzo fotos e vídeos autênticos com estética editorial que geram conexão e vendas.</p>
        <ul className="grid grid-cols-2 gap-4 mt-8 text-sm">
          <li className="flex items-start gap-2"><Check className="mt-0.5" size={16}/> Roteiro + captação + edição</li>
          <li className="flex items-start gap-2"><Check className="mt-0.5" size={16}/> Entregas para orgânico e ads</li>
          <li className="flex items-start gap-2"><Check className="mt-0.5" size={16}/> Voice over e legendas</li>
          <li className="flex items-start gap-2"><Check className="mt-0.5" size={16}/> Direitos de uso claros</li>
        </ul>
      </div>
      <div className="space-y-6">
        <Title kicker="About me" title={<span className="font-serif">Quem sou eu</span>} subtitle="Diretora de arte e UGC creator — unindo branding com performance. Trabalho com marcas que valorizam estética, consistência e conversão."/>
        <div className="grid grid-cols-3 gap-4">
          {["photo-1541643600914-78b084683601","photo-1542038784456-1ea8e935640e","photo-1542282811-943ef1a977c8"].map((id, i) => (
            <img key={i} className="rounded-xl aspect-[4/3] object-cover" src={`https://images.unsplash.com/${id}?q=80&w=1200&auto=format&fit=crop`} alt="Portfolio thumb"/>
          ))}
        </div>
      </div>
    </div>
  </Section>
);

const Servicos = () => (
  <Section id="servicos" className="py-16 md:py-24">
    <Title kicker="Services" title={<span>Como posso <span className="italic">ajudar</span></span>} subtitle="Packs sob medida para testes rápidos ou campanhas completas."/>
    <div className="grid md:grid-cols-3 gap-5">
      {[
        {t:"Pack Starter", p:"2 vídeos curtos + 6 fotos", price:"R$ 1.490", items:["Roteiro e captação","Edição vertical (15–30s)","Direitos orgânico 3 meses"]},
        {t:"Pack Performance", p:"4 vídeos + 12 fotos", price:"R$ 2.990", items:["Var. de hook e CTA","Versões para ads","Direitos 6 meses"]},
        {t:"Pack Premium", p:"6 vídeos + 20 fotos", price:"R$ 4.990", items:["UGC + Prod. editorial","UGC com ator/atriz","Direitos 12 meses"]}
      ].map((card, i) => (
        <div key={i} className="rounded-2xl border bg-white p-6 md:p-8 flex flex-col">
          <h3 className="text-xl md:text-2xl font-serif">{card.t}</h3>
          <p className="text-gray-600 mt-2">{card.p}</p>
          <div className="text-3xl md:text-4xl font-semibold mt-4">{card.price}</div>
          <ul className="mt-4 space-y-2 text-sm text-gray-700">
            {card.items.map((it, k)=> <li key={k} className="flex gap-2 items-start"><Check size={16} className="mt-0.5"/>{it}</li>)}
          </ul>
          <Button href="#contato" className="mt-6">Quero esse <ArrowRight size={16}/></Button>
        </div>
      ))}
    </div>
  </Section>
);

const Portfolio = () => (
  <Section id="portfolio" className="py-16 md:py-24">
    <Title kicker="Highlights" title={<span>Destaques do <span className="italic">meu conteúdo</span></span>} subtitle="Uma seleção com peças que mais performaram em alcance, retenção e CTR."/>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
      {["photo-1619603364937-a8921d579a4c","photo-1600275669283-6a6fce4a7d2c","photo-1556228720-195a672e8a03","photo-1587300003388-59208cc962cb","photo-1541534741688-6078c6bfb5c5","photo-1556228453-efd1f3a79943","photo-1582582382155-5f8b2a2d0bb9","photo-1563170423-18f482d82c9b"].map((id, i) => (
        <div key={i} className="rounded-2xl border bg-white p-3">
          <div className="rounded-xl overflow-hidden aspect-[9/16] bg-black">
            <img className="w-full h-full object-cover" src={`https://images.unsplash.com/${id}?q=80&w=1200&auto=format&fit=crop`} alt="phone video"/>
          </div>
          <p className="text-xs text-gray-600 mt-2">Produto • 15–30s • UGC</p>
        </div>
      ))}
    </div>
  </Section>
);

const Depoimentos = () => (
  <Section id="depoimentos" className="py-16 md:py-24">
    <Title kicker="Social proof" title={<span>O que clientes <span className="italic">dizem</span></span>} />
    <div className="grid md:grid-cols-3 gap-5">
      {[1,2,3].map(i => (
        <div key={i} className="rounded-2xl border bg-white p-6">
          <div className="flex items-center gap-3">
            <img className="w-10 h-10 rounded-full object-cover" src={`https://i.pravatar.cc/100?img=${i+10}`} alt="avatar"/>
            <div>
              <p className="font-medium">Cliente {i}</p>
              <p className="text-xs text-gray-500">Marca de beleza</p>
            </div>
          </div>
          <p className="text-sm text-gray-700 mt-4">“Entrega impecável, estética apurada e conversão acima do esperado. Virou parceria fixa!”</p>
          <div className="flex gap-1 mt-3" aria-label="5 estrelas">
            {[...Array(5)].map((_,k)=> <Star key={k} size={16} className="fill-black"/>) }
          </div>
        </div>
      ))}
    </div>
  </Section>
);

const Contato = () => (
  <Section id="contato" className="py-16 md:py-24">
    <div className="rounded-3xl bg-[#edecea] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
      <div>
        <h3 className="text-2xl md:text-4xl font-serif">Pronta pra ganhar o coração do seu público?</h3>
        <p className="text-gray-600 mt-2">Vamos criar conteúdos lindos e performáticos para sua marca.</p>
      </div>
      <div className="flex flex-wrap gap-3">
        <Button href="mailto:contato@seusite.com"><Mail size={18}/> contato@seusite.com</Button>
        <Button href="https://instagram.com/seuuser" secondary><Instagram size={18}/> @seuuser</Button>
        <Button href="tel:+5565999999999" secondary><Phone size={18}/> (65) 99999-9999</Button>
      </div>
    </div>
  </Section>
);

const Footer = () => (
  <footer className="py-10 text-sm text-gray-500">
    <Section className="flex flex-col md:flex-row items-center justify-between gap-4">
      <p>© {new Date().getFullYear()} Seu Nome — UGC & Direção de Arte</p>
      <nav className="flex gap-5">
        <a href="#sobre" className="hover:text-black">Sobre</a>
        <a href="#servicos" className="hover:text-black">Serviços</a>
        <a href="#portfolio" className="hover:text-black">Portfólio</a>
        <a href="#contato" className="hover:text-black">Contato</a>
      </nav>
    </Section>
  </footer>
);

export default function App() {
  return (
    <main className="font-sans text-gray-900">
      <header className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b">
        <Section className="py-3 flex items-center justify-between">
          <a href="#" className="font-serif text-xl">Lunō</a>
          <nav className="hidden md:flex gap-6 text-sm">
            <a href="#sobre" className="hover:text-black">Sobre</a>
            <a href="#servicos" className="hover:text-black">Serviços</a>
            <a href="#portfolio" className="hover:text-black">Portfólio</a>
            <a href="#contato" className="hover:text-black">Contato</a>
          </nav>
          <Button href="#contato">Briefing</Button>
        </Section>
      </header>

      <Hero/>
      <Sobre/>
      <Servicos/>
      <Portfolio/>
      <Depoimentos/>
      <Contato/>
      <Footer/>
    </main>
  );
}
