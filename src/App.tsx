import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Brain, Eye, Smile, Activity, ArrowUpCircle, Hand, 
  Wind, Mic, Volume2, Repeat, AlertCircle, CheckCircle2, 
  Users, MapPin, ChevronDown, Menu, X, Pill, HeartHandshake, ShieldCheck,
  BookOpen, ShoppingCart, Star, Award, Lock, Timer, Quote, MessageCircle, Clock
} from 'lucide-react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [timeLeft, setTimeLeft] = useState(15 * 60);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const minutes = Math.floor(timeLeft / 60).toString().padStart(2, '0');
  const seconds = (timeLeft % 60).toString().padStart(2, '0');

  return (
    <div className="min-h-screen bg-[#F4F7FB] font-sans text-slate-800 selection:bg-blue-200">
      {/* FAIXA DE URGÊNCIA */}
      <div className="bg-red-600 text-white px-4 py-2 flex flex-col sm:flex-row justify-center items-center gap-2 sm:gap-4 text-sm font-bold z-[100] relative text-center">
        <span className="animate-pulse flex items-center gap-2"><Timer className="w-4 h-4"/> ATENÇÃO: OFERTA POR TEMPO LIMITADO</span>
        <span className="bg-white/20 px-3 py-1 rounded-full">O desconto de R$ 450,00 por R$ 15,00 expira em: {minutes}:{seconds}</span>
      </div>

      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-sm border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-2">
              <img src="/logo.svg" alt="Guia Tourette Logo" className="w-8 h-8" />
              <span className="font-bold text-xl text-slate-900">Guia<span className="text-blue-600">Tourette</span></span>
            </div>
            
            <div className="hidden lg:flex items-center space-x-6 text-sm font-medium text-slate-600">
              <a href="#" className="text-blue-600 font-bold border-b-2 border-blue-600 pb-1">Início</a>
              <a href="#o-que-e" className="hover:text-blue-600 transition">O que é</a>
              <a href="#sintomas" className="hover:text-blue-600 transition">Sintomas</a>
              <a href="#conteudo" className="hover:text-blue-600 transition">Conteúdo do Guia</a>
              <a href="#faq" className="hover:text-blue-600 transition">FAQ</a>
              <a href="https://pay.kiwify.com.br/IIJ0CSl" target="_blank" rel="noopener noreferrer" className="bg-green-600 hover:bg-green-500 text-white px-5 py-2.5 rounded-full font-bold transition flex items-center gap-2 shadow-lg shadow-green-600/20">
                <BookOpen className="w-4 h-4" /> Quero o Guia Agora
              </a>
            </div>

            <button className="lg:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-16 md:space-y-24">
        
        {/* HERO */}
        <section className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-100 text-amber-800 font-bold text-sm">
              <Star className="w-4 h-4 fill-amber-500 text-amber-500" /> Mais de 500 famílias transformadas
            </div>
            <h1 className="text-4xl lg:text-5xl font-black text-slate-900 leading-tight">
              Entenda e Lide com a <span className="text-blue-600">Síndrome de Tourette</span> de Forma Leve e Acolhedora
            </h1>
            
            <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-2xl shadow-blue-900/5 border border-slate-100 relative md:-mr-12 lg:-mr-24 z-20 mt-6 md:mt-0">
              <p className="text-lg text-slate-700 font-medium mb-6">
                Um material direto ao ponto, feito para pais, educadores e familiares que buscam estratégias práticas para reduzir as crises e devolver a qualidade de vida para quem amam.
              </p>
              <div className="flex flex-col gap-3">
                <a href="https://pay.kiwify.com.br/IIJ0CSl" target="_blank" rel="noopener noreferrer" className="bg-green-600 hover:bg-green-500 text-white px-6 py-4 rounded-xl font-black transition-transform hover:scale-[1.02] flex items-center justify-center gap-2 text-xl shadow-lg shadow-green-600/20">
                  <ShoppingCart className="w-6 h-6" /> 
                  Sim, Quero Acessar o Guia!
                </a>
                <div className="flex justify-between items-center px-2 mt-1">
                  <span className="text-slate-600 text-sm font-medium">Acesso imediato: <strong className="text-green-600">Apenas R$ 15,00</strong></span>
                  <span className="text-slate-500 text-sm flex items-center gap-1 font-medium"><ShieldCheck className="w-4 h-4 text-green-500" /> Compra Segura</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&q=80&w=800" 
              alt="Mãe e filho sorrindo" 
              className="rounded-3xl shadow-2xl object-cover aspect-[4/3] w-full"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/30 to-transparent rounded-3xl"></div>
            
            {/* E-book floating badge */}
            <div className="absolute -bottom-6 left-4 md:-left-6 bg-white p-3 sm:p-4 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-3 sm:gap-4 z-30">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="font-bold text-slate-900 text-lg">Recomendado</p>
                <p className="text-slate-500 text-sm">Por pais e educadores</p>
              </div>
            </div>
          </div>
        </section>

        {/* O QUE É */}
        <section id="o-que-e" className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center bg-white p-6 md:p-10 rounded-3xl shadow-sm border border-slate-100">
          <div className="space-y-6">
            <h2 className="text-3xl font-black text-slate-900">O que é a Síndrome de Tourette?</h2>
            
            <div>
              <h3 className="font-bold text-slate-900 mb-2">Definição:</h3>
              <p className="text-slate-600">A Síndrome de Tourette é um distúrbio do sistema nervoso que causa movimentos e sons repetitivos e involuntários, conhecidos como tiques.</p>
            </div>
            
            <div>
              <h3 className="font-bold text-slate-900 mb-2">Explicação neurológica:</h3>
              <p className="text-slate-600">Estudos indicam anomalias em certas regiões do cérebro (incluindo os gânglios da base), nos circuitos que interconectam essas regiões e nos neurotransmissores (dopamina, serotonina e norepinefrina).</p>
            </div>
            
            <div>
              <h3 className="font-bold text-slate-900 mb-2">Idade típica:</h3>
              <p className="text-slate-600">Geralmente se manifesta na infância e adolescência, entre os 2 e 15 anos.</p>
            </div>
          </div>
          
          <div className="flex justify-center">
            <div className="relative w-64 h-64">
              <Brain className="w-full h-full text-blue-100" strokeWidth={1} />
              <div className="absolute inset-0 flex items-center justify-center">
                <Brain className="w-48 h-48 text-purple-400" strokeWidth={1.5} />
              </div>
            </div>
          </div>
        </section>

        {/* SINTOMAS */}
        <section id="sintomas" className="space-y-12">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <h2 className="text-3xl font-black text-slate-900">Sintomas</h2>
            <p className="text-slate-600">Entenda os diferentes tipos de tiques que caracterizam a síndrome.</p>
          </div>

          {/* Tiques Motores */}
          <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-slate-100">
            <h3 className="text-xl font-bold text-slate-900 mb-6">Tiques Motores (Simples & Complexos)</h3>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {[
                { icon: Eye, label: "Piscar de olhos" },
                { icon: Smile, label: "Caretas" },
                { icon: Activity, label: "Movimentos de cabeça" },
                { icon: ArrowUpCircle, label: "Pular" },
                { icon: Hand, label: "Gestos" },
              ].map((item, i) => (
                <div key={i} className="bg-[#E6F4F1] border border-[#BCE4DA] rounded-2xl p-4 flex flex-col items-center justify-center text-center gap-3 aspect-square hover:bg-[#D5EFE8] transition cursor-pointer">
                  <item.icon className="w-10 h-10 text-teal-700" strokeWidth={1.5} />
                  <span className="text-sm font-semibold text-teal-900 leading-tight">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tiques Vocais */}
          <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-slate-100">
            <h3 className="text-xl font-bold text-slate-900 mb-6">Tiques Vocais (Simples & Complexos)</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { icon: Wind, label: "Fungar" },
                { icon: Mic, label: "Pigarro" },
                { icon: Volume2, label: "Sons aleatórios" },
                { icon: Repeat, label: "Ecolalia" },
              ].map((item, i) => (
                <div key={i} className="bg-[#EAE6F5] border border-[#D1C9E9] rounded-2xl p-4 flex flex-col items-center justify-center text-center gap-3 aspect-square hover:bg-[#DDD5F0] transition cursor-pointer">
                  <item.icon className="w-10 h-10 text-purple-700" strokeWidth={1.5} />
                  <span className="text-sm font-semibold text-purple-900 leading-tight">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-red-50 border border-red-100 p-6 rounded-2xl flex items-start gap-4">
            <AlertCircle className="w-8 h-8 text-red-500 shrink-0" />
            <div>
              <h4 className="font-bold text-red-900 text-lg">Coprolalia</h4>
              <p className="text-red-700 text-sm">O uso involuntário de palavras obscenas ou socialmente inadequadas. É importante notar que este sintoma, embora muito conhecido, afeta apenas uma minoria (cerca de 10%) das pessoas com Tourette.</p>
            </div>
          </div>
        </section>

        {/* CONTEUDO DO GUIA */}
        <section id="conteudo" className="grid md:grid-cols-2 gap-12 bg-slate-900 text-white p-8 md:p-16 rounded-3xl items-center overflow-hidden relative">
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_right,_var(--tw-gradient-stops))] from-blue-400 via-transparent to-transparent"></div>
          <div className="space-y-8 relative z-10">
            <h2 className="text-3xl font-black">O que você vai aprender no Guia?</h2>
            <div className="space-y-4">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="bg-slate-800/80 p-5 rounded-2xl border border-slate-700 flex gap-4 items-start"
              >
                <CheckCircle2 className="w-6 h-6 text-blue-400 shrink-0 mt-1" />
                <div>
                  <strong className="block mb-1 text-lg">Identificação e Compreensão</strong>
                  <span className="text-slate-300 text-sm">Aprenda a diferenciar tiques simples e complexos, além de entender os gatilhos emocionais que os agravam.</span>
                </div>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className="bg-slate-800/80 p-5 rounded-2xl border border-slate-700 flex gap-4 items-start"
              >
                <CheckCircle2 className="w-6 h-6 text-blue-400 shrink-0 mt-1" />
                <div>
                  <strong className="block mb-1 text-lg">Estratégias de Redução de Estresse</strong>
                  <span className="text-slate-300 text-sm">Ferramentas práticas para o dia a dia que ajudam a diminuir a ansiedade e, consequentemente, a frequência dos episódios.</span>
                </div>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: 0.3 }}
                className="bg-slate-800/80 p-5 rounded-2xl border border-slate-700 flex gap-4 items-start"
              >
                <CheckCircle2 className="w-6 h-6 text-blue-400 shrink-0 mt-1" />
                <div>
                  <strong className="block mb-1 text-lg">Rede de Apoio (Escola e Família)</strong>
                  <span className="text-slate-300 text-sm">Como orientar professores, lidar com o bullying e criar um ambiente acolhedor e seguro dentro e fora de casa.</span>
                </div>
              </motion.div>
            </div>
          </div>
          <div className="relative z-10 flex justify-center">
             <img src="https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=600" alt="Leitura do Guia" className="rounded-2xl shadow-2xl opacity-80 border border-slate-700" />
          </div>
        </section>

        {/* BENEFÍCIOS */}
        <section className="space-y-10">
          <h2 className="text-3xl font-black text-slate-900 text-center">Por que este material é diferente?</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-4">
                <Brain className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg mb-3">Linguagem Acessível</h3>
              <p className="text-slate-600 text-sm leading-relaxed">Sem termos médicos complicados. Explicamos tudo de forma clara, direta e empática, focando no que realmente importa.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition">
              <div className="w-12 h-12 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center mb-4">
                <Activity className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg mb-3">Foco na Prática</h3>
              <p className="text-slate-600 text-sm leading-relaxed">Além da teoria, o guia traz exercícios, dicas de manejo comportamental e roteiros para conversas difíceis.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition">
              <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mb-4">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg mb-3">Conteúdo Validado</h3>
              <p className="text-slate-600 text-sm leading-relaxed">Desenvolvido com base em estudos recentes e na experiência de centenas de famílias que convivem com a síndrome diariamente.</p>
            </div>
          </div>
        </section>

        {/* DEPOIMENTOS */}
        <section className="space-y-10">
          <h2 className="text-3xl font-black text-slate-900 text-center">O que dizem as famílias que já leram</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Mariana S.", role: "Mãe do Pedro (9 anos)", text: "Eu estava perdida e exausta. O guia não só me ajudou a entender o que meu filho passa, mas me deu ferramentas reais para acalmá-lo nas crises." },
              { name: "Carlos e Paula", role: "Pais", text: "Linguagem simples e sem rodeios médicos. Aplicamos a estratégia de redução de estresse e já notamos os tiques vocais diminuírem na primeira semana." },
              { name: "Prof. Juliana", role: "Educadora Infantil", text: "Excelente material! Comprei para entender melhor um aluno e acabei compartilhando com toda a coordenação da escola. Fez toda a diferença." }
            ].map((dep, i) => (
              <div key={i} className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-slate-100 relative">
                <Quote className="w-10 h-10 text-blue-100 absolute top-6 right-6" />
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} className="w-5 h-5 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-slate-700 italic mb-6">"{dep.text}"</p>
                <div>
                  <p className="font-bold text-slate-900">{dep.name}</p>
                  <p className="text-slate-500 text-sm">{dep.role}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CHECKOUT / OFERTA */}
        <section className="bg-blue-50 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
            <div className="grid md:grid-cols-2">
              <div className="p-6 md:p-10 space-y-6">
                <h2 className="text-3xl font-black text-slate-900 leading-tight">Adquira agora e transforme o convívio!</h2>
                <p className="text-slate-600">
                  O guia completo em formato digital (PDF). Acesse imediatamente no seu celular, tablet ou computador logo após a confirmação do pagamento.
                </p>
                <div className="space-y-4 pt-4">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                    <span className="text-slate-700 font-medium">Acesso imediato ao E-book</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                    <span className="text-slate-700 font-medium">Leitura fácil e adaptada</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                    <span className="text-slate-700 font-medium">Suporte via email para dúvidas</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-slate-900 text-white p-8 md:p-10 flex flex-col justify-center items-center text-center space-y-6 relative overflow-hidden">
                <div className="absolute top-0 inset-x-0 bg-red-600 text-white text-xs font-bold py-1.5 uppercase tracking-widest animate-pulse">
                  Últimas Horas com Desconto
                </div>
                <div className="pt-4">
                  <span className="text-slate-400 line-through text-xl">De: R$ 450,00</span>
                  <div className="text-6xl font-black text-green-400 mt-1 mb-2">R$ 15,00</div>
                  <span className="bg-green-500/20 text-green-300 px-3 py-1 rounded-full text-sm font-bold inline-block border border-green-500/30">
                    PAGAMENTO ÚNICO
                  </span>
                  <p className="text-slate-400 text-sm mt-3">Sem mensalidades ou taxas ocultas.</p>
                </div>
                
                <a href="https://pay.kiwify.com.br/IIJ0CSl" target="_blank" rel="noopener noreferrer" className="w-full bg-green-500 hover:bg-green-400 text-slate-900 font-black py-4 px-8 rounded-xl text-lg transition-transform hover:scale-105 flex items-center justify-center gap-2 shadow-xl shadow-green-500/20">
                  <ShoppingCart className="w-6 h-6" /> Comprar Agora
                </a>
                
                <div className="flex items-center gap-2 text-slate-400 text-sm mt-2">
                  <Lock className="w-4 h-4" /> Pagamento 100% Seguro
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="bg-white p-6 md:p-10 rounded-3xl shadow-sm border border-slate-100 max-w-4xl mx-auto w-full">
          <h2 className="text-3xl font-black text-slate-900 text-center mb-8">Dúvidas Frequentes</h2>
          <div className="space-y-4">
            {[
              { q: "Como vou receber o E-book?", a: "Assim que o pagamento for aprovado, você receberá um email da Kiwify com o link para baixar o seu guia em formato PDF." },
              { q: "Posso ler no celular?", a: "Sim! O guia é formatado para leitura agradável em qualquer dispositivo: celular, tablet ou computador." },
              { q: "Quais as formas de pagamento?", a: "Aceitamos PIX (aprovação imediata), Cartão de Crédito e Boleto." },
              { q: "Tem garantia?", a: "Sim, você tem 7 dias de garantia incondicional. Se não gostar, devolvemos 100% do seu dinheiro." }
            ].map((item, i) => (
              <div key={i} className="border-b border-slate-100 pb-4 group">
                <button className="w-full flex justify-between items-center text-left font-bold text-slate-800 hover:text-blue-600 transition">
                  {item.q}
                  <ChevronDown className="w-5 h-5 text-slate-400" />
                </button>
                <p className="mt-2 text-slate-600 text-sm hidden group-hover:block">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="bg-slate-900 text-slate-400 py-12 mt-12 border-t-4 border-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <img src="/logo.svg" alt="Guia Tourette Logo" className="w-6 h-6 grayscale brightness-200" />
              <span className="font-bold text-lg text-white">Guia<span className="text-blue-500">Tourette</span></span>
            </div>
            <p className="text-sm">Informação, acolhimento e suporte para famílias e pacientes.</p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Links Úteis</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#o-que-e" className="hover:text-white transition">Sobre a Síndrome</a></li>
              <li><a href="#sintomas" className="hover:text-white transition">Sintomas</a></li>
              <li><a href="#conteudo" className="hover:text-white transition">Conteúdo do Guia</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Políticas</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition">Termos de Uso</a></li>
              <li><a href="#" className="hover:text-white transition">Privacidade</a></li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
