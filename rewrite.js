const fs = require('fs');

const code = `import { useState } from 'react';
import { 
  Brain, Eye, Smile, Activity, ArrowUpCircle, Hand, 
  Wind, Mic, Volume2, Repeat, AlertCircle, CheckCircle2, 
  Users, MapPin, ChevronDown, Menu, X, Pill, HeartHandshake, ShieldCheck
} from 'lucide-react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F4F7FB] font-sans text-slate-800 selection:bg-blue-200">
      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-sm border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-2">
              <Brain className="w-8 h-8 text-blue-600" />
              <span className="font-bold text-xl text-slate-900">Tourette<span className="text-blue-600">Info</span></span>
            </div>
            
            <div className="hidden lg:flex items-center space-x-6 text-sm font-medium text-slate-600">
              <a href="#" className="text-blue-600 font-bold border-b-2 border-blue-600 pb-1">Início</a>
              <a href="#" className="hover:text-blue-600 transition">Sobre Tourette</a>
              <a href="#" className="hover:text-blue-600 transition">Sintomas</a>
              <a href="#" className="hover:text-blue-600 transition">Tratamentos</a>
              <a href="#" className="hover:text-blue-600 transition">Dificuldades</a>
              <a href="#" className="hover:text-blue-600 transition">Apoio</a>
              <a href="#" className="hover:text-blue-600 transition">Contato</a>
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full font-bold transition">
                Agendar Consulta
              </button>
            </div>

            <button className="lg:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-24">
        
        {/* HERO */}
        <section className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 relative z-10">
            <h1 className="text-4xl lg:text-5xl font-black text-slate-900 leading-tight">
              Entendendo a Síndrome de Tourette: Caminhos para Compreensão e Apoio
            </h1>
            
            <div className="bg-white p-6 rounded-2xl shadow-xl shadow-blue-900/5 border border-slate-100 relative -mr-12 lg:-mr-24 z-20">
              <p className="text-lg text-slate-700 font-medium">
                Distúrbio neuropsiquiátrico caracterizado por tiques involuntários. Informação é o primeiro passo para o acolhimento.
              </p>
              <div className="flex gap-4 mt-6">
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-bold transition">Saiba Mais</button>
                <button className="bg-slate-100 hover:bg-slate-200 text-blue-700 px-6 py-2.5 rounded-lg font-bold transition">Conheça os Sintomas</button>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&q=80&w=800" 
              alt="Mãe e filho sorrindo" 
              className="rounded-3xl shadow-2xl object-cover aspect-[4/3] w-full"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 to-transparent rounded-3xl"></div>
          </div>
        </section>

        {/* O QUE É */}
        <section className="grid lg:grid-cols-2 gap-16 items-center bg-white p-10 rounded-3xl shadow-sm border border-slate-100">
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
        <section className="space-y-12">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <h2 className="text-3xl font-black text-slate-900">Sintomas</h2>
            <p className="text-slate-600">Entenda os diferentes tipos de tiques que caracterizam a síndrome.</p>
          </div>

          {/* Tiques Motores */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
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
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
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

        {/* DIAGNOSTICO & AVALIACAO */}
        <section className="grid md:grid-cols-2 gap-12 bg-slate-900 text-white p-10 md:p-16 rounded-3xl items-center overflow-hidden relative">
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_right,_var(--tw-gradient-stops))] from-blue-400 via-transparent to-transparent"></div>
          <div className="space-y-8 relative z-10">
            <h2 className="text-3xl font-black">Diagnóstico & Avaliação</h2>
            <ul className="space-y-6">
              <li className="flex gap-4">
                <CheckCircle2 className="w-6 h-6 text-blue-400 shrink-0" />
                <div>
                  <strong className="block mb-1 text-lg">Critérios do DSM-5</strong>
                  <span className="text-slate-300 text-sm">Presença de múltiplos tiques motores e pelo menos um vocal, persistindo por mais de um ano, com início antes dos 18 anos.</span>
                </div>
              </li>
              <li className="flex gap-4">
                <CheckCircle2 className="w-6 h-6 text-blue-400 shrink-0" />
                <div>
                  <strong className="block mb-1 text-lg">Avaliação clínica</strong>
                  <span className="text-slate-300 text-sm">Baseada no histórico médico e observação dos sintomas; não existem exames de sangue ou de imagem que confirmem a síndrome.</span>
                </div>
              </li>
              <li className="flex gap-4">
                <CheckCircle2 className="w-6 h-6 text-blue-400 shrink-0" />
                <div>
                  <strong className="block mb-1 text-lg">Importância do profissional</strong>
                  <span className="text-slate-300 text-sm">Um neurologista ou psiquiatra especializado é fundamental para o diagnóstico correto e descarte de outras condições.</span>
                </div>
              </li>
            </ul>
          </div>
          <div className="relative z-10 flex justify-center">
             <img src="https://images.unsplash.com/photo-1559757175-9b989fb53177?auto=format&fit=crop&q=80&w=400" alt="Exame cerebral" className="rounded-2xl shadow-2xl opacity-80 mix-blend-luminosity border border-slate-700" />
          </div>
        </section>

        {/* FATORES & CAUSAS */}
        <section className="space-y-10">
          <h2 className="text-3xl font-black text-slate-900 text-center">Fatores & Causas</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition">
              <h3 className="font-bold text-lg mb-3">Influência Genética</h3>
              <p className="text-slate-600 text-sm leading-relaxed">A genética desempenha um papel importante. A síndrome tende a ocorrer em famílias, embora o mecanismo exato de herança seja complexo.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition">
              <h3 className="font-bold text-lg mb-3">Fatores Cerebrais</h3>
              <p className="text-slate-600 text-sm leading-relaxed">Anormalidades no desenvolvimento de certas áreas cerebrais e na comunicação entre elas via neurotransmissores contribuem para o quadro.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition">
              <h3 className="font-bold text-lg mb-3">Comorbidades (TDAH, TOC)</h3>
              <p className="text-slate-600 text-sm leading-relaxed">Fatores ambientais e genéticos que causam Tourette frequentemente estão ligados a condições como TDAH (Transtorno do Déficit de Atenção) e TOC.</p>
            </div>
          </div>
        </section>

        {/* TRATAMENTOS */}
        <section className="bg-blue-50 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-16 space-y-12">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-black text-slate-900 mb-4">Tratamentos & Manejo</h2>
              <p className="text-slate-600 max-w-2xl mx-auto">Não há cura, mas existem diversas abordagens para ajudar a gerenciar os sintomas e melhorar a qualidade de vida.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 text-center flex flex-col items-center hover:-translate-y-1 transition-transform cursor-pointer">
                <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-6">
                  <Brain className="w-8 h-8" />
                </div>
                <h3 className="font-bold text-lg mb-3">Terapia Comportamental</h3>
                <p className="text-slate-600 text-sm">CBIT (Intervenção Comportamental Abrangente para Tiques) ajuda os pacientes a reconhecerem os impulsos pré-tique e realizarem comportamentos concorrentes.</p>
              </div>
              
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 text-center flex flex-col items-center hover:-translate-y-1 transition-transform cursor-pointer">
                <div className="w-16 h-16 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mb-6">
                  <Pill className="w-8 h-8" />
                </div>
                <h3 className="font-bold text-lg mb-3">Medicação</h3>
                <p className="text-slate-600 text-sm">Em casos onde os tiques causam dor, lesões ou interferem severamente na vida, medicamentos podem ser prescritos para ajudar no controle.</p>
              </div>

              <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 text-center flex flex-col items-center hover:-translate-y-1 transition-transform cursor-pointer">
                <div className="w-16 h-16 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center mb-6">
                  <HeartHandshake className="w-8 h-8" />
                </div>
                <h3 className="font-bold text-lg mb-3">Suporte Familiar</h3>
                <p className="text-slate-600 text-sm">Educação e apoio contínuo para a família e escola criam um ambiente acolhedor, reduzindo a ansiedade que costuma piorar os tiques.</p>
              </div>
            </div>
          </div>
        </section>

        {/* VIVENDO COM TOURETTE & RECURSOS */}
        <section className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-8 bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <h2 className="text-3xl font-black text-slate-900">"Vivendo com Tourette"</h2>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <div className="w-2 h-2 mt-2 bg-blue-500 rounded-full shrink-0"></div>
                <p className="text-slate-700"><strong>Impactos:</strong> Os tiques podem afetar o aprendizado, a socialização e a autoestima.</p>
              </li>
              <li className="flex gap-3">
                <div className="w-2 h-2 mt-2 bg-blue-500 rounded-full shrink-0"></div>
                <p className="text-slate-700"><strong>Vida escolar e social:</strong> Crianças precisam de adaptações escolares e proteção contra bullying.</p>
              </li>
              <li className="flex gap-3">
                <div className="w-2 h-2 mt-2 bg-blue-500 rounded-full shrink-0"></div>
                <p className="text-slate-700"><strong>Construindo resiliência:</strong> Focar nos talentos e hobbies ajuda a manter a confiança em alta.</p>
              </li>
              <li className="flex gap-3">
                <div className="w-2 h-2 mt-2 bg-blue-500 rounded-full shrink-0"></div>
                <p className="text-slate-700"><strong>Mitos vs. Fatos:</strong> Desmistificar a condição para amigos e familiares é um passo essencial.</p>
              </li>
            </ul>
            <img src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&q=80&w=800" alt="Grupo de apoio" className="rounded-2xl shadow-sm w-full h-48 object-cover" />
          </div>

          <div className="space-y-8 bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <h2 className="text-3xl font-black text-slate-900">Recursos e Apoio</h2>
            <div className="space-y-4">
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 hover:border-blue-200 transition cursor-pointer">
                <h4 className="font-bold text-blue-700 flex items-center gap-2"><ShieldCheck className="w-5 h-5"/> Associações</h4>
                <p className="text-sm text-slate-600 mt-1">ASTOC (Associação Brasileira de Síndrome de Tourette).</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 hover:border-blue-200 transition cursor-pointer">
                <h4 className="font-bold text-blue-700 flex items-center gap-2"><Users className="w-5 h-5"/> Grupos de Apoio</h4>
                <p className="text-sm text-slate-600 mt-1">Conectar-se com outras famílias traz alívio emocional e troca de estratégias.</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 hover:border-blue-200 transition cursor-pointer">
                <h4 className="font-bold text-blue-700 flex items-center gap-2"><Brain className="w-5 h-5"/> Material Educacional</h4>
                <p className="text-sm text-slate-600 mt-1">Guias para professores, cartilhas informativas e palestras de conscientização.</p>
              </div>
            </div>
             <img src="https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&q=80&w=800" alt="Reunião de apoio" className="rounded-2xl shadow-sm w-full h-40 object-cover" />
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100 max-w-4xl mx-auto w-full">
          <h2 className="text-3xl font-black text-slate-900 text-center mb-8">FAQ</h2>
          <div className="space-y-4">
            {[
              "A Síndrome de Tourette tem cura?",
              "Qual a frequência dos tiques?",
              "Quais são os estigmas associados?",
              "Quais são as abordagens terapêuticas?"
            ].map((q, i) => (
              <div key={i} className="border-b border-slate-100 pb-4">
                <button className="w-full flex justify-between items-center text-left font-bold text-slate-800 hover:text-blue-600 transition">
                  {q}
                  <ChevronDown className="w-5 h-5 text-slate-400" />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* CONTATO & AGENDAMENTO */}
        <section className="bg-white p-8 md:p-12 rounded-3xl shadow-xl shadow-blue-900/5 border border-slate-100 grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-black text-slate-900 mb-6">Contato & Agendamento</h2>
            <form className="space-y-4">
              <div>
                <input type="text" placeholder="Nome" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                <input type="email" placeholder="Email" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                <textarea rows={4} placeholder="Mensagem" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"></textarea>
              </div>
              <button type="button" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl px-4 py-4 transition">
                Enviar
              </button>
            </form>
          </div>
          
          <div className="flex flex-col">
            <div className="flex-grow bg-slate-100 rounded-2xl overflow-hidden relative mb-6 min-h-[200px]">
              <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800" alt="Mapa" className="w-full h-full object-cover opacity-80" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white p-3 rounded-full shadow-lg">
                  <MapPin className="w-6 h-6 text-red-500" />
                </div>
              </div>
            </div>
            <button className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl px-4 py-4 transition">
              Marque uma Avaliação
            </button>
          </div>
        </section>
        
        {/* LOGOS / PARTNERS */}
        <section className="flex flex-col items-center justify-center py-8 opacity-60 grayscale hover:grayscale-0 transition duration-500 cursor-pointer">
           <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6">Parceiros e Certificações</h4>
           <div className="flex gap-12 items-center">
              <div className="text-2xl font-black text-slate-800">ASTOC</div>
              <div className="text-xl font-bold text-slate-600 flex items-center gap-2">
                <ShieldCheck className="w-6 h-6" /> Partners
              </div>
           </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="bg-slate-900 text-slate-400 py-12 mt-12 border-t-4 border-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Brain className="w-6 h-6 text-blue-500" />
              <span className="font-bold text-lg text-white">Tourette<span className="text-blue-500">Info</span></span>
            </div>
            <p className="text-sm">Informação, acolhimento e suporte para famílias e pacientes.</p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Links Úteis</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition">Sobre a Síndrome</a></li>
              <li><a href="#" className="hover:text-white transition">Diagnóstico</a></li>
              <li><a href="#" className="hover:text-white transition">Tratamentos</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Redes Sociais</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition">Instagram</a></li>
              <li><a href="#" className="hover:text-white transition">Facebook</a></li>
              <li><a href="#" className="hover:text-white transition">YouTube</a></li>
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
`

fs.writeFileSync('src/App.tsx', code);
