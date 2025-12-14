import React, { useState } from 'react';
import { 
  Check, 
  Star, 
  MapPin, 
  ArrowRight,
  Shield,
  Clock,
  Heart,
  Zap,
  MessageCircle,
  Instagram,
  Phone
} from 'lucide-react';
import { Button } from './components/Button';
import { Lightbox } from './components/Lightbox';
import { IMAGES, WHATSAPP_LINK, DIFFERENTIALS, PROCESS_STEPS, CONTACT_INFO } from './constants';

const App: React.FC = () => {
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  // Icon mapping for differentials
  const getIcon = (name: string) => {
    switch (name) {
      case 'Zap': return <Zap className="w-6 h-6 text-primary-600" />;
      case 'Heart': return <Heart className="w-6 h-6 text-primary-600" />;
      case 'Shield': return <Shield className="w-6 h-6 text-primary-600" />;
      case 'CheckCircle': return <Check className="w-6 h-6 text-primary-600" />;
      default: return <Star className="w-6 h-6 text-primary-600" />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col w-full overflow-x-hidden">
      <Lightbox src={lightboxImage} onClose={() => setLightboxImage(null)} />

      {/* Sticky Mobile CTA */}
      <div className="fixed bottom-6 right-6 z-40 md:hidden animate-bounce">
        <a 
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#25D366] text-white p-4 rounded-full shadow-xl flex items-center justify-center hover:scale-110 transition-transform"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle size={32} />
        </a>
      </div>

      {/* HERO SECTION */}
      <header className="relative w-full min-h-[90vh] md:min-h-[85vh] flex items-end md:items-center bg-secondary-900 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src={IMAGES.hero} 
            alt="Dra. Consolação Pereira" 
            className="w-full h-full object-cover object-top opacity-60 md:opacity-100"
          />
          {/* Gradient Overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-secondary-900 via-secondary-900/60 to-transparent md:bg-gradient-to-r md:from-secondary-900 md:via-secondary-900/80 md:to-transparent"></div>
        </div>

        <div className="relative z-10 container mx-auto px-6 py-12 md:py-24 max-w-6xl">
          <div className="max-w-2xl fade-in">
            <div className="inline-flex items-center gap-2 bg-primary-900/30 backdrop-blur-md border border-primary-500/30 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse"></span>
              <span className="text-primary-100 text-sm font-medium tracking-wide uppercase">Terapia Especializada</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-white leading-none mb-6 italic tracking-tight">
              Eu sou <span className="text-primary-500 not-italic">Dra. Consolação</span>, <br/> estou aqui para te ouvir.
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-200 mb-8 font-light leading-relaxed max-w-xl">
              Alívio dos sintomas da depressão, pânico e ansiedade. Uma abordagem acolhedora com resultados perceptíveis já na primeira sessão.
            </p>
            
            <div className="flex flex-col items-start gap-4">
              <Button 
                text="Agendar Primeira Consulta Gratuita" 
                subtext="Resposta rápida • Sem compromisso"
                href={WHATSAPP_LINK}
              />
            </div>
          </div>
        </div>
      </header>

      {/* QUEM SOU EU */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="w-full md:w-1/2 order-2 md:order-1">
              <div className="relative">
                <div className="absolute -inset-4 border-2 border-primary-100 rounded-tr-[4rem] rounded-bl-[4rem] transform rotate-2"></div>
                <img 
                  src={IMAGES.profile} 
                  alt="Dra. Consolação no consultório" 
                  className="relative rounded-tr-[3rem] rounded-bl-[3rem] shadow-2xl w-full object-cover aspect-[4/5]"
                />
              </div>
            </div>
            
            <div className="w-full md:w-1/2 order-1 md:order-2">
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-secondary-900 mb-6 leading-tight">
                Não é apenas terapia, <br/> <span className="text-primary-600 italic">é transformação.</span>
              </h2>
              <p className="text-lg text-secondary-500 mb-8 leading-relaxed font-light">
                Olá, seja bem-vindo(a). Minha missão é proporcionar um ambiente seguro onde você possa se abrir sem medo. Com anos de experiência clínica, desenvolvi uma metodologia focada não apenas em ouvir, mas em trazer <strong className="text-secondary-900 font-bold">alívio real</strong> para suas dores emocionais.
              </p>
              
              <ul className="space-y-4">
                {[
                  "Especialista em depressão e crises de pânico",
                  "Atendimento personalizado e humanizado",
                  "Foco em resultados práticos para o seu dia a dia"
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-4">
                    <div className="bg-primary-50 p-1.5 rounded-full text-primary-700">
                      <Check size={20} strokeWidth={2} />
                    </div>
                    <span className="text-secondary-700 text-lg">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* RESULTADOS REAIS (Galeria) */}
      <section className="py-24 bg-secondary-50">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-secondary-900 mb-6">
              Histórias Reais de Superação
            </h2>
            <p className="text-secondary-600 text-lg font-light">
              Veja o que meus pacientes têm a dizer. Toque nas imagens para ampliar.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {IMAGES.results.map((img, idx) => (
              <div 
                key={idx} 
                className="group relative cursor-zoom-in aspect-[9/16] overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all border border-secondary-100"
                onClick={() => setLightboxImage(img)}
              >
                <img 
                  src={img} 
                  alt={`Resultado ${idx + 1}`} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-primary-900/0 group-hover:bg-primary-900/20 transition-colors duration-500" />
              </div>
            ))}
          </div>

          <p className="text-center text-xs text-secondary-400 mt-10 uppercase tracking-widest font-medium">
            * Resultados podem variar de pessoa para pessoa. Ética e sigilo garantidos.
          </p>
        </div>
      </section>

      {/* POR QUE CONFIAR (Diferenciais) */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {DIFFERENTIALS.map((diff, idx) => (
              <div key={idx} className="p-8 rounded-t-3xl rounded-b-lg bg-white border border-secondary-100 hover:border-primary-200 hover:shadow-lg transition-all duration-300 group">
                <div className="w-14 h-14 bg-primary-50 rounded-2xl flex items-center justify-center shadow-sm mb-6 group-hover:bg-primary-600 transition-colors duration-300">
                  <div className="text-primary-600 group-hover:text-white transition-colors duration-300">
                    {getIcon(diff.icon)}
                  </div>
                </div>
                <h3 className="text-2xl font-serif font-bold text-secondary-900 mb-3">{diff.title}</h3>
                <p className="text-secondary-500 leading-relaxed">{diff.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA INTERMEDIÁRIO */}
      <section className="py-20 bg-primary-900 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="container mx-auto px-6 relative z-10">
          <h2 className="text-4xl font-serif font-bold mb-6 italic">
            Sente que precisa de ajuda agora?
          </h2>
          <p className="text-primary-100 mb-10 max-w-2xl mx-auto text-lg font-light">
            Você não precisa carregar esse peso sozinha. Dê o primeiro passo hoje, sem custo algum, e veja como podemos caminhar juntos.
          </p>
          <Button 
            text="Quero conversar com a Dra." 
            subtext="Consulta gratuita • Online ou Presencial"
            href={WHATSAPP_LINK}
            className="bg-white text-primary-900 hover:bg-primary-50 hover:text-primary-800"
          />
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section className="py-24 bg-secondary-50">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-secondary-900 mb-4">
              Sua jornada começa em 3 passos
            </h2>
            <p className="text-secondary-500 text-lg">Simples, rápido e sem burocracia.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-px bg-primary-200 border-t border-dashed border-primary-300 -z-10"></div>

            {PROCESS_STEPS.map((step, idx) => (
              <div key={idx} className="flex flex-col items-center text-center group">
                <div className="w-24 h-24 bg-white border-2 border-primary-100 rounded-full flex items-center justify-center text-4xl font-serif font-bold text-primary-600 shadow-md mb-6 z-10 group-hover:scale-110 transition-transform duration-300">
                  {step.step}
                </div>
                <h3 className="text-2xl font-serif font-bold text-secondary-900 mb-3">{step.title}</h3>
                <p className="text-secondary-500 leading-relaxed px-4">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MAIS PROVAS (Lifestyle/Backstage) */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="flex flex-col items-start mb-16 max-w-3xl">
            <div className="inline-block px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-xs font-bold tracking-widest uppercase mb-4">
              Bastidores
            </div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-secondary-900 leading-tight mb-6">
              Uma Trajetória de <span className="text-primary-600 italic">Dedicação</span> e Acolhimento
            </h2>
            <p className="text-lg text-secondary-500 font-light leading-relaxed">
              Conheça o espaço onde sua transformação acontece. Com décadas de experiência, preparei cada detalhe do ambiente para oferecer o conforto, a segurança e a tranquilidade que você merece durante seu processo terapêutico. Aqui, você é a prioridade.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
             {IMAGES.backstage.map((img, idx) => (
               <div key={idx} className="rounded-2xl overflow-hidden shadow-lg h-64 md:h-80 group">
                 <img 
                  src={img} 
                  alt="Bastidores e ambiente de atendimento" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                />
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-32 bg-secondary-50 relative">
        <div className="container mx-auto px-6 max-w-4xl text-center relative z-10">
          <h2 className="text-5xl md:text-6xl font-serif font-bold text-secondary-900 mb-8">
            Vamos cuidar de você?
          </h2>
          <p className="text-xl text-secondary-500 mb-12 font-light">
            A primeira consulta é gratuita. É a sua oportunidade de conhecer o tratamento e sentir a diferença sem compromisso.
          </p>
          <Button 
            text="Agendar Agora no WhatsApp" 
            subtext="Vagas limitadas para atendimento gratuito"
            href={WHATSAPP_LINK}
          />
        </div>
        {/* Decorative background elements */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
      </section>

      {/* FOOTER */}
      <footer className="bg-secondary-900 text-secondary-400 py-20 border-t border-secondary-800">
        <div className="container mx-auto px-6 max-w-6xl flex flex-col items-center gap-12 text-center">
          
          <div>
            <h4 className="text-3xl font-serif font-bold text-white tracking-wide">{CONTACT_INFO.name}</h4>
            <p className="text-primary-500 font-medium tracking-widest text-xs uppercase mt-2">{CONTACT_INFO.role}</p>
          </div>

          <div className="flex flex-col md:flex-row gap-6 w-full justify-center flex-wrap">
            
            {/* Instagram Floating Button */}
            <a 
              href={CONTACT_INFO.instagram} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-4 bg-secondary-800 hover:bg-secondary-700 text-white py-4 px-8 rounded-full shadow-lg transition-all duration-300 hover:-translate-y-1 group"
            >
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500 flex items-center justify-center shadow-inner">
                <Instagram size={20} className="text-white" />
              </div>
              <span className="font-medium text-lg tracking-wide group-hover:text-primary-200 transition-colors">{CONTACT_INFO.instagramHandle}</span>
            </a>

            {/* WhatsApp Floating Button */}
            <a 
              href={WHATSAPP_LINK} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-4 bg-secondary-800 hover:bg-secondary-700 text-white py-4 px-8 rounded-full shadow-lg transition-all duration-300 hover:-translate-y-1 group"
            >
              <div className="w-10 h-10 rounded-full bg-[#25D366] flex items-center justify-center shadow-inner">
                <MessageCircle size={20} className="text-white" />
              </div>
              <span className="font-medium text-lg tracking-wide group-hover:text-primary-200 transition-colors">{CONTACT_INFO.phone}</span>
            </a>

             {/* Address Floating Button */}
             <div 
              className="flex items-center gap-4 bg-secondary-800 text-white py-4 px-8 rounded-full shadow-lg max-w-xl mx-auto md:mx-0"
            >
              <div className="w-10 h-10 rounded-full bg-primary-600 flex items-center justify-center shadow-inner shrink-0">
                <MapPin size={20} className="text-white" />
              </div>
              <span className="font-medium text-sm md:text-base tracking-wide text-left">{CONTACT_INFO.address}</span>
            </div>

          </div>
        </div>
        
        <div className="container mx-auto px-6 mt-16 pt-8 border-t border-secondary-800/50 text-center text-xs text-secondary-600 uppercase tracking-widest">
          &copy; {new Date().getFullYear()} {CONTACT_INFO.name}. Todos os direitos reservados.
        </div>
      </footer>
    </div>
  );
};

export default App;