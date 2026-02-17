
import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, 
  Flame, 
  Utensils, 
  Calendar, 
  Cake, 
  ShoppingBag, 
  Zap, 
  Smartphone, 
  ShieldCheck,
  Clock,
  ArrowRight,
  Star,
  MessageCircle,
  AlertCircle,
  Quote
} from 'lucide-react';
import { SectionId, Testimony } from './types';
import GeminiChat from './components/GeminiChat';

const App: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({ hours: 1, minutes: 59, seconds: 59 });
  const HOTMART_URL = "https://pay.hotmart.com/C104313863G";

  const testimonials: Testimony[] = [
    {
      id: '1',
      name: 'María García',
      age: 45,
      message: 'Las recetas son increíbles y súper fáciles de seguir. Lo mejor es que no extraño el azúcar para nada, ¡los postres son una delicia!',
      results: 'Bajé 4.5kg en mis primeras 2 semanas',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&h=200&auto=format&fit=crop'
    },
    {
      id: '2',
      name: 'Juan Pérez',
      age: 52,
      message: 'Como hombre de 50+, me costaba mucho encontrar algo que funcionara sin pasar hambre. Este planificador me salvó la vida y recuperé mi energía.',
      results: 'Adiós a la inflamación y más energía',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&h=200&auto=format&fit=crop'
    },
    {
      id: '3',
      name: 'Laura Méndez',
      age: 38,
      message: 'Los snacks anti-ansiedad son mi salvación. Antes pecaba a media tarde, ahora tengo opciones ricas que me mantienen en mi peso.',
      results: 'Talla 12 a Talla 8 en un mes',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&h=200&auto=format&fit=crop'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleBuyClick = () => {
    window.location.href = HOTMART_URL;
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen">
      {/* Top Banner */}
      <div className="bg-orange-600 text-white text-center py-2 px-4 text-sm font-semibold flex items-center justify-center gap-2">
        <Clock size={16} />
        OFERTA DE LANZAMIENTO TERMINA EN: {timeLeft.hours}h {timeLeft.minutes}m {timeLeft.seconds}s
      </div>

      {/* Hero Section */}
      <section id={SectionId.HERO} className="relative py-16 lg:py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-7/12 text-center lg:text-left">
              <span className="inline-block px-4 py-1 rounded-full bg-emerald-100 text-emerald-700 font-bold text-xs mb-6 uppercase tracking-widest">
                +5,000 Personas Transformadas
              </span>
              <h1 className="font-heading text-3xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-slate-900 mb-6 uppercase text-balance">
                RECUPERA TU <span className="text-emerald-600 italic">FIGURA</span> Y TU <span className="text-orange-500 italic">ENERGÍA</span> EN 4 SEMANAS
              </h1>
              <p className="text-lg md:text-xl text-slate-600 mb-8 max-w-2xl font-medium">
                El método de <span className="font-bold text-slate-900 underline decoration-emerald-500">1000 recetas</span> para comer delicioso, eliminar la ansiedad por el azúcar y bajar de peso sin pasar hambre.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button 
                  onClick={handleBuyClick}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-black py-5 px-8 rounded-2xl shadow-xl shadow-emerald-200 transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2 text-lg"
                >
                  ¡SÍ! QUIERO MI CAMBIO AHORA <ArrowRight size={20} />
                </button>
              </div>
              <p className="mt-6 text-sm text-slate-500 flex items-center justify-center lg:justify-start gap-2 font-semibold">
                <CheckCircle2 size={16} className="text-emerald-500" /> Acceso inmediato y de por vida
              </p>
            </div>
            <div className="lg:w-5/12 relative">
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl aspect-[4/5]">
                <img 
                  src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800&auto=format&fit=crop" 
                  alt="Plato saludable colorido" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-8">
                  <div className="flex gap-1 mb-2">
                    {[1,2,3,4,5].map(i => <Star key={i} size={18} fill="#fbbf24" color="#fbbf24" />)}
                  </div>
                  <p className="text-white text-xl font-bold italic">"Nunca pensé que el postre fuera permitido"</p>
                  <p className="text-white/80 text-sm mt-1">- Ana María, 42 años</p>
                </div>
              </div>
              {/* Floating badge */}
              <div className="absolute -top-6 -right-6 z-20 bg-orange-500 text-white w-24 h-24 rounded-full font-bold flex flex-col items-center justify-center shadow-lg animate-bounce border-4 border-white">
                <span className="text-[10px] uppercase">Solo</span>
                <span className="text-xl">$6.99</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Empathy / Pain Points */}
      <section id={SectionId.PAIN} className="py-20 bg-slate-100">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="font-heading text-2xl md:text-4xl font-extrabold mb-12">
            ¿TE HAN HECHO CREER QUE PARA BAJAR DE PESO TIENES QUE <span className="text-red-600 underline text-3xl md:text-5xl">SUFRIR</span>?
          </h2>
          <div className="grid md:grid-cols-2 gap-6 text-left mb-12">
            {[
              "Te levantas cansado(a) y dependes del café o dulces para terminar el día.",
              "Sientes culpa cada vez que pruebas algo 'rico'.",
              "Vives en una montaña rusa de ansiedad por el dulce.",
              "Has intentado mil dietas, pero las dejas a la semana porque la comida es insípida."
            ].map((text, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 flex gap-4 hover:shadow-lg transition-shadow">
                <AlertCircle className="text-orange-500 shrink-0" size={24} />
                <p className="text-slate-700 font-medium">{text}</p>
              </div>
            ))}
          </div>
          <div className="mt-16 bg-white p-8 rounded-3xl border-2 border-emerald-500 shadow-xl inline-block transform hover:scale-105 transition-transform">
            <p className="text-xl md:text-2xl font-bold text-slate-800">
              Déjame decirte una verdad incómoda: <br className="hidden md:block"/>
              <span className="text-emerald-600">No es tu falta de voluntad.</span> Es que tu cuerpo es <span className="text-red-500 uppercase font-black tracking-tighter">rehén del azúcar</span>.
            </p>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section id={SectionId.SOLUTION} className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
            <div className="lg:w-1/2">
              <h2 className="font-heading text-3xl md:text-4xl font-extrabold mb-8">
                PARA BAJAR DE PESO NO NECESITAS COMER MENOS... <br/>
                <span className="text-emerald-600">NECESITAS COMER MEJOR.</span>
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                Cuando eliminas el azúcar y los ultraprocesados, ocurre un <span className="font-bold text-slate-900">"reset" metabólico</span>:
              </p>
              <ul className="space-y-6 mb-10">
                {[
                  { title: "Grasa como Combustible", desc: "Tu cuerpo deja de almacenar grasa y empieza a usarla para darte energía." },
                  { title: "Energía Estable", desc: "Adiós al sueño después de comer y a los bajones de la tarde." },
                  { title: "Desinflamación", desc: "La inflamación abdominal desaparece desde la primera semana." }
                ].map((item, idx) => (
                  <li key={idx} className="flex gap-4">
                    <div className="bg-emerald-100 p-2 rounded-lg h-fit">
                      <CheckCircle2 className="text-emerald-600" size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">{item.title}</h4>
                      <p className="text-slate-600">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="p-8 bg-slate-900 rounded-3xl text-white shadow-2xl">
                <h3 className="text-xl font-bold mb-2 opacity-80 uppercase tracking-widest">Presentamos:</h3>
                <h4 className="text-3xl md:text-4xl font-black text-emerald-400 mb-4 tracking-tighter">REINICIO DE CERO AZÚCAR 1000</h4>
                <p className="text-slate-300">El sistema definitivo para transformar tu cuerpo sin renunciar al placer de comer.</p>
              </div>
            </div>
            <div className="lg:w-1/2 grid grid-cols-2 gap-4">
              <img src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=400&auto=format&fit=crop" className="rounded-3xl shadow-lg hover:scale-105 transition-transform" alt="Salad" />
              <img src="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=400&auto=format&fit=crop" className="rounded-3xl shadow-lg mt-8 hover:scale-105 transition-transform" alt="Gourmet healthy" />
              <img src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=400&auto=format&fit=crop" className="rounded-3xl shadow-lg -mt-8 hover:scale-105 transition-transform" alt="Recipe book" />
              <img src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=400&auto=format&fit=crop" className="rounded-3xl shadow-lg hover:scale-105 transition-transform" alt="Healthy pizza" />
            </div>
          </div>
        </div>
      </section>

      {/* Offer Stack */}
      <section id={SectionId.OFFER} className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-extrabold mb-4">TODO LO QUE RECIBIRÁS HOY</h2>
            <p className="text-slate-500 text-lg italic">"Nunca te quedarás sin ideas con estas 1000 recetas"</p>
          </div>
          <div className="space-y-8">
            {[
              { 
                img: "https://images.unsplash.com/photo-1466637574441-749b8f19452f?q=80&w=300&auto=format&fit=crop", 
                icon: <Utensils className="text-emerald-600" />, 
                title: "La Mega-Biblioteca Keto (1000 Recetas)", 
                desc: "Desayunos, almuerzos y cenas para que nunca te aburras. Comida real para gente real.", 
                val: "$35.00" 
              },
              { 
                img: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?q=80&w=300&auto=format&fit=crop", 
                icon: <Calendar className="text-blue-600" />, 
                title: "Planificador Semanal Inteligente", 
                desc: "No más preguntas de '¿Qué voy a cocinar hoy?'. Te damos la ruta lista para que ahorres tiempo y dinero.", 
                val: "$15.00" 
              },
              { 
                img: "https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=300&auto=format&fit=crop", 
                icon: <Cake className="text-pink-600" />, 
                title: "Guía de Postres 'Pecado Permitido'", 
                desc: "Cheesecake, brownies y galletas sin azúcar. Sí, leíste bien: postres que cuidan tu figura.", 
                val: "$20.00" 
              }
            ].map((item, idx) => (
              <div key={idx} className="bg-white rounded-3xl shadow-xl flex flex-col md:flex-row overflow-hidden border border-slate-100 hover:border-emerald-200 transition-colors group">
                <div className="md:w-1/3 h-48 md:h-auto overflow-hidden">
                  <img src={item.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={item.title} />
                </div>
                <div className="p-8 flex-1 flex flex-col md:flex-row items-center gap-6">
                  <div className="bg-slate-50 p-4 rounded-2xl shrink-0">{item.icon}</div>
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                  <div className="text-slate-300 font-bold line-through text-lg">{item.val}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bonuses */}
      <section id={SectionId.BONUSES} className="py-24 bg-emerald-600 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 p-20 opacity-5 pointer-events-none">
          <Zap size={300} />
        </div>
        <div className="container mx-auto px-4 max-w-6xl relative z-10">
          <div className="text-center mb-16">
            <div className="inline-block bg-white text-emerald-600 px-6 py-2 rounded-full font-bold text-sm mb-6 uppercase tracking-widest shadow-lg">Regalos de Acción Rápida</div>
            <h2 className="font-heading text-3xl md:text-5xl font-extrabold mb-6">
              ¡ORDENA HOY Y LLÉVATE ESTOS 3 REGALOS GRATIS!
            </h2>
            <p className="text-emerald-100 text-xl font-medium">Valor Total de Bonos: $45 USD - <span className="underline decoration-orange-400 font-bold">Sin costo para ti</span></p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                img: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?q=80&w=400&auto=format&fit=crop", 
                icon: <Flame />, 
                title: "Guía Detox 7 Días", 
                desc: "Para desinflamar tu abdomen desde la primera semana con ingredientes naturales." 
              },
              { 
                img: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=400&auto=format&fit=crop", 
                icon: <ShoppingBag />, 
                title: "Lista de Compras Express", 
                desc: "Entra y sale del supermercado en 15 minutos con lo exacto que necesitas." 
              },
              { 
                img: "https://images.unsplash.com/photo-1590080875515-8a03b306471e?q=80&w=400&auto=format&fit=crop", 
                icon: <MessageCircle />, 
                title: "Recetario de Snacks", 
                desc: "Ideas rápidas y deliciosas para esos momentos donde el hambre ataca entre comidas." 
              }
            ].map((bonus, idx) => (
              <div key={idx} className="bg-white rounded-[2rem] overflow-hidden flex flex-col group shadow-2xl">
                <div className="h-40 overflow-hidden relative">
                  <img src={bonus.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={bonus.title} />
                  <div className="absolute inset-0 bg-black/20"></div>
                </div>
                <div className="p-8 pt-6 flex flex-col items-center text-center">
                  <div className="bg-emerald-100 text-emerald-600 p-3 rounded-xl mb-4 -mt-12 relative z-10 shadow-lg">{bonus.icon}</div>
                  <h3 className="text-xl font-bold mb-3 text-slate-800">{bonus.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-6">{bonus.desc}</p>
                  <div className="bg-orange-500 text-white px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest animate-pulse">¡GRATIS!</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id={SectionId.PRICING} className="py-24 bg-white relative">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="flex flex-col lg:flex-row items-center gap-12 bg-slate-50 rounded-[3rem] p-8 md:p-12 border-4 border-slate-100 shadow-2xl relative overflow-hidden">
            
            {/* Value Bundle Image */}
            <div className="lg:w-1/2 relative">
               <div className="rounded-3xl overflow-hidden shadow-2xl relative">
                  <img src="https://images.unsplash.com/photo-1498837167922-ddd27525d352?q=80&w=800&auto=format&fit=crop" className="w-full aspect-[4/3] object-cover" alt="Bundle de productos" />
                  <div className="absolute inset-0 bg-emerald-900/40 flex items-center justify-center p-6 text-center">
                    <div className="bg-white/90 backdrop-blur p-4 rounded-2xl">
                      <p className="text-slate-900 font-black text-lg">TODO EL SISTEMA COMPLETO</p>
                      <p className="text-emerald-600 text-sm font-bold">+ LOS 3 BONOS DE REGALO</p>
                    </div>
                  </div>
               </div>
               {/* Badges on image */}
               <div className="absolute -bottom-4 -left-4 bg-emerald-500 text-white px-4 py-2 rounded-lg font-bold shadow-lg text-sm">
                 Acceso Inmediato
               </div>
            </div>

            <div className="lg:w-1/2 text-center lg:text-left">
              {/* Urgency Ribbon */}
              <div className="inline-block bg-red-100 text-red-600 px-4 py-1 rounded-lg text-xs font-bold uppercase tracking-widest mb-4">
                🔥 OFERTA POR LANZAMIENTO EN REDES
              </div>
              
              <h2 className="font-heading text-3xl md:text-4xl font-extrabold mb-8 uppercase text-slate-800 tracking-tighter">TU INVERSIÓN HOY</h2>
              
              <div className="space-y-4 mb-10 max-w-md mx-auto lg:mx-0">
                <div className="flex justify-between text-slate-400 line-through decoration-red-400">
                  <span>Valor Real Total</span>
                  <span>$115.00 USD</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>Precio Regular</span>
                  <span>$29.99 USD</span>
                </div>
                <div className="flex justify-between items-center bg-emerald-100 p-6 rounded-2xl border-2 border-emerald-300 shadow-inner">
                  <span className="font-black text-emerald-800 text-lg">PAGO ÚNICO</span>
                  <div className="text-right">
                    <span className="block text-[10px] text-emerald-600 font-bold uppercase">Solo hoy</span>
                    <span className="text-5xl md:text-6xl font-black text-emerald-600 tracking-tighter">$6.99</span>
                  </div>
                </div>
              </div>

              <p className="text-slate-600 mb-10 text-sm italic">
                "Es menos de lo que cuesta un combo de comida rápida que te hace daño. Invierte hoy en tu salud."
              </p>

              <button 
                onClick={handleBuyClick}
                className="w-full bg-orange-500 hover:bg-orange-600 text-white font-black py-6 px-10 rounded-2xl shadow-2xl shadow-orange-200 transition-all transform hover:scale-105 active:scale-95 text-xl md:text-2xl uppercase tracking-tighter mb-8"
              >
                ¡SÍ! QUIERO MI CAMBIO POR $6.99
              </button>

              <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                <div className="flex items-center gap-2 text-slate-500 text-[10px] font-bold uppercase">
                  <ShieldCheck className="text-emerald-500" size={16} /> Pago 100% Seguro
                </div>
                <div className="flex items-center gap-2 text-slate-500 text-[10px] font-bold uppercase">
                  <Smartphone className="text-emerald-500" size={16} /> Acceso Multidispositivo
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id={SectionId.TESTIMONIALS} className="py-24 bg-slate-50 overflow-hidden">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-extrabold mb-4 uppercase tracking-tighter">HISTORIAS QUE INSPIRAN</h2>
            <p className="text-slate-500 text-lg">Miles de personas ya están viviendo el estilo de vida Cero Azúcar.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div key={t.id} className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-100 flex flex-col relative group">
                <div className="absolute top-6 right-8 text-emerald-100 group-hover:text-emerald-200 transition-colors">
                  <Quote size={40} />
                </div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-emerald-500 shrink-0">
                    <img src={t.image} alt={t.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 leading-none">{t.name}</h4>
                    <p className="text-sm text-slate-500 mt-1">{t.age} años</p>
                  </div>
                </div>
                <p className="text-slate-600 italic mb-6 flex-1">"{t.message}"</p>
                <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100">
                  <p className="text-xs font-bold text-emerald-700 uppercase tracking-widest mb-1">Resultado:</p>
                  <p className="font-bold text-emerald-800">{t.results}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-16 text-center">
            <button 
              onClick={handleBuyClick}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 px-10 rounded-2xl shadow-xl transition-all transform hover:scale-105 flex items-center justify-center gap-2 mx-auto"
            >
              QUIERO ESTOS RESULTADOS <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* FAQ / Gemini Assistant */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <div className="mb-12">
            <h2 className="font-heading text-3xl font-extrabold mb-4 uppercase tracking-tight">¿TIENES DUDAS SOBRE LA DIETA?</h2>
            <p className="text-slate-500">Nuestro nutricionista virtual está aquí para ayudarte a entender cómo las 1000 recetas cambiarán tu vida.</p>
          </div>
          <GeminiChat />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading text-2xl font-black text-emerald-400 mb-6 uppercase tracking-tighter">REINICIO CERO AZÚCAR 1000</h2>
          <p className="text-slate-400 text-sm mb-8 max-w-2xl mx-auto leading-relaxed">
            Este es un producto digital de alta calidad. Al realizar la compra, recibirás un enlace de descarga en tu correo electrónico. No hay cargos recurrentes, es un pago único de por vida.
          </p>
          <div className="flex flex-wrap justify-center gap-6 md:gap-12 text-[10px] text-slate-500 uppercase tracking-widest font-bold">
            <a href="#" className="hover:text-emerald-400 transition-colors">Privacidad</a>
            <a href="#" className="hover:text-emerald-400 transition-colors">Condiciones</a>
            <a href="#" className="hover:text-emerald-400 transition-colors">Soporte</a>
          </div>
          <div className="mt-12 flex justify-center gap-4 opacity-50 grayscale">
            <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="Paypal" className="h-4" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-4" />
          </div>
          <p className="mt-12 text-slate-700 text-[10px]">© 2024 Reinicio Cero Azúcar. Creado para transformar vidas.</p>
        </div>
      </footer>

      {/* Mobile Sticky CTA */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 p-4 bg-white/95 backdrop-blur-md border-t border-slate-200 z-50">
        <button 
          onClick={handleBuyClick}
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 rounded-xl shadow-lg transition-transform flex items-center justify-center gap-2 text-sm uppercase tracking-wider"
        >
          ¡LO QUIERO POR $6.99! <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};

export default App;
