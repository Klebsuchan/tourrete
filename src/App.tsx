import { useState, useEffect } from 'react';
import { 
  CheckCircle2, Brain, Heart, Quote, Star, Smile, ArrowUp, Trophy, 
  Instagram, Facebook, Twitter, Mail, ChevronDown, ChevronUp, X, ShieldCheck, 
  Globe2, HeartHandshake, BadgeCheck, Clock, Sun, Moon 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- DATA ---

const testimonialsData = [
  {
    name: "Ana S.",
    role: "Mãe do Pedro (9 anos)",
    img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=faces",
    fullStory: "Meu filho sofria muito com tiques motores complexos na escola. Como mãe, me sentia impotente. As dicas que vieram com este e-book salvaram nosso ano letivo. Entreguei para a coordenação e, pela primeira vez, os professores entenderam que não era 'falta de educação'."
  },
  {
    name: "Carlos M.",
    role: "Pai da Sofia (12 anos)",
    img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=faces",
    fullStory: "O diagnóstico nos assustou muito no começo. Este guia foi a luz no fim do túnel. As estratégias de coping ajudaram a Sofia a reduzir os tiques durante as crises de ansiedade. Recomendo para todos os pais que estão passando por isso."
  }
];

const recentSales = [
  { name: "Juliana T.", city: "São Paulo, SP" },
  { name: "Marcos R.", city: "Curitiba, PR" },
  { name: "Fernanda L.", city: "Belo Horizonte, MG" },
  { name: "Roberto C.", city: "Rio de Janeiro, RJ" }
];

const faqData = [
  { question: "Como vou receber o guia?", answer: "Logo após a confirmação do pagamento, você receberá um e-mail com o link de acesso imediato ao material." },
  { question: "Quais as formas de pagamento?", answer: "Aceitamos PIX, cartões de crédito e boleto bancário." },
  { question: "O material é físico ou digital?", answer: "O guia é 100% digital (e-book em formato PDF), o que permite que você acesse imediatamente no celular, tablet ou computador." },
  { question: "Serve para crianças ou adultos?", answer: "O guia contém orientações que abrangem tanto o manejo em diferentes faixas etárias, sendo muito útil para os familiares de crianças e adolescentes." }
];

// --- COMPONENTS ---

function ThemeToggle() {
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains('dark'));

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <button
      onClick={() => setIsDark(!isDark)}
      className="fixed top-4 right-4 md:top-8 md:right-8 z-50 p-3 rounded-full bg-white dark:bg-slate-800 shadow-lg border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:scale-110 transition-transform duration-300"
      aria-label="Alternar tema"
    >
      {isDark ? <Sun className="h-6 w-6 text-yellow-400" /> : <Moon className="h-6 w-6 text-[#7955E6]" />}
    </button>
  );
}

function RecentSalesToast() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const initialTimeout = setTimeout(() => {
      setIsVisible(true);
      setTimeout(() => {
        setIsVisible(false);
        setTimeout(() => {
          setCurrentIndex((prev) => (prev + 1) % recentSales.length);
        }, 1000);
      }, 6000);
    }, 3000);

    const interval = setInterval(() => {
      setIsVisible(true);
      setTimeout(() => {
        setIsVisible(false);
        setTimeout(() => {
          setCurrentIndex((prev) => (prev + 1) % recentSales.length);
        }, 1000);
      }, 6000);
    }, 20000);

    return () => {
      clearTimeout(initialTimeout);
      clearInterval(interval);
    };
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, x: -20 }}
          animate={{ opacity: 1, y: 0, x: 0 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          className="fixed bottom-4 left-4 md:bottom-8 md:left-8 z-50 bg-white dark:bg-slate-800 shadow-2xl rounded-xl p-4 border-l-4 border-[#25D366] flex items-center gap-4 max-w-sm"
        >
          <div className="w-12 h-12 rounded-full bg-[#BEE0C8]/30 flex items-center justify-center flex-shrink-0">
            <CheckCircle2 className="w-6 h-6 text-[#25D366]" />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-800 dark:text-slate-200">{recentSales[currentIndex].name}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">de {recentSales[currentIndex].city} acabou de comprar.</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function FAQItem({ question, answer }: { question: string; answer: string; key?: number }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-slate-200 dark:border-slate-700 py-6">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center text-left focus:outline-none group"
      >
        <span className="text-lg font-bold text-slate-800 dark:text-slate-200 group-hover:text-[#7955E6] dark:group-hover:text-[#A084E8] transition-colors pr-4">{question}</span>
        {isOpen ? (
          <ChevronUp className="h-5 w-5 text-[#7955E6] flex-shrink-0 ml-4" />
        ) : (
          <ChevronDown className="h-5 w-5 text-slate-400 group-hover:text-[#7955E6] transition-colors flex-shrink-0 ml-4" />
        )}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="pt-4 text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState(15 * 60);

  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="flex items-center justify-center gap-2 mb-10 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 py-3 px-6 rounded-full w-fit mx-auto font-bold border border-red-200 dark:border-red-800 shadow-sm animate-pulse">
      <Clock className="w-5 h-5" />
      <span>
        Oferta expira em: {minutes.toString().padStart(2, '0')}:{seconds.toString().padStart(2, '0')} minutos
      </span>
    </div>
  );
}


const quizQuestions = [
  { question: "Você já se sentiu sem saber como explicar os tiques do seu filho para outras pessoas?", options: ["Sim, frequentemente", "Às vezes", "Não, é tranquilo"], correct: 0 },
  { question: "A escola já sugeriu que os tiques fossem problemas comportamentais?", options: ["Sim, e isso nos frustrou", "Ainda não, mas tenho receio", "Não, eles compreendem bem"], correct: 0 },
  { question: "Você tem medo do impacto dos tiques na autoestima do seu filho no futuro?", options: ["Sim, muito", "Um pouco", "Acredito que ele vai lidar bem"], correct: 0 }
];

function QuizSection() {
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showResult, setShowResult] = useState(false);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const handleAnswer = (idx: number) => {
    setSelectedIdx(idx);
    setTimeout(() => {
      const newAnswers = [...answers, idx];
      setAnswers(newAnswers);
      setSelectedIdx(null);
      if (currentQ < quizQuestions.length - 1) {
        setCurrentQ(currentQ + 1);
      } else {
        setShowResult(true);
      }
    }, 600);
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl p-8 max-w-2xl mx-auto border border-slate-100 dark:border-slate-700">
      {!showResult ? (
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQ}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <span className="text-sm font-bold text-[#7955E6] dark:text-[#A084E8] uppercase tracking-wider">
                  Pergunta {currentQ + 1} de {quizQuestions.length}
                </span>
                <span className="text-sm text-slate-400 font-medium">{Math.round(((currentQ) / quizQuestions.length) * 100)}% concluído</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-2">
                <div 
                  className="bg-[#7955E6] h-2 rounded-full transition-all duration-500" 
                  style={{ width: `${((currentQ) / quizQuestions.length) * 100}%` }}
                ></div>
              </div>
            </div>
            
            <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-6">{quizQuestions[currentQ].question}</h3>
            
            <div className="space-y-3">
              {quizQuestions[currentQ].options.map((opt, idx) => {
                let btnStyle = "bg-slate-50 dark:bg-slate-900/50 hover:bg-[#E4F1F5] dark:hover:bg-slate-700 border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-200";
                let icon = <div className="w-5 h-5 rounded-full border-2 border-slate-300 dark:border-slate-500 flex-shrink-0" />;
                
                if (selectedIdx === idx) {
                  btnStyle = "bg-[#BEE0C8] dark:bg-[#7FB38C]/30 border-[#7FB38C] text-[#2F643C] dark:text-[#7FB38C] font-bold";
                  icon = <CheckCircle2 className="h-5 w-5 text-[#7FB38C] flex-shrink-0" />;
                }
                
                return (
                  <button
                    key={idx}
                    onClick={() => handleAnswer(idx)}
                    disabled={selectedIdx !== null}
                    className={`w-full text-left p-4 rounded-xl border transition-all duration-300 flex items-center gap-4 ${btnStyle}`}
                  >
                    {icon}
                    <span className="text-lg">{opt}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="w-20 h-20 bg-[#FCF5E3] dark:bg-yellow-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
            <Trophy className="h-10 w-10 text-[#7FB38C]" strokeWidth={1.5} />
          </div>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-4">Este guia foi feito para você!</h3>
          <p className="text-slate-600 dark:text-slate-300 font-medium mb-8 leading-relaxed">
            Suas respostas indicam que você está buscando ativamente entender e apoiar seu filho da melhor maneira possível. O guia completo contém exatamente o direcionamento que você precisa.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => { setCurrentQ(0); setAnswers([]); setShowResult(false); }}
              className="px-6 py-3 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 rounded-full font-bold transition-colors"
            >
              Tentar Novamente
            </button>
            <a
              href="https://pay.kiwify.com.br/IIJ0CSl" target="_blank" rel="noopener noreferrer"
              className="px-6 py-3 bg-[#7955E6] hover:bg-[#6A4CD1] transform hover:scale-105 transition-all duration-300 rounded-full font-bold text-white shadow-md shimmer-btn inline-block"
            >
              Garantir o Guia Agora
            </a>
          </div>
        </motion.div>
      )}
    </div>
  );
}


// --- MAIN APP ---

export default function App() {
  const [showExitModal, setShowExitModal] = useState(false);
  const [hasShownExitModal, setHasShownExitModal] = useState(false);
  const [selectedTestimonial, setSelectedTestimonial] = useState<typeof testimonialsData[0] | null>(null);
  const [activeModal, setActiveModal] = useState<'termos' | 'privacidade' | 'garantia' | 'duvidas' | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleMouseOut = (e: MouseEvent) => {
      if (e.clientY <= 0 && !hasShownExitModal) {
        setShowExitModal(true);
        setHasShownExitModal(true);
      }
    };
    document.addEventListener('mouseout', handleMouseOut);
    return () => document.removeEventListener('mouseout', handleMouseOut);
  }, [hasShownExitModal]);

  return (
    <div className="min-h-screen bg-[#E4F1F5] dark:bg-slate-900 font-sans text-slate-900 dark:text-slate-100 selection:bg-[#7955E6] selection:text-white transition-colors duration-300">
      <ThemeToggle />
      
      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative pt-24 pb-12 lg:pt-32 lg:pb-16 px-4 md:px-6 min-h-[90vh] flex items-center overflow-hidden"
      >
        {/* Abstract Background Effects */}
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[60%] bg-[#BEE0C8] dark:bg-[#7FB38C]/10 rounded-full blur-[120px] opacity-60 z-0 pointer-events-none"></div>
        <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[50%] bg-[#7955E6]/10 dark:bg-[#7955E6]/10 rounded-full blur-[100px] opacity-70 z-0 pointer-events-none"></div>
        
        {/* Pattern overlay */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMCwgMCwgMCwgMC4wNSkiLz48L3N2Zz4=')] dark:bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LCAyNTUsIDI1NSwgMC4wNSkiLz48L3N2Zz4=')] z-0 pointer-events-none"></div>

        <div className="w-full max-w-[96%] xl:max-w-[1400px] mx-auto grid lg:grid-cols-[1fr_0.9fr] gap-8 lg:gap-12 items-center relative z-10">
          <div className="text-center lg:text-left">
            
            {/* Social Proof Above Fold */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-6">
              <div className="flex items-center gap-2 bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm px-4 py-1.5 rounded-full border border-slate-200/50 dark:border-slate-700/50 shadow-sm">
                <div className="flex text-[#F59E0B]">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">5.0 de 5</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=faces" alt="Leitor" className="w-6 h-6 rounded-full border-2 border-white dark:border-slate-900 object-cover" />
                  <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop&crop=faces" alt="Leitor" className="w-6 h-6 rounded-full border-2 border-white dark:border-slate-900 object-cover" />
                  <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=faces" alt="Leitor" className="w-6 h-6 rounded-full border-2 border-white dark:border-slate-900 object-cover" />
                </div>
                <span className="text-xs font-bold text-slate-600 dark:text-slate-400">
                  <strong className="text-slate-900 dark:text-white">+2.000</strong> famílias ajudadas
                </span>
              </div>
            </div>
            
            <div className="inline-block bg-gradient-to-r from-[#BEE0C8] to-[#92C7A1] dark:from-[#7FB38C]/30 dark:to-[#7FB38C]/10 text-[#2F643C] dark:text-[#7FB38C] px-5 py-2 rounded-full text-sm font-black tracking-wide mb-6 shadow-sm border border-[#92C7A1]/30">
              O GUIA DEFINITIVO PARA FAMÍLIAS
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black leading-[1.05] text-slate-900 dark:text-slate-100 mb-6 tracking-tighter">
              Entenda e Apoie Quem Convive com <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7955E6] to-[#A084E8]">Síndrome de Tourette</span>
            </h1>
            
            <ul className="space-y-3 mb-8 text-left w-full lg:max-w-xl mx-auto lg:mx-0">
              <li className="flex items-start gap-3 bg-white/60 dark:bg-slate-800/40 backdrop-blur-sm p-3.5 md:p-4 rounded-2xl border border-slate-200/50 dark:border-slate-700/50 shadow-sm hover:shadow-md transition-shadow">
                <CheckCircle2 className="w-6 h-6 md:w-7 md:h-7 text-[#7FB38C] shrink-0 mt-0.5" strokeWidth={2.5} />
                <span className="text-base md:text-lg text-slate-700 dark:text-slate-300 font-medium leading-snug">Aprenda estratégias validadas para lidar com <strong className="text-slate-900 dark:text-white font-bold">crises e tiques</strong> no dia a dia.</span>
              </li>
              <li className="flex items-start gap-3 bg-white/60 dark:bg-slate-800/40 backdrop-blur-sm p-3.5 md:p-4 rounded-2xl border border-slate-200/50 dark:border-slate-700/50 shadow-sm hover:shadow-md transition-shadow">
                <CheckCircle2 className="w-6 h-6 md:w-7 md:h-7 text-[#7FB38C] shrink-0 mt-0.5" strokeWidth={2.5} />
                <span className="text-base md:text-lg text-slate-700 dark:text-slate-300 font-medium leading-snug">Melhore a comunicação e proteja a <strong className="text-slate-900 dark:text-white font-bold">autoestima</strong> no ambiente familiar.</span>
              </li>
              <li className="flex items-start gap-3 bg-white/60 dark:bg-slate-800/40 backdrop-blur-sm p-3.5 md:p-4 rounded-2xl border border-slate-200/50 dark:border-slate-700/50 shadow-sm hover:shadow-md transition-shadow">
                <CheckCircle2 className="w-6 h-6 md:w-7 md:h-7 text-[#7FB38C] shrink-0 mt-0.5" strokeWidth={2.5} />
                <span className="text-base md:text-lg text-slate-700 dark:text-slate-300 font-medium leading-snug">Tenha um suporte emocional passo a passo para <strong className="text-slate-900 dark:text-white font-bold">não se sentir sozinho(a)</strong>.</span>
              </li>
            </ul>
            
            <div className="flex flex-col items-center lg:items-start bg-white dark:bg-slate-800 p-6 md:p-8 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xl relative overflow-hidden w-full lg:max-w-xl mx-auto lg:mx-0">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#7955E6]/5 dark:bg-[#7955E6]/10 rounded-full blur-2xl pointer-events-none"></div>
              
              <div className="flex items-center gap-3 mb-5 relative z-10">
                <span className="text-lg md:text-xl text-slate-400 line-through font-bold">De R$ 29,90</span>
                <span className="bg-[#FCF5E3] border border-[#F59E0B]/30 text-[#B45309] font-black px-4 py-1.5 md:px-5 md:py-2 rounded-full text-sm md:text-base shadow-sm animate-pulse flex items-center gap-1.5 md:gap-2">
                  <Clock className="w-4 h-4 md:w-5 md:h-5" /> APENAS HOJE: R$ 15,00
                </span>
              </div>
              <a 
                href="https://pay.kiwify.com.br/IIJ0CSl" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="relative z-10 bg-[#7955E6] hover:bg-[#6A4CD1] transform hover:-translate-y-1 transition-all duration-300 text-white rounded-2xl py-4 px-8 md:px-10 font-black text-xl md:text-2xl shadow-[0_15px_35px_rgba(121,85,230,0.4)] hover:shadow-[0_20px_40px_rgba(121,85,230,0.5)] w-full text-center shimmer-btn flex flex-col items-center leading-tight"
              >
                <span>QUERO BAIXAR O GUIA AGORA</span>
                <span className="text-sm md:text-base font-medium opacity-90 mt-1 uppercase tracking-wider">Acesso Imediato</span>
              </a>
              <div className="flex flex-wrap justify-center lg:justify-start items-center gap-4 mt-6 text-sm md:text-base text-slate-500 dark:text-slate-400 font-bold relative z-10">
                <div className="flex items-center gap-1.5 md:gap-2"><ShieldCheck className="w-5 h-5 md:w-6 md:h-6 text-[#7FB38C]" /> Compra Segura</div>
                <div className="flex items-center gap-1.5 md:gap-2"><BadgeCheck className="w-5 h-5 md:w-6 md:h-6 text-[#7955E6]" /> 7 Dias de Garantia</div>
              </div>
            </div>
            
          </div>
          
          <div className="relative mx-auto w-full flex justify-center items-center mt-12 lg:mt-0">
            {/* Ambient Glow for Book */}
            <div className="absolute w-[120%] h-[120%] bg-[#C1DFCD] dark:bg-[#7FB38C]/20 rounded-full -z-10 blur-[80px] opacity-70 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
            
            <div className="relative z-20">
              {/* Floating Badge 1 */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute -top-6 -right-4 lg:-right-8 bg-white dark:bg-slate-800 p-3 lg:p-4 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700 z-30 flex items-center gap-3 backdrop-blur-md bg-white/90 dark:bg-slate-800/90"
              >
                <div className="bg-[#FCF5E3] dark:bg-[#F59E0B]/20 p-2 lg:p-2.5 rounded-full">
                  <Star className="w-5 h-5 lg:w-6 lg:h-6 text-[#F59E0B]" fill="currentColor" />
                </div>
                <div>
                  <p className="text-[10px] lg:text-xs font-bold text-slate-500 dark:text-slate-400 uppercase leading-none mb-1">Conteúdo</p>
                  <p className="text-sm lg:text-lg font-black text-slate-900 dark:text-white leading-none">100% Digital</p>
                </div>
              </motion.div>

              {/* Floating Badge 2 */}
              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-8 -left-4 lg:-left-10 bg-white dark:bg-slate-800 p-3 lg:p-4 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700 z-30 flex items-center gap-3 backdrop-blur-md bg-white/90 dark:bg-slate-800/90"
              >
                <div className="bg-[#E4F1F5] dark:bg-[#7FB38C]/20 p-2 lg:p-2.5 rounded-full">
                  <Heart className="w-5 h-5 lg:w-6 lg:h-6 text-[#2F643C] dark:text-[#7FB38C]" fill="currentColor" />
                </div>
                <div>
                  <p className="text-[10px] lg:text-xs font-bold text-slate-500 dark:text-slate-400 uppercase leading-none mb-1">Aprovado por</p>
                  <p className="text-sm lg:text-lg font-black text-slate-900 dark:text-white leading-none">Especialistas</p>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              >
                <div className="relative w-[260px] sm:w-[320px] lg:w-[380px] xl:w-[440px] h-[360px] sm:h-[440px] lg:h-[500px] xl:h-[580px] bg-gradient-to-br from-[#E6F0F2] via-white to-[#CBE1EA] dark:from-slate-800 dark:via-slate-800 dark:to-slate-900 rounded-r-3xl rounded-l-md shadow-[20px_20px_50px_rgba(0,0,0,0.25)] dark:shadow-[20px_20px_50px_rgba(0,0,0,0.5)] border-l-[16px] lg:border-l-[20px] border-[#8CB9CA] dark:border-[#5C7F8C] flex flex-col p-8 lg:p-10 text-center transform rotate-3 hover:rotate-0 transition-transform duration-700 mx-auto overflow-hidden before:absolute before:inset-0 before:bg-[linear-gradient(90deg,rgba(255,255,255,0.7)_0%,rgba(255,255,255,0)_12%,rgba(255,255,255,0)_88%,rgba(255,255,255,0.2)_100%)] after:absolute after:inset-y-0 after:left-[16px] lg:after:left-[20px] after:w-[1px] after:bg-black/15 dark:after:bg-black/40">
                  
                  <div className="bg-[#7955E6] text-white text-[10px] lg:text-xs font-black uppercase tracking-widest py-1.5 px-4 mb-6 lg:mb-8 rounded-full mx-auto shadow-md">
                    Edição Atualizada
                  </div>

                  <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight text-slate-800 dark:text-white mb-2 lg:mb-3 tracking-tight">
                    SÍNDROME DE<br/>TOURETTE
                  </h3>
                  <p className="text-xs lg:text-sm font-bold text-[#7955E6] dark:text-[#A084E8] uppercase tracking-[0.2em] mb-8 lg:mb-10">
                    O Guia Completo
                  </p>
                  
                  <div className="flex-grow flex items-center justify-center relative">
                    <div className="absolute inset-0 bg-[#BEE0C8]/50 dark:bg-[#7FB38C]/10 rounded-full blur-xl animate-pulse"></div>
                    <div className="w-24 h-24 lg:w-32 lg:h-32 bg-gradient-to-br from-[#BEE0C8] to-[#92C7A1] dark:from-[#7FB38C]/40 dark:to-[#7FB38C]/20 rounded-full flex items-center justify-center shadow-inner relative z-10 border-4 border-white/50 dark:border-slate-800/50">
                      <Smile className="w-12 h-12 lg:w-16 lg:h-16 text-[#2F643C] dark:text-[#7FB38C]" strokeWidth={2} />
                    </div>
                  </div>
                  
                  <div className="mt-8 lg:mt-12 pt-6 border-t-2 border-slate-200 dark:border-slate-700/50 relative z-10">
                    <p className="text-[10px] lg:text-xs font-black text-slate-500 dark:text-slate-400 leading-relaxed px-2 uppercase tracking-wider">
                      Estratégias Práticas e Suporte Emocional
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Quiz Section */}
      <motion.section 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="bg-white dark:bg-slate-800 py-24 px-6 relative z-10"
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900 dark:text-slate-100">Será que este guia é para você?</h2>
            <p className="text-slate-600 dark:text-slate-400 font-medium">Faça o teste rápido de 3 perguntas e descubra.</p>
          </div>
          <QuizSection />
        </div>
      </motion.section>


      {/* O Que Você Vai Aprender */}
      <motion.section 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="bg-[#FCF5E3] dark:bg-slate-900 py-24 px-6 text-center"
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-16 text-slate-900 dark:text-slate-100">O QUE VOCÊ VAI APRENDER</h2>
          
          <div className="grid md:grid-cols-3 gap-12">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex flex-col items-center transform hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="w-24 h-24 bg-[#E4F1F5] dark:bg-slate-800 rounded-full flex items-center justify-center mb-6 shadow-sm border border-slate-200 dark:border-slate-700">
                <Brain className="h-10 w-10 text-[#7955E6]" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-bold mb-4">1. Identificação de Tics</h3>
              <p className="text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                Identificação de tiques motores e vocais, compreendendo as diferenças e complexidades de cada um em diferentes fases.
              </p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col items-center transform hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="w-24 h-24 bg-[#E4F1F5] dark:bg-slate-800 rounded-full flex items-center justify-center mb-6 shadow-sm border border-slate-200 dark:border-slate-700">
                <Star className="h-10 w-10 text-[#7955E6]" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-bold mb-4">2. Estratégias de Coping</h3>
              <p className="text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                Estratégias práticas para lidar com o estresse, reduzir a frequência dos tiques e melhorar o conforto no dia a dia.
              </p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col items-center transform hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="w-24 h-24 bg-[#E4F1F5] dark:bg-slate-800 rounded-full flex items-center justify-center mb-6 shadow-sm border border-slate-200 dark:border-slate-700">
                <Heart className="h-10 w-10 text-[#7955E6]" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-bold mb-4">3. Apoio Familiar</h3>
              <p className="text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                O apoio familiar é fundamental. Aprenda como acolher, conversar e estruturar uma rede de apoio sólida e compreensiva.
              </p>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Depoimentos */}
      <motion.section 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="bg-[#E4F1F5] dark:bg-slate-900 py-24 px-6 text-center"
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-16 text-slate-900 dark:text-slate-100">TESTEMUNHOS DE QUEM JÁ LEU</h2>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {testimonialsData.map((testimonial, i) => (
              <div key={i} className="bg-[#CBE1EA] dark:bg-slate-800 p-8 rounded-xl flex flex-col items-center relative pt-12 shadow-sm transform hover:scale-[1.02] transition-all duration-300 hover:shadow-md cursor-pointer" onClick={() => setSelectedTestimonial(testimonial)}>
                <div className="absolute -top-10 w-20 h-20 rounded-full border-4 border-[#FCF5E3] dark:border-slate-900 overflow-hidden bg-white dark:bg-slate-800">
                  <img src={testimonial.img} alt={testimonial.name} className="w-full h-full object-cover" />
                </div>
                <Quote className="text-[#A9C8D6] dark:text-slate-700 h-8 w-8 mb-4 rotate-180" />
                <p className="text-slate-700 dark:text-slate-300 font-medium italic mb-6">"{testimonial.fullStory.substring(0, 100)}..."</p>
                <div className="mt-auto flex flex-col items-center w-full">
                  <h4 className="font-bold text-slate-900 dark:text-slate-100 text-lg">{testimonial.name}</h4>
                  <span className="text-sm font-bold text-[#307043] dark:text-[#7FB38C] mb-4">{testimonial.role}</span>
                  <button className="text-[#7955E6] dark:text-[#A084E8] hover:text-[#6A4CD1] font-bold text-sm w-full py-2 border border-[#7955E6]/30 rounded-full hover:bg-[#7955E6]/10 transform hover:scale-[1.03] transition-all duration-300">
                    Ler história completa
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="bg-[#BEE0C8] dark:bg-slate-900 py-20 px-6"
      >
        <div className="max-w-4xl mx-auto bg-white dark:bg-slate-800 rounded-3xl shadow-2xl overflow-hidden">
          <div className="p-10 md:p-14 flex flex-col md:flex-row items-center gap-12">
            <div className="relative min-w-[220px] w-[220px] h-[300px] bg-gradient-to-br from-[#E6F0F2] via-white to-[#CBE1EA] dark:from-slate-800 dark:via-slate-800 dark:to-slate-900 rounded-r-xl rounded-l-sm shadow-xl border-l-[10px] border-[#8CB9CA] dark:border-[#5C7F8C] flex flex-col p-5 text-center transform -rotate-2 hover:rotate-0 transition-transform duration-500 overflow-hidden before:absolute before:inset-0 before:bg-[linear-gradient(90deg,rgba(255,255,255,0.4)_0%,rgba(255,255,255,0)_10%,rgba(255,255,255,0)_90%,rgba(255,255,255,0.1)_100%)]">
              
              <div className="bg-[#7955E6] text-white text-[8px] font-black uppercase tracking-widest py-1 px-3 mb-3 rounded-full mx-auto shadow-sm">
                Edição Atualizada
              </div>

              <h3 className="text-xl font-black leading-tight text-slate-800 dark:text-white mb-1 tracking-tight">
                SÍNDROME DE<br/>TOURETTE
              </h3>
              <p className="text-[9px] font-bold text-[#7955E6] dark:text-[#A084E8] uppercase tracking-wider mb-4">
                O Guia Completo
              </p>
              
              <div className="flex-grow flex items-center justify-center">
                <div className="w-20 h-20 bg-gradient-to-br from-[#BEE0C8] to-[#92C7A1] dark:from-[#7FB38C]/40 dark:to-[#7FB38C]/20 rounded-full flex items-center justify-center shadow-inner">
                  <Smile size={40} className="text-[#2F643C] dark:text-[#7FB38C]" strokeWidth={1.5} />
                </div>
              </div>
              
              <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-700/50">
                <p className="text-[8px] font-medium text-slate-500 dark:text-slate-400 leading-snug px-1">
                  Entenda os desafios, apoie seus entes queridos e aprenda estratégias
                </p>
              </div>
            </div>

            <div className="text-center md:text-left flex flex-col items-center md:items-start w-full">
              <h3 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">Guia Completo: Sintomas da Síndrome de Tourette</h3>
              
              <CountdownTimer />

              <div className="text-4xl md:text-5xl font-black text-slate-900 dark:text-slate-100 mb-8 tracking-tighter">R$ 15,00</div>
              <a 
                href="https://pay.kiwify.com.br/IIJ0CSl" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-[#7955E6] hover:bg-[#6A4CD1] transform hover:scale-105 transition-all duration-300 text-white rounded-full py-4 px-8 font-bold text-lg shadow-lg mb-4 w-full md:w-auto text-center shimmer-btn inline-block"
              >
                BAIXAR AGORA - OFERTA EXCLUSIVA
              </a>
              <p className="text-sm font-bold text-slate-600 dark:text-slate-300 mt-2">Entenda os desafios hoje mesmo</p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Perguntas Frequentes */}
      <motion.section 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="bg-white dark:bg-slate-800 py-24 px-6"
      >
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-slate-900 dark:text-slate-100">PERGUNTAS FREQUENTES</h2>
          <div className="space-y-2">
            {faqData.map((faq, i) => (
              <FAQItem key={i} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </div>
      </motion.section>

      {/* Footer */}
      <motion.footer 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="bg-[#1A202C] text-slate-400 py-12 px-6"
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-12">
          <div className="col-span-1 md:col-span-2 text-center md:text-left">
            <h4 className="text-white font-bold text-xl mb-4">Sobre o Guia</h4>
            <p className="text-sm leading-relaxed mb-6 text-slate-400">
              Aviso Legal: Este e-book tem fins estritamente educacionais e informativos. Não substitui o aconselhamento, diagnóstico ou tratamento médico profissional. Sempre consulte um médico ou especialista qualificado para decisões relacionadas à saúde.
            </p>
            <div className="flex items-center justify-center md:justify-start gap-2 text-sm text-slate-300">
              <Mail className="h-4 w-4" />
              <span>suporte@oguia.com</span>
            </div>
          </div>
          
          <div className="text-center md:text-left">
            <h4 className="text-white font-bold text-lg mb-4">Links Úteis</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><button onClick={(e) => { e.preventDefault(); setActiveModal('termos'); }} className="hover:text-white transition-colors text-left">Termos de Uso</button></li>
              <li><button onClick={(e) => { e.preventDefault(); setActiveModal('privacidade'); }} className="hover:text-white transition-colors text-left">Política de Privacidade</button></li>
              <li><button onClick={(e) => { e.preventDefault(); setActiveModal('garantia'); }} className="hover:text-white transition-colors text-left">Garantia de Satisfação</button></li>
              <li><button onClick={(e) => { e.preventDefault(); setActiveModal('duvidas'); }} className="hover:text-white transition-colors text-left">Dúvidas Frequentes</button></li>
            </ul>
          </div>

          <div className="text-center md:text-left">
            <h4 className="text-white font-bold text-lg mb-4">Segurança</h4>
            <div className="flex items-center justify-center md:justify-start gap-2 text-sm text-slate-400 mb-2">
              <ShieldCheck className="h-5 w-5 text-[#25D366]" />
              <span>Compra 100% Segura</span>
            </div>
            <p className="text-xs text-slate-500 mb-6">
              Seus dados estão protegidos com criptografia de ponta a ponta.
            </p>
          </div>
        </div>

        <div className="max-w-6xl mx-auto border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} O Guia Completo. Todos os direitos reservados.</p>
          <p>Feito com carinho para apoiar famílias.</p>
        </div>
      </motion.footer>

      {/* Legal Modals */}
      <AnimatePresence>
        {activeModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-900/60 dark:bg-black/60 backdrop-blur-sm"
              onClick={() => setActiveModal(null)}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl relative w-full max-w-2xl overflow-hidden flex flex-col z-10 max-h-[85vh]"
            >
              <div className="flex justify-between items-center p-6 border-b border-slate-100 dark:border-slate-700">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  {activeModal === 'termos' && 'Termos de Uso'}
                  {activeModal === 'privacidade' && 'Política de Privacidade'}
                  {activeModal === 'garantia' && 'Garantia de Satisfação'}
                  {activeModal === 'duvidas' && 'Dúvidas Frequentes'}
                </h3>
                <button 
                  onClick={() => setActiveModal(null)}
                  className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 bg-slate-50 hover:bg-slate-100 dark:bg-slate-700 dark:hover:bg-slate-600 p-2 rounded-full transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="p-6 overflow-y-auto text-slate-600 dark:text-slate-300 space-y-4 text-sm leading-relaxed text-left">
                {activeModal === 'termos' && (
                  <>
                    <p><strong>1. Aceitação dos Termos:</strong> Ao acessar e utilizar este guia, você concorda em cumprir estes termos de uso.</p>
                    <p><strong>2. Uso do Material:</strong> Todo o conteúdo fornecido é apenas para fins informativos e educacionais, não substituindo aconselhamento médico profissional.</p>
                  </>
                )}
                {activeModal === 'privacidade' && (
                  <>
                    <p><strong>1. Coleta de Dados:</strong> Coletamos apenas as informações necessárias para processar sua compra e entregar o material.</p>
                    <p><strong>2. Segurança:</strong> Utilizamos protocolos de segurança padrão do mercado para proteger seus dados pessoais e informações de pagamento.</p>
                  </>
                )}
                {activeModal === 'garantia' && (
                  <>
                    <p><strong>Sua satisfação é nossa prioridade.</strong></p>
                    <p>Oferecemos uma garantia incondicional de 7 dias. Se por qualquer motivo você não ficar satisfeito com o material, basta enviar um e-mail para nossa equipe de suporte dentro desse prazo.</p>
                  </>
                )}
                {activeModal === 'duvidas' && (
                  <>
                    <p><strong>Como vou receber o guia?</strong><br/>Logo após a confirmação do pagamento, você receberá um e-mail com o link de acesso imediato ao material.</p>
                    <p><strong>O material é físico ou digital?</strong><br/>O guia é 100% digital (e-book em formato PDF).</p>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Exit Intent Modal */}
      <AnimatePresence>
        {showExitModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-900/60 dark:bg-black/60 backdrop-blur-sm"
              onClick={() => setShowExitModal(false)}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl relative w-full max-w-lg overflow-hidden flex flex-col z-10"
            >
              <button 
                onClick={() => setShowExitModal(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 dark:text-slate-300 transition-colors bg-white dark:bg-slate-800/50 hover:bg-white dark:bg-slate-800 p-2 rounded-full z-20"
                aria-label="Fechar"
              >
                <X className="h-5 w-5" />
              </button>
              
              <div className="bg-[#7955E6] p-8 text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.2)_0,transparent_100%)]"></div>
                <h3 className="text-2xl font-black text-white relative z-10 mb-2">ESPERE! NÃO VÁ AINDA...</h3>
                <p className="text-[#E4F1F5] font-medium text-sm relative z-10">Temos uma oferta especial antes de você sair.</p>
              </div>
              
              <div className="p-8 text-center flex flex-col items-center">
                <div className="mb-6 flex justify-center">
                  <div className="text-4xl font-black text-slate-900 dark:text-slate-100">R$ 15,00</div>
                </div>
                
                <a 
                  href="https://pay.kiwify.com.br/IIJ0CSl" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  onClick={() => setShowExitModal(false)} 
                  className="bg-[#7955E6] hover:bg-[#6A4CD1] transform hover:scale-105 transition-all duration-300 text-white rounded-full py-4 px-8 font-bold text-lg shadow-lg w-full mb-4 text-center shimmer-btn block"
                >
                  GARANTIR MEU ACESSO AGORA
                </a>
                
                <button 
                  onClick={() => setShowExitModal(false)}
                  className="text-sm font-bold text-slate-400 hover:text-slate-600 dark:text-slate-300 underline underline-offset-4 transition-colors"
                >
                  Não, obrigado. Prefiro perder o acesso.
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Testimonial Full Story Modal */}
      <AnimatePresence>
        {selectedTestimonial && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-900/60 dark:bg-black/60 backdrop-blur-sm"
              onClick={() => setSelectedTestimonial(null)}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl relative w-full max-w-2xl overflow-hidden flex flex-col z-10 max-h-[90vh]"
            >
              <button 
                onClick={() => setSelectedTestimonial(null)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 dark:text-slate-300 transition-colors bg-slate-100 dark:bg-slate-700/80 hover:bg-slate-200 dark:bg-slate-700 p-2 rounded-full z-20"
                aria-label="Fechar"
              >
                <X className="h-5 w-5" />
              </button>
              
              <div className="p-8 md:p-10 overflow-y-auto">
                <div className="flex items-center gap-6 mb-8 pb-8 border-b border-slate-100 dark:border-slate-700/50">
                  <img 
                    src={selectedTestimonial.img} 
                    alt={selectedTestimonial.name} 
                    className="w-20 h-20 rounded-full object-cover border-2 border-[#FCF5E3] dark:border-slate-900"
                  />
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100">{selectedTestimonial.name}</h3>
                    <p className="text-[#7FB38C] font-bold text-sm mt-1">{selectedTestimonial.role}</p>
                  </div>
                </div>
                
                <div className="relative">
                  <Quote className="text-[#E4F1F5] dark:text-slate-700/30 h-16 w-16 absolute -top-4 -left-4 -z-10 rotate-180" />
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed font-medium text-lg relative z-10">
                    "{selectedTestimonial.fullStory}"
                  </p>
                </div>
                <div className="mt-10 text-center">
                  <button 
                    onClick={() => setSelectedTestimonial(null)}
                    className="bg-slate-900 dark:bg-black hover:bg-slate-800 dark:bg-slate-950 transition-colors text-white rounded-full py-3 px-8 font-bold"
                  >
                    Fechar história
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      <RecentSalesToast />
      
      {/* Scroll to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-4 right-4 md:bottom-8 md:right-8 z-50 p-3 md:p-4 rounded-full bg-[#7955E6] hover:bg-[#6A4CD1] text-white shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group"
            aria-label="Voltar ao topo"
          >
            <ArrowUp className="w-6 h-6 group-hover:-translate-y-1 transition-transform" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
