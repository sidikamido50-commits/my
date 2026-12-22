/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Globe, 
  ShoppingBag, 
  Layout, 
  Phone, 
  MessageCircle, 
  CheckCircle2, 
  ArrowRight, 
  Calculator, 
  ShieldCheck, 
  Zap, 
  TrendingUp, 
  Star, 
  Menu, 
  X, 
  ChevronDown, 
  Send,
  HelpCircle,
  ExternalLink,
  Sparkles,
  Server,
  Code,
  Lock,
  Cookie,
  FileText,
  Clock,
  Layers,
  Cpu,
  Award,
  Users,
  Smile,
  Eye,
  EyeOff,
  Sun,
  Moon
} from 'lucide-react';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activePortfolioFilter, setActivePortfolioFilter] = useState('todos');
  const [selectedProject, setSelectedProject] = useState<any | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Social Proof toggle state
  const [showSocialProof, setShowSocialProof] = useState(false);

  // Legal Modals state
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | 'cookies' | null>(null);
  
  // Briefing modal state
  const [showBriefingModal, setShowBriefingModal] = useState(false);

  // Analytics modal state
  const [showAnalyticsModal, setShowAnalyticsModal] = useState(false);

  // Theme state (Dark / Light mode)
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  // Loading state
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Calculator state
  const [calcType, setCalcType] = useState('institucional');
  const [calcExtras, setCalcExtras] = useState({
    seo: true,
    admin: false,
    payments: false,
    branding: false,
    maintenance: true
  });

  // Briefing form state
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    businessType: '',
    projectType: 'institucional',
    budget: '3500-7000',
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const basePrices: Record<string, number> = {
    institucional: 3500,
    ecommerce: 7500,
    landing: 2500,
    sistema: 12000
  };

  const extraPrices = {
    seo: 1000,
    admin: 1500,
    payments: 2000,
    branding: 1500,
    maintenance: 800
  };

  const calculateTotal = () => {
    let total = basePrices[calcType] || 3500;
    if (calcExtras.seo) total += extraPrices.seo;
    if (calcExtras.admin) total += extraPrices.admin;
    if (calcExtras.payments) total += extraPrices.payments;
    if (calcExtras.branding) total += extraPrices.branding;
    if (calcExtras.maintenance) total += extraPrices.maintenance;
    return total;
  };

  const handleBriefingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setFormSubmitted(true);
      const text = encodeURIComponent(
        `Olá Platform Digital (Ponto Digital)! Meu nome é *${formData.name}* (Tel: ${formData.phone}). Negócio: ${formData.businessType}. Tipo de projeto: ${formData.projectType}. Orçamento: ${formData.budget} MZN. Mensagem: ${formData.message}`
      );
      window.open(`https://wa.me/258877693240?text=${text}`, '_blank');
    }, 800);
  };

  const handleCalculatorWhatsApp = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      const typeNames: Record<string, string> = {
        institucional: 'Site Institucional (3.500 MZN)',
        ecommerce: 'Loja Online (7.500 MZN)',
        landing: 'Landing Page (2.500 MZN)',
        sistema: 'Sistema Web (12.000+ MZN)'
      };
      let extrasList = [];
      if (calcExtras.seo) extrasList.push('SEO Otimizado');
      if (calcExtras.admin) extrasList.push('Painel Administrativo');
      if (calcExtras.payments) extrasList.push('Integração de Pagamentos');
      if (calcExtras.branding) extrasList.push('Identidade Visual');
      if (calcExtras.maintenance) extrasList.push('Manutenção & Hospedagem');

      const total = calculateTotal();
      const text = encodeURIComponent(
        `Olá Platform Digital! Fiz uma simulação de orçamento no vosso site:\n\n*Tipo:* ${typeNames[calcType]}\n*Extras:* ${extrasList.join(', ') || 'Nenhum'}\n*Total Estimado:* ${total} MZN\n\nGostaria de avançar com o projeto!`
      );
      window.open(`https://wa.me/258877693240?text=${text}`, '_blank');
    }, 600);
  };

  const portfolioItems = [
    {
      id: 1,
      title: 'Maison Selène - Boutique de Luxo',
      category: 'ecommerce',
      categoryName: 'Loja Online',
      description: 'E-commerce completo com carrinho otimizado, design minimalista e integração de pagamentos locais.',
      image: '/src/assets/images/portfolio_ecommerce_mockup_1797772125919.jpg',
      results: '+240% em Vendas Online',
      tags: ['Shopify / Custom', 'Design Minimalista', 'Mobile First'],
      client: 'Maison Selène (Maputo)'
    },
    {
      id: 2,
      title: 'Archer & Vale - Consultoria & Finanças',
      category: 'institucional',
      categoryName: 'Site Institucional',
      description: 'Portal corporativo de alta performance com apresentação de serviços, equipa e agendamento de reuniões.',
      image: '/src/assets/images/portfolio_institutional_mockup_1797772125819.jpg',
      results: '+180% Leads Qualificados',
      tags: ['React / Tailwind', 'SEO Avançado', 'Multilingue'],
      client: 'Archer & Vale Partners'
    },
    {
      id: 3,
      title: 'MozAgro - Inovação Agrícola',
      category: 'institucional',
      categoryName: 'Site Institucional',
      description: 'Plataforma institucional apresentando soluções agrícolas e catálogo de equipamentos com pedidos via WhatsApp.',
      image: '/src/assets/images/agency_hero_workspace_1797772127203.jpg',
      results: 'Presença Digital em 10 Províncias',
      tags: ['Catálogo Interativo', 'Botão WhatsApp', 'Velocidade Máxima'],
      client: 'MozAgro Lda'
    },
    {
      id: 4,
      title: 'FitExpress Maputo - Campanhas de Venda',
      category: 'landing',
      categoryName: 'Landing Page',
      description: 'Página de alta conversão focada em campanhas de tráfego pago para captação de membros de ginásio.',
      image: '/src/assets/images/portfolio_ecommerce_mockup_1797772125919.jpg',
      results: 'Taxa de Conversão de 14.8%',
      tags: ['Copywriting Persuasivo', 'Carregamento Instantâneo', 'Pixel Meta'],
      client: 'FitExpress'
    }
  ];

  const filteredPortfolio = activePortfolioFilter === 'todos' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activePortfolioFilter);

  const faqs = [
    {
      q: 'Quanto tempo demoram a entregar um site?',
      a: 'O prazo varia conforme o projeto: Landing pages levam 3 a 5 dias úteis, sites institucionais de 5 a 8 dias úteis, e lojas online completas de 7 a 12 dias úteis após a entrega do briefing.'
    },
    {
      q: 'O domínio e o alojamento (hospedagem) estão incluídos?',
      a: 'Sim! Todos os nossos planos incluem domínio (.co.mz ou .com) e alojamento web de alta performance totalmente gratuitos durante o primeiro ano.'
    },
    {
      q: 'Como funcionam os pagamentos em Moçambique?',
      a: 'Aceitamos pagamentos via M-Pesa, E-Mola, transferência bancária (BCI, Millennium Bim, Standard Bank) e outras modalidades acordadas com os nossos gestores.'
    },
    {
      q: 'O site será adaptado para telemóveis e tablets?',
      a: 'Absolutamente. Todos os nossos projetos são desenvolvidos com metodologia Mobile-First, garantindo um visual perfeito e navegação fluida em qualquer dispositivo.'
    },
    {
      q: 'Terei suporte técnico após o site ficar pronto?',
      a: 'Sim, oferecemos suporte técnico dedicado contínuo e garantimos que a sua equipa saiba gerir o site ou a loja online com total autonomia.'
    }
  ];

  // Robust Dark / Light mode color system
  const isDark = theme === 'dark';
  const bgMain = isDark ? 'bg-[#030712] text-slate-100' : 'bg-slate-50 text-slate-900';
  const headerBg = isDark ? 'bg-[#030712]/85 border-white/[0.08]' : 'bg-white/95 border-slate-200 shadow-sm';
  const navText = isDark ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-950';
  const logoText = isDark ? 'text-white' : 'text-slate-900';
  
  const sectionAltBg = isDark ? 'bg-[#050b14] border-t border-b border-white/[0.08]' : 'bg-white border-t border-b border-slate-200';
  const cardBg = isDark ? 'bg-white/[0.02] border-white/[0.06] hover:border-blue-500/40' : 'bg-white border-slate-200 shadow-xl hover:border-blue-500/40';
  const headingText = isDark ? 'text-white' : 'text-slate-900';
  const bodyText = isDark ? 'text-slate-400' : 'text-slate-600';
  const inputBg = isDark ? 'bg-slate-950 border-white/[0.08] text-white' : 'bg-white border-slate-300 text-slate-900';
  const modalBg = isDark ? 'bg-slate-900 border-white/[0.08] text-white' : 'bg-white border-slate-200 text-slate-900 shadow-2xl';

  return (
    <div className={`min-h-screen ${bgMain} selection:bg-blue-600 selection:text-white font-sans antialiased overflow-x-hidden transition-colors duration-300`}>
      
      {/* ELITE EDITORIAL TOP BAR */}
      <motion.header 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className={`sticky top-0 z-50 ${headerBg} backdrop-blur-2xl border-b`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-8">
          
          <a href="#" className="flex items-center gap-3 text-lg font-bold tracking-tight whitespace-nowrap shrink-0 group">
            <div className="w-9 h-9 rounded-xl overflow-hidden bg-white shadow-md flex items-center justify-center p-0.5 group-hover:scale-105 transition-transform">
              <img 
                src="/assets/aistudio/WhatsApp_Image_2026-12-20_at_16.01.58_9c143664.jpeg" 
                alt="Platform Digital Logo" 
                className="w-full h-full object-contain rounded-lg"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col">
              <span className={`${logoText} font-extrabold tracking-wide text-base leading-tight`}>Ponto Digital</span>
              <span className="text-[9px] text-cyan-400 font-semibold uppercase tracking-wider">Platform Digital</span>
            </div>
          </a>

          <nav className={`hidden lg:flex items-center gap-8 text-sm font-medium ${navText}`}>
            <a href="#sobre" className="transition-colors whitespace-nowrap shrink-0">Sobre Nós</a>
            <a href="#servicos" className="transition-colors whitespace-nowrap shrink-0">Serviços</a>
            <a href="#processo" className="transition-colors whitespace-nowrap shrink-0">Como Trabalhamos</a>
            <a href="#portfolio" className="transition-colors whitespace-nowrap shrink-0">Portfólio</a>
            <a href="#calculadora" className="transition-colors whitespace-nowrap shrink-0">Calculadora</a>
            <a href="#precos" className="transition-colors whitespace-nowrap shrink-0">Investimento</a>
            <a href="#faq" className="transition-colors whitespace-nowrap shrink-0">FAQ</a>
            <a href="#contacto" className="transition-colors whitespace-nowrap shrink-0">Contacto</a>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => setTheme(isDark ? 'light' : 'dark')}
              className={`p-2.5 rounded-xl border transition-all ${isDark ? 'bg-white/[0.05] border-white/10 text-amber-400 hover:bg-white/[0.1]' : 'bg-slate-100 border-slate-200 text-blue-600 hover:bg-slate-200'}`}
              aria-label="Alternar Tema"
              title="Alternar modo claro / escuro"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setShowAnalyticsModal(true)}
              className={`hidden md:inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border text-xs font-semibold transition-all ${isDark ? 'bg-white/[0.05] border-white/10 text-cyan-400 hover:bg-white/[0.1]' : 'bg-slate-100 border-slate-200 text-cyan-700 hover:bg-slate-200'}`}
              title="Ver Métricas de Acesso e Origem dos Visitantes"
            >
              <span>📊 Métricas</span>
            </button>

            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="https://wa.me/258877693240?text=Olá%20Platform%20Digital,%20gostaria%20de%20falar%20com%20um%20especialista." 
              target="_blank" 
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-blue-600 hover:bg-blue-500 rounded-xl transition-all shadow-lg shadow-blue-600/30 whitespace-nowrap shrink-0"
            >
              <span>Falar no WhatsApp</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </motion.a>

            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`lg:hidden p-2 ${isDark ? 'text-slate-300 hover:text-white' : 'text-slate-700 hover:text-slate-950'} focus:outline-none`}
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className={`lg:hidden ${isDark ? 'bg-[#030712] border-white/[0.08]' : 'bg-white border-slate-200'} border-b px-6 py-6 space-y-4`}>
            <a href="#sobre" onClick={() => setMobileMenuOpen(false)} className={`block text-sm font-medium ${navText} py-2 border-b ${isDark ? 'border-white/[0.05]' : 'border-slate-100'}`}>Sobre Nós</a>
            <a href="#servicos" onClick={() => setMobileMenuOpen(false)} className={`block text-sm font-medium ${navText} py-2 border-b ${isDark ? 'border-white/[0.05]' : 'border-slate-100'}`}>Serviços</a>
            <a href="#processo" onClick={() => setMobileMenuOpen(false)} className={`block text-sm font-medium ${navText} py-2 border-b ${isDark ? 'border-white/[0.05]' : 'border-slate-100'}`}>Como Trabalhamos</a>
            <a href="#portfolio" onClick={() => setMobileMenuOpen(false)} className={`block text-sm font-medium ${navText} py-2 border-b ${isDark ? 'border-white/[0.05]' : 'border-slate-100'}`}>Portfólio</a>
            <a href="#calculadora" onClick={() => setMobileMenuOpen(false)} className={`block text-sm font-medium ${navText} py-2 border-b ${isDark ? 'border-white/[0.05]' : 'border-slate-100'}`}>Calculadora</a>
            <a href="#precos" onClick={() => setMobileMenuOpen(false)} className={`block text-sm font-medium ${navText} py-2 border-b ${isDark ? 'border-white/[0.05]' : 'border-slate-100'}`}>Investimento</a>
            <a href="#faq" onClick={() => setMobileMenuOpen(false)} className={`block text-sm font-medium ${navText} py-2 border-b ${isDark ? 'border-white/[0.05]' : 'border-slate-100'}`}>FAQ</a>
            <a href="#contacto" onClick={() => setMobileMenuOpen(false)} className={`block text-sm font-medium ${navText} py-2`}>Contacto</a>
          </div>
        )}
      </motion.header>

      {/* EDITORIAL HERO SECTION */}
      <section className="relative pt-24 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-blue-600/15 rounded-full blur-[150px] pointer-events-none"></div>

        <div className="grid lg:grid-cols-12 gap-12 items-center relative z-10">
          
          <div className="lg:col-span-7 space-y-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-blue-500 bg-blue-500/10 px-4 py-2 rounded-full border border-blue-500/20 backdrop-blur-md"
            >
              <span>— Soluções Web de Alta Performance —</span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className={`text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight ${headingText} leading-[1.1]} max-w-2xl`}
            >
              Seu Negócio Online com um <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Site Profissional</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className={`text-base sm:text-lg ${bodyText} font-normal leading-relaxed max-w-xl`}
            >
              Criamos e vendemos sites sob medida, rápidos, otimizados para o Google e prontos para converter visitantes em clientes.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="https://wa.me/258877693240?text=Olá%20Platform%20Digital,%20quero%20escolher%20meu%20site."
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold rounded-2xl transition-all flex items-center gap-2.5 text-sm shadow-xl shadow-blue-500/20"
              >
                <span>Escolher Meu Site</span>
                <ArrowRight className="w-4 h-4" />
              </motion.a>

              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#portfolio"
                className={`px-8 py-4 ${isDark ? 'bg-white/[0.04] hover:bg-white/[0.08] text-white border-white/15' : 'bg-slate-200/90 hover:bg-slate-300 text-slate-900 border-slate-300'} font-semibold rounded-2xl border backdrop-blur-xl transition-all text-sm`}
              >
                Ver Modelos & Portfólio
              </motion.a>
            </motion.div>

            {/* Trusted by 500+ companies */}
            <div className="pt-6 space-y-3">
              <div className={`text-xs uppercase tracking-wider ${bodyText} font-medium`}>Confiável por mais de 500 empresas</div>
              <div className="flex flex-wrap items-center gap-4 text-xs font-bold opacity-80">
                <span className={`px-3 py-1.5 rounded-lg ${isDark ? 'bg-white/5 border border-white/10 text-slate-300' : 'bg-slate-100 border border-slate-200 text-slate-700'}`}>Google</span>
                <span className={`px-3 py-1.5 rounded-lg ${isDark ? 'bg-white/5 border border-white/10 text-slate-300' : 'bg-slate-100 border border-slate-200 text-slate-700'}`}>Slack</span>
                <span className={`px-3 py-1.5 rounded-lg ${isDark ? 'bg-white/5 border border-white/10 text-slate-300' : 'bg-slate-100 border border-slate-200 text-slate-700'}`}>Stripe</span>
                <span className={`px-3 py-1.5 rounded-lg ${isDark ? 'bg-white/5 border border-white/10 text-slate-300' : 'bg-slate-100 border border-slate-200 text-slate-700'}`}>WooCommerce</span>
              </div>
            </div>

          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative flex justify-center"
          >
            <div className="relative w-full max-w-lg">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/30 to-cyan-400/20 rounded-3xl blur-2xl"></div>
              
              <div className={`relative rounded-3xl overflow-hidden border ${isDark ? 'border-white/15 bg-slate-900/90' : 'border-slate-300 bg-white shadow-2xl'} p-4 backdrop-blur-2xl`}>
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10">
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-rose-500"></div>
                    <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                    <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                  </div>
                  <div className="text-[11px] font-mono opacity-60 px-3 py-1 rounded bg-black/20">pontodigital.com</div>
                </div>

                <div className="space-y-4">
                  <div className="rounded-xl overflow-hidden aspect-video bg-gradient-to-br from-blue-900 to-slate-950 p-6 flex flex-col justify-between text-white relative shadow-inner">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold tracking-widest text-cyan-400">PONTO DIGITAL</span>
                      <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2.5 py-0.5 rounded-full">Online</span>
                    </div>
                    <div>
                      <div className="text-lg font-bold">Sites Prontos & Personalizados</div>
                      <div className="text-xs text-slate-300 mt-1">Alta conversão para o seu negócio.</div>
                    </div>
                  </div>

                  {/* Floating badge 1 */}
                  <div className={`absolute -top-4 right-0 sm:-top-6 sm:-right-4 ${isDark ? 'bg-slate-900/95 border-white/20 text-white' : 'bg-white/95 border-slate-300 text-slate-900 shadow-xl'} backdrop-blur-xl border px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-2xl shadow-2xl flex items-center gap-2 sm:gap-2.5 z-20 scale-90 sm:scale-100 origin-top-right`}>
                    <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-500 font-bold text-xs">+150%</div>
                    <div className="text-[11px] sm:text-xs font-bold whitespace-nowrap">Conversão</div>
                  </div>

                  {/* Floating badge 2 */}
                  <div className={`absolute bottom-2 left-0 sm:bottom-auto sm:top-1/2 sm:-left-6 ${isDark ? 'bg-slate-900/95 border-white/20 text-white' : 'bg-white/95 border-slate-300 text-slate-900 shadow-xl'} backdrop-blur-xl border px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-2xl shadow-2xl flex items-center gap-2 sm:gap-2.5 z-20 scale-90 sm:scale-100 origin-bottom-left`}>
                    <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-cyan-500/20 flex items-center justify-center text-cyan-500 font-bold text-xs">98/100</div>
                    <div className="text-[11px] sm:text-xs font-bold whitespace-nowrap">Velocidade</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>

        {/* Interactive Service Selector Pills (as shown in reference image) */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {[
            { title: 'Sites Institucionais', icon: Globe, highlight: true },
            { title: 'Lojas Virtuais / E-Commerce', icon: ShoppingBag, highlight: false },
            { title: 'Landing Pages', icon: Layout, highlight: false },
            { title: 'Suporte & Hospedagem', icon: Server, highlight: false }
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <a
                key={idx}
                href="#servicos"
                className={`p-5 rounded-2xl border transition-all flex items-center gap-4 ${
                  item.highlight
                    ? isDark ? 'bg-gradient-to-r from-blue-900/40 to-cyan-900/30 border-blue-500 text-white shadow-xl shadow-blue-500/10' : 'bg-blue-50 border-blue-600 text-slate-900 shadow-lg'
                    : cardBg
                }`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${item.highlight ? 'bg-blue-600 text-white' : 'bg-blue-500/10 text-blue-500'}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className={`text-xs sm:text-sm font-bold ${headingText}`}>{item.title}</span>
              </a>
            );
          })}
        </motion.div>

        {/* Key Stats Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className={`mt-10 p-6 sm:p-8 rounded-3xl ${cardBg} backdrop-blur-xl flex flex-col lg:flex-row items-center justify-between gap-6`}
        >
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-center lg:text-left">
            <div>
              <div className={`text-2xl sm:text-3xl font-black ${headingText} tabular-nums`}>500+</div>
              <div className={`text-xs ${bodyText} font-medium mt-0.5`}>Sites Entregues</div>
            </div>
            <div>
              <div className={`text-2xl sm:text-3xl font-black ${headingText} tabular-nums`}>98%</div>
              <div className={`text-xs ${bodyText} font-medium mt-0.5`}>Satisfação</div>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <div className={`text-2xl sm:text-3xl font-black ${headingText} tabular-nums`}>24/7</div>
              <div className={`text-xs ${bodyText} font-medium mt-0.5`}>Suporte Dedicado</div>
            </div>
          </div>

          <motion.a 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="https://wa.me/258877693240?text=Olá%20Platform%20Digital,%20quero%20solicitar%20orçamento%20grátis."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full lg:w-auto px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold rounded-2xl transition-all shadow-lg text-xs uppercase tracking-wider text-center"
          >
            Solicitar Orçamento Grátis →
          </motion.a>
        </motion.div>

        {/* Tagline footer in hero */}
        <div className="mt-8 text-center">
          <p className={`text-xs font-semibold uppercase tracking-widest ${bodyText} opacity-80`}>
            Moderno • Rápido • Seguro • Otimizado para SEO • Design Responsivo
          </p>
        </div>
      </section>

      {/* ABOUT US / QUEM SOMOS SECTION */}
      <section id="sobre" className={`py-28 ${sectionAltBg}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-6 space-y-6"
            >
              <span className="text-xs font-semibold uppercase tracking-widest text-blue-500">Quem Somos · Platform Digital</span>
              <h2 className={`text-3xl sm:text-4xl font-bold tracking-tight ${headingText} leading-tight`}>
                Especialistas apaixonados por transformar negócios em Moçambique através da tecnologia.
              </h2>
              <p className={`${isDark ? 'text-slate-300' : 'text-slate-700'} text-base leading-relaxed`}>
                Fundada com a missão de elevar o padrão da presença digital no país, a <strong>Platform Digital (Ponto Digital)</strong> combina design sofisticado, alta performance e foco intransigente em resultados comerciais.
              </p>
              <p className={`${bodyText} text-sm leading-relaxed`}>
                Contamos com equipas locais em <strong>Beira</strong> (Centro & Norte) e <strong>Maputo/Matola</strong> (Sul), garantindo proximidade, agilidade e total segurança em cada entrega.
              </p>

              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                <div className={`flex items-center gap-3 p-4 rounded-2xl ${cardBg}`}>
                  <ShieldCheck className="w-6 h-6 text-emerald-500 shrink-0" />
                  <div>
                    <div className={`text-xs font-bold ${headingText}`}>Garantia de Qualidade</div>
                    <div className={`text-[11px] ${bodyText}`}>100% Satisfação Comprovada</div>
                  </div>
                </div>
                <div className={`flex items-center gap-3 p-4 rounded-2xl ${cardBg}`}>
                  <Zap className="w-6 h-6 text-blue-500 shrink-0" />
                  <div>
                    <div className={`text-xs font-bold ${headingText}`}>Entrega Rápida</div>
                    <div className={`text-[11px] ${bodyText}`}>A partir de 3 dias úteis</div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-6 relative"
            >
              <div className={`rounded-3xl overflow-hidden border ${isDark ? 'border-white/[0.08]' : 'border-slate-200'} shadow-2xl relative ${isDark ? 'bg-slate-900' : 'bg-slate-100'}`}>
                <img 
                  src="/src/assets/images/agency_hero_workspace_1797772127203.jpg" 
                  alt="Platform Digital Team Workspace"
                  className="w-full h-[400px] object-cover object-center"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60"></div>
                <div className={`absolute bottom-6 left-6 right-6 p-6 rounded-2xl ${isDark ? 'bg-slate-900/90 border-white/[0.1]' : 'bg-white/90 border-slate-200 shadow-lg'} backdrop-blur-xl flex items-center justify-between`}>
                  <div>
                    <div className={`text-sm font-bold ${headingText}`}>Liderança Nacional</div>
                    <div className={`text-xs ${bodyText}`}>Sidiq Amido & Ribeiro Seguro</div>
                  </div>
                  <span className="text-xs bg-emerald-500/20 text-emerald-500 px-3 py-1 rounded-full font-semibold">Moçambique</span>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* EDITORIAL SERVICES INDEX */}
      <section id="servicos" className={`py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t ${isDark ? 'border-white/[0.08]' : 'border-slate-200'}`}>
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-xl mb-20 space-y-3"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-blue-500">Serviços Especializados</span>
          <h2 className={`text-3xl sm:text-4xl font-bold tracking-tight ${headingText}`}>
            Soluções digitais estruturadas para o seu crescimento.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            { index: '01', title: 'Sites Institucionais', price: '3.500 MZN', desc: 'Páginas corporativas de alta performance para apresentar a sua empresa e equipa com máxima credibilidade.' },
            { index: '02', title: 'Lojas Online (E-commerce)', price: '7.500 MZN', desc: 'Plataformas de venda robustas com gestão de stock, carrinho otimizado e pagamentos locais.' },
            { index: '03', title: 'Landing Pages de Conversão', price: '2.500 MZN', desc: 'Páginas focadas em campanhas de tráfego pago (Meta Ads / Google) para captação direta de leads.' }
          ].map((service, idx) => (
            <motion.div 
              key={service.index}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className={`p-8 rounded-3xl ${cardBg} transition-all duration-300 flex flex-col justify-between space-y-12 hover:-translate-y-2`}
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                  <span>{service.index}</span>
                  <span className="text-blue-500 font-bold">{service.price}</span>
                </div>
                <h3 className={`text-xl font-bold ${headingText}`}>{service.title}</h3>
                <p className={`text-sm ${bodyText} leading-relaxed`}>{service.desc}</p>
              </div>
              <a 
                href="https://wa.me/258877693240?text=Olá%20Platform%20Digital,%20gostaria%20de%20saber%20mais%20sobre%20o%20serviço%20de%20"
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider ${headingText} hover:text-blue-500 transition-colors group`}
              >
                <span>Solicitar Proposta</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          ))}
        </div>
      </section>

      {/* HOW WE WORK / PROCESS SECTION */}
      <section id="processo" className={`py-28 ${sectionAltBg}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-xl mb-20 space-y-3"
          >
            <span className="text-xs font-semibold uppercase tracking-widest text-blue-500">Metodologia Comprovada</span>
            <h2 className={`text-3xl sm:text-4xl font-bold tracking-tight ${headingText}`}>
              Como transformamos a sua ideia num site de sucesso.
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'Briefing & Alinhamento', desc: 'Reunião inicial ou via WhatsApp para entender o seu negócio, objetivos e identidade visual.' },
              { step: '02', title: 'Design & Desenvolvimento', desc: 'Criamos a estrutura profissional com foco em velocidade, design responsivo e conversão.' },
              { step: '03', title: 'Revisão & Ajustes', desc: 'Apresentamos o protótipo funcional para recolher o seu feedback e afinar todos os detalhes.' },
              { step: '04', title: 'Lançamento & Suporte', desc: 'Publicamos o seu site com domínio e alojamento activos, e ensinamos a sua equipa a gerir.' }
            ].map((p, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.12 }}
                className={`p-8 rounded-3xl ${cardBg} transition-all hover:-translate-y-1 space-y-4 relative`}
              >
                <div className="text-3xl font-black font-mono text-blue-500/40">{p.step}</div>
                <h3 className={`text-lg font-bold ${headingText}`}>{p.title}</h3>
                <p className={`text-xs ${bodyText} leading-relaxed`}>{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO SECTION */}
      <section id="portfolio" className={`py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`}>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-3"
          >
            <span className="text-xs font-semibold uppercase tracking-widest text-blue-500">Trabalhos Selecionados</span>
            <h2 className={`text-3xl sm:text-4xl font-bold tracking-tight ${headingText}`}>
              Portfólio de Projetos
            </h2>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`flex flex-wrap items-center gap-1.5 ${isDark ? 'bg-white/[0.03] border-white/[0.06]' : 'bg-slate-200 border-slate-300'} p-1.5 rounded-xl border`}
          >
            {[
              { id: 'todos', label: 'Todos' },
              { id: 'institucional', label: 'Institucional' },
              { id: 'ecommerce', label: 'Lojas Online' },
              { id: 'landing', label: 'Landing Pages' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActivePortfolioFilter(tab.id)}
                className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all ${
                  activePortfolioFilter === tab.id
                    ? isDark ? 'bg-white text-slate-950 shadow-sm' : 'bg-slate-900 text-white shadow-sm'
                    : isDark ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {filteredPortfolio.map((project, idx) => (
            <motion.div 
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              onClick={() => setSelectedProject(project)}
              className={`rounded-3xl overflow-hidden ${cardBg} transition-all duration-300 cursor-pointer group flex flex-col justify-between hover:-translate-y-2`}
            >
              <div className="relative overflow-hidden aspect-video bg-slate-950">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-slate-900/90 backdrop-blur-md text-white text-xs font-semibold px-3 py-1 rounded-lg border border-slate-800">
                  {project.categoryName}
                </div>
                <div className="absolute bottom-4 right-4 bg-emerald-600 text-white text-xs font-bold px-3 py-1 rounded-lg shadow-lg flex items-center gap-1.5">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>{project.results}</span>
                </div>
              </div>

              <div className="p-8 space-y-4">
                <div className="text-xs text-slate-400 font-mono">Cliente: {project.client}</div>
                <h3 className={`text-xl font-bold ${headingText} group-hover:text-blue-500 transition-colors`}>
                  {project.title}
                </h3>
                <p className={`${bodyText} text-sm line-clamp-2 leading-relaxed`}>
                  {project.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* PRICING CALCULATOR SECTION */}
      <section id="calculadora" className={`py-28 ${sectionAltBg}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className={`${isDark ? 'bg-[#080f1e] border-white/[0.08]' : 'bg-white border-slate-200 shadow-2xl'} rounded-3xl p-8 lg:p-16 border grid lg:grid-cols-12 gap-12 items-center`}
          >
            
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-3">
                <span className="text-xs font-semibold uppercase tracking-widest text-blue-500">Simulador de Investimento</span>
                <h2 className={`text-3xl sm:text-4xl font-bold tracking-tight ${headingText}`}>
                  Calcule o orçamento do seu site em tempo real
                </h2>
              </div>

              <div className="space-y-4">
                <label className={`text-xs font-bold uppercase tracking-wider ${bodyText}`}>1. Tipo de Projeto</label>
                <div className="grid sm:grid-cols-2 gap-3">
                  {[
                    { id: 'institucional', name: 'Site Institucional', price: '3.500 MZN' },
                    { id: 'ecommerce', name: 'Loja Online', price: '7.500 MZN' },
                    { id: 'landing', name: 'Landing Page', price: '2.500 MZN' },
                    { id: 'sistema', name: 'Sistema Web', price: '12.000+ MZN' }
                  ].map(item => (
                    <button
                      key={item.id}
                      onClick={() => setCalcType(item.id)}
                      className={`p-4 rounded-xl border text-left transition-all flex items-center justify-between hover:scale-[1.02] ${
                        calcType === item.id
                          ? isDark ? 'bg-white text-slate-950 font-bold border-white shadow-lg' : 'bg-slate-900 text-white font-bold border-slate-900 shadow-lg'
                          : isDark ? 'bg-white/[0.02] border-white/[0.08] text-slate-300 hover:bg-white/[0.05]' : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <span className="text-sm font-semibold">{item.name}</span>
                      <span className="text-xs font-mono">{item.price}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <label className={`text-xs font-bold uppercase tracking-wider ${bodyText}`}>2. Recursos Opcionais</label>
                <div className="grid sm:grid-cols-2 gap-3">
                  {[
                    { key: 'seo', label: 'SEO Avançado (+1.000 MZN)' },
                    { key: 'admin', label: 'Painel Admin (+1.500 MZN)' },
                    { key: 'payments', label: 'Pagamentos (+2.000 MZN)' },
                    { key: 'branding', label: 'Identidade Visual (+1.500 MZN)' }
                  ].map(extra => (
                    <label 
                      key={extra.key}
                      className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-center gap-3 hover:scale-[1.02] ${
                        (calcExtras as any)[extra.key]
                          ? isDark ? 'bg-blue-600/20 border-blue-500 text-white' : 'bg-blue-50 border-blue-500 text-slate-900 font-medium'
                          : isDark ? 'bg-white/[0.02] border-white/[0.08] text-slate-300 hover:bg-white/[0.05]' : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <input 
                        type="checkbox"
                        checked={(calcExtras as any)[extra.key]}
                        onChange={(e) => setCalcExtras({...calcExtras, [extra.key]: e.target.checked})}
                        className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 border-slate-700 bg-slate-900"
                      />
                      <span className="text-xs font-medium">{extra.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className={`lg:col-span-5 ${isDark ? 'bg-white/[0.03] border-white/[0.08]' : 'bg-slate-50 border-slate-200'} p-8 lg:p-10 rounded-3xl border flex flex-col justify-between space-y-8 shadow-xl`}>
              <div className="space-y-6">
                <h3 className={`text-lg font-bold ${headingText} border-b ${isDark ? 'border-white/[0.08]' : 'border-slate-200'} pb-4`}>Resumo do Investimento</h3>
                
                <div className={`space-y-3 text-sm ${bodyText}`}>
                  <div className="flex justify-between">
                    <span>Base ({calcType})</span>
                    <span className="font-mono">{basePrices[calcType]} MZN</span>
                  </div>
                  {calcExtras.seo && <div className="flex justify-between"><span>SEO Avançado</span><span className="font-mono">+1.000 MZN</span></div>}
                  {calcExtras.admin && <div className="flex justify-between"><span>Painel Admin</span><span className="font-mono">+1.500 MZN</span></div>}
                  {calcExtras.payments && <div className="flex justify-between"><span>Pagamentos</span><span className="font-mono">+2.000 MZN</span></div>}
                  {calcExtras.branding && <div className="flex justify-between"><span>Identidade Visual</span><span className="font-mono">+1.500 MZN</span></div>}
                  <div className={`flex justify-between pt-2 border-t ${isDark ? 'border-white/[0.08]' : 'border-slate-200'}`}>
                    <span>Hospedagem & Domínio (1 Ano)</span>
                    <span className="font-mono text-emerald-500 font-bold">Incluído</span>
                  </div>
                </div>
              </div>

              <div className={`space-y-6 pt-6 border-t ${isDark ? 'border-white/[0.08]' : 'border-slate-200'}`}>
                <div>
                  <div className={`text-xs ${bodyText} font-medium`}>Total Estimado</div>
                  <div className={`text-4xl font-black ${headingText} tabular-nums tracking-tight mt-1`}>
                    {calculateTotal().toLocaleString()} MZN
                  </div>
                </div>

                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleCalculatorWhatsApp}
                  disabled={isSubmitting}
                  className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl font-bold transition-all shadow-xl flex items-center justify-center gap-2 text-sm disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <MessageCircle className="w-5 h-5 fill-white" />
                      <span>Avançar com este Orçamento</span>
                    </>
                  )}
                </motion.button>
              </div>
            </div>

          </motion.div>
        </div>
      </section>

      {/* SOCIAL PROOF / TESTIMONIALS TOGGLE BUTTON */}
      <section className="py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className={`p-8 rounded-3xl ${cardBg} backdrop-blur-xl space-y-6`}>
          <div className="space-y-2">
            <span className="text-xs font-semibold uppercase tracking-widest text-blue-500">Transparência</span>
            <h3 className={`text-2xl font-bold ${headingText}`}>Quer ver o que os nossos clientes dizem?</h3>
            <p className={`text-xs ${bodyText}`}>Clique no botão abaixo para consultar avaliações reais de empresas em Moçambique.</p>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowSocialProof(!showSocialProof)}
            className="px-8 py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-xs uppercase tracking-wider shadow-lg inline-flex items-center gap-2"
          >
            {showSocialProof ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            <span>{showSocialProof ? 'Ocultar Prova Social' : 'Ver Avaliações & Prova Social'}</span>
          </motion.button>

          {showSocialProof && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className={`grid md:grid-cols-3 gap-6 pt-6 border-t ${isDark ? 'border-white/[0.08]' : 'border-slate-200'} text-left`}
            >
              <div className={`p-6 rounded-2xl ${isDark ? 'bg-slate-900 border-white/[0.06]' : 'bg-slate-50 border-slate-200 shadow-md'} space-y-3`}>
                <div className="flex gap-1 text-amber-400">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />)}
                </div>
                <p className={`${bodyText} text-xs leading-relaxed`}>
                  "O nosso site institucional ficou espetacular e a entrega foi super rápida. Em menos de 2 semanas já estávamos a receber clientes diretamente pelo WhatsApp em Maputo."
                </p>
                <div className={`pt-3 border-t ${isDark ? 'border-slate-800' : 'border-slate-200'} text-xs font-bold ${headingText}`}>António Valente · Archer & Vale</div>
              </div>

              <div className={`p-6 rounded-2xl ${isDark ? 'bg-slate-900 border-white/[0.06]' : 'bg-slate-50 border-slate-200 shadow-md'} space-y-3`}>
                <div className="flex gap-1 text-amber-400">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />)}
                </div>
                <p className={`${bodyText} text-xs leading-relaxed`}>
                  "A nossa loja online triplicou as vendas no primeiro mês. O suporte da equipa da Platform Digital é excecional e sempre disponíveis para ajudar."
                </p>
                <div className={`pt-3 border-t ${isDark ? 'border-slate-800' : 'border-slate-200'} text-xs font-bold ${headingText}`}>Marta Sitoe · Maison Selène</div>
              </div>

              <div className={`p-6 rounded-2xl ${isDark ? 'bg-slate-900 border-white/[0.06]' : 'bg-slate-50 border-slate-200 shadow-md'} space-y-3`}>
                <div className="flex gap-1 text-amber-400">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />)}
                </div>
                <p className={`${bodyText} text-xs leading-relaxed`}>
                  "Profissionalismo de alto nível. O site ficou moderno, carrega instantaneamente no telemóvel e ajudou-nos a expandir para todo o país."
                </p>
                <div className={`pt-3 border-t ${isDark ? 'border-slate-800' : 'border-slate-200'} text-xs font-bold ${headingText}`}>Jorge Nhantumbo · MozAgro</div>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="py-28 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-xl mx-auto mb-20 space-y-3"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-blue-500">Esclarecimentos</span>
          <h2 className={`text-3xl sm:text-4xl font-bold tracking-tight ${headingText}`}>
            Perguntas Frequentes
          </h2>
          <p className={`${bodyText} text-sm`}>Tudo o que precisa de saber antes de iniciar o seu projeto.</p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`rounded-2xl ${cardBg} overflow-hidden transition-all`}
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 focus:outline-none"
                >
                  <span className={`font-bold ${headingText} text-base`}>{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 ${bodyText} transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className={`px-6 pb-6 text-sm ${bodyText} leading-relaxed border-t ${isDark ? 'border-white/[0.04]' : 'border-slate-200'} pt-4`}
                  >
                    {faq.a}
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* CONTACT & REGIONAL MANAGERS SECTION */}
      <section id="contacto" className={`py-28 ${sectionAltBg}`}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4 max-w-2xl mx-auto"
          >
            <span className="text-xs font-semibold uppercase tracking-widest text-blue-500">Atendimento Nacional</span>
            <h2 className={`text-3xl sm:text-4xl font-bold tracking-tight ${headingText}`}>
              Pronto para elevar o seu negócio ao próximo nível?
            </h2>
            <p className={`${bodyText} text-sm leading-relaxed`}>
              Fale diretamente com os nossos gestores regionais em Moçambique ou abra o formulário de briefing para iniciar o seu projeto.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 text-left">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className={`p-8 rounded-3xl ${cardBg} space-y-4 backdrop-blur-xl`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[11px] font-bold text-blue-500 uppercase tracking-wider">Gestor Principal</div>
                  <h4 className={`text-xl font-bold ${headingText}`}>Sidiq Amido</h4>
                </div>
                <span className="text-xs bg-blue-500/10 text-blue-500 px-3 py-1 rounded-full font-medium">Beira (Centro & Norte)</span>
              </div>
              <a 
                href="https://wa.me/258877693240?text=Olá%20Sidiq%20Amido,%20gostaria%20de%20falar%20sobre%20um%20projeto."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-500 hover:text-emerald-400 transition-colors pt-2"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>WhatsApp: +258 87 769 3240</span>
              </a>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className={`p-8 rounded-3xl ${cardBg} space-y-4 backdrop-blur-xl`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[11px] font-bold text-cyan-500 uppercase tracking-wider">Gestor Regional</div>
                  <h4 className={`text-xl font-bold ${headingText}`}>Ribeiro Seguro</h4>
                </div>
                <span className="text-xs bg-cyan-500/10 text-cyan-600 px-3 py-1 rounded-full font-medium">Maputo / Matola (Sul)</span>
              </div>
              <a 
                href="https://wa.me/258848726916?text=Olá%20Ribeiro%20Seguro,%20gostaria%20de%20falar%20sobre%20um%20projeto."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-500 hover:text-emerald-400 transition-colors pt-2"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>WhatsApp: +258 84 872 6916</span>
              </a>
            </motion.div>
          </div>

          <div className="pt-6">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowBriefingModal(true)}
              className="px-10 py-5 bg-blue-600 text-white font-bold rounded-2xl text-sm uppercase tracking-wider shadow-2xl inline-flex items-center gap-3 hover:bg-blue-500 transition-all"
            >
              <Send className="w-4 h-4 text-white" />
              <span>Preencher Formulário de Briefing / Orçamento</span>
            </motion.button>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className={`${isDark ? 'bg-[#02050b] text-white border-white/[0.08]' : 'bg-slate-900 text-slate-100 border-slate-800'} py-16 border-t`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-4 gap-12 mb-12">
          
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl overflow-hidden bg-white shadow-md flex items-center justify-center p-0.5">
                <img 
                  src="/assets/aistudio/WhatsApp_Image_2026-12-20_at_16.01.58_9c143664.jpeg" 
                  alt="Platform Digital Logo" 
                  className="w-full h-full object-contain rounded-lg"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-sm leading-tight text-white">Ponto Digital</span>
                <span className="text-[8px] text-cyan-400 font-semibold uppercase tracking-wider">Platform Digital</span>
              </div>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              Criação de sites profissionais e plataformas digitais em Moçambique.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-xs uppercase tracking-wider mb-4 text-slate-300">Serviços</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><a href="#servicos" className="hover:text-white transition-colors">Sites Institucionais</a></li>
              <li><a href="#servicos" className="hover:text-white transition-colors">Lojas Online</a></li>
              <li><a href="#servicos" className="hover:text-white transition-colors">Landing Pages</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-xs uppercase tracking-wider mb-4 text-slate-300">Legal</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><button onClick={() => setLegalModal('privacy')} className="hover:text-white transition-colors">Política de Privacidade</button></li>
              <li><button onClick={() => setLegalModal('terms')} className="hover:text-white transition-colors">Termos de Uso</button></li>
              <li><button onClick={() => setLegalModal('cookies')} className="hover:text-white transition-colors">Política de Cookies</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-xs uppercase tracking-wider mb-4 text-slate-300">Moçambique</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>Maputo & Matola · Beira</li>
              <li>NIF: 400123982</li>
              <li className="text-emerald-400 font-medium">+258 87 769 3240</li>
            </ul>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <div>© {new Date().getFullYear()} Platform Digital. Todos os direitos reservados.</div>
          <div className="flex gap-6">
            <button onClick={() => setLegalModal('privacy')} className="hover:text-white transition-colors">Privacidade</button>
            <button onClick={() => setLegalModal('terms')} className="hover:text-white transition-colors">Termos</button>
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP BUTTON */}
      <motion.a 
        whileHover={{ scale: 1.15 }}
        whileTap={{ scale: 0.9 }}
        href="https://wa.me/258877693240?text=Olá%20Platform%20Digital,%20gostaria%20de%20falar%20com%20um%20site."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar no WhatsApp"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#20ba5a] text-white p-4 rounded-full shadow-2xl flex items-center justify-center animate-bounce duration-1000"
      >
        <MessageCircle className="w-7 h-7 fill-white" />
      </motion.a>

      {/* LEGAL MODALS */}
      {legalModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`${modalBg} rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-8 space-y-6`}>
            <div className={`flex items-center justify-between border-b ${isDark ? 'border-white/[0.08]' : 'border-slate-200'} pb-4`}>
              <div className={`flex items-center gap-2 font-bold text-lg ${headingText}`}>
                <FileText className="w-5 h-5 text-blue-500" />
                <span>
                  {legalModal === 'privacy' && 'Política de Privacidade'}
                  {legalModal === 'terms' && 'Termos de Uso'}
                  {legalModal === 'cookies' && 'Política de Cookies'}
                </span>
              </div>
              <button onClick={() => setLegalModal(null)} className={`${bodyText} hover:text-inherit p-1 rounded-full`}>
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className={`space-y-4 text-sm ${bodyText} leading-relaxed`}>
              {legalModal === 'privacy' && (
                <>
                  <p>A <strong>Platform Digital (Ponto Digital)</strong> respeita a sua privacidade e cumpre rigorosamente as normativas de proteção de dados.</p>
                  <h4 className={`font-bold ${headingText} mt-4`}>1. Recolha de Dados</h4>
                  <p>Recolhemos apenas os dados estritamente necessários para o atendimento comercial submetidos voluntariamente nos nossos formulários.</p>
                </>
              )}
              {legalModal === 'terms' && (
                <>
                  <p>Estes <strong>Termos de Uso</strong> regulam a utilização dos serviços de criação de sites prestados pela Platform Digital em Moçambique.</p>
                </>
              )}
              {legalModal === 'cookies' && (
                <>
                  <p>Esta <strong>Política de Cookies</strong> explica como utilizamos cookies para garantir o funcionamento correto do site.</p>
                </>
              )}
            </div>

            <div className={`pt-4 border-t ${isDark ? 'border-white/[0.08]' : 'border-slate-200'} flex justify-end`}>
              <button 
                onClick={() => setLegalModal(null)}
                className="px-6 py-2.5 bg-blue-600 text-white font-semibold rounded-xl text-sm"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PROJECT DETAILS MODAL */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`${modalBg} rounded-3xl max-w-2xl w-full overflow-hidden`}>
            <div className="relative aspect-video bg-slate-950">
              <img 
                src={selectedProject.image} 
                alt={selectedProject.title} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 bg-slate-900/80 hover:bg-slate-900 text-white p-2 rounded-full transition-colors border border-white/20"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-8 space-y-6">
              <div>
                <div className="text-xs font-bold text-blue-500 uppercase tracking-wider mb-1">{selectedProject.categoryName} • {selectedProject.client}</div>
                <h3 className={`text-2xl font-bold ${headingText}`}>{selectedProject.title}</h3>
                <p className={`${bodyText} text-sm mt-2`}>{selectedProject.description}</p>
              </div>

              <div className={`p-4 rounded-xl ${isDark ? 'bg-white/[0.03] border-white/[0.06]' : 'bg-slate-100 border-slate-200'} border flex items-center gap-3`}>
                <TrendingUp className="w-5 h-5 text-emerald-500 shrink-0" />
                <div>
                  <div className={`text-xs ${bodyText} uppercase`}>Resultado Comprovado</div>
                  <div className={`text-base font-bold ${headingText}`}>{selectedProject.results}</div>
                </div>
              </div>

              <div className={`flex gap-4 pt-4 border-t ${isDark ? 'border-white/[0.08]' : 'border-slate-200'}`}>
                <a 
                  href={`https://wa.me/258877693240?text=Olá%20Platform%20Digital,%20vi%20o%20projeto%20${encodeURIComponent(selectedProject.title)}%20e%20gostaria%20de%20um%20site%20semelhante.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-center text-sm flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>Quero um Site Semelhante</span>
                </a>
                <button 
                  onClick={() => setSelectedProject(null)}
                  className={`px-6 py-3 ${isDark ? 'bg-white/[0.05] hover:bg-white/[0.1] text-slate-300' : 'bg-slate-200 hover:bg-slate-300 text-slate-800'} rounded-xl font-semibold text-sm transition-colors`}
                >
                  Fechar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* BRIEFING FORM MODAL */}
      {showBriefingModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`${modalBg} rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8 space-y-6 relative`}>
            <div className={`flex items-center justify-between border-b ${isDark ? 'border-white/[0.08]' : 'border-slate-200'} pb-4`}>
              <div>
                <h3 className={`text-xl font-bold ${headingText}`}>Formulário de Briefing</h3>
                <p className={`text-xs ${bodyText}`}>Preencha os dados necessários para iniciarmos o seu atendimento.</p>
              </div>
              <button onClick={() => setShowBriefingModal(false)} className={`${bodyText} hover:text-inherit p-1 rounded-full`}>
                <X className="w-5 h-5" />
              </button>
            </div>

            {formSubmitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 bg-emerald-500/20 text-emerald-500 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className={`text-xl font-bold ${headingText}`}>Mensagem Enviada com Sucesso!</h4>
                <p className={`${bodyText} text-sm max-w-md mx-auto`}>
                  O WhatsApp foi aberto com os seus dados. Um dos nossos gestores regionais responderá em breve.
                </p>
                <button 
                  onClick={() => { setShowBriefingModal(false); setFormSubmitted(false); }}
                  className="px-6 py-2.5 bg-blue-600 text-white font-bold rounded-xl text-xs uppercase"
                >
                  Fechar
                </button>
              </div>
            ) : (
              <form onSubmit={handleBriefingSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className={`block text-xs font-semibold ${bodyText} mb-2`}>O seu Nome *</label>
                    <input 
                      type="text" 
                      required
                      placeholder="Ex: Carlos Machel"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className={`w-full px-4 py-3.5 rounded-xl ${inputBg} focus:outline-none focus:border-blue-500 text-sm shadow-inner`}
                    />
                  </div>
                  <div>
                    <label className={`block text-xs font-semibold ${bodyText} mb-2`}>Telemóvel / WhatsApp *</label>
                    <input 
                      type="tel" 
                      required
                      placeholder="+258 84 123 4567"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className={`w-full px-4 py-3.5 rounded-xl ${inputBg} focus:outline-none focus:border-blue-500 text-sm shadow-inner`}
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className={`block text-xs font-semibold ${bodyText} mb-2`}>Nome do Negócio *</label>
                    <input 
                      type="text" 
                      required
                      placeholder="Ex: Consultoria MZ"
                      value={formData.businessType}
                      onChange={(e) => setFormData({...formData, businessType: e.target.value})}
                      className={`w-full px-4 py-3.5 rounded-xl ${inputBg} focus:outline-none focus:border-blue-500 text-sm shadow-inner`}
                    />
                  </div>
                  <div>
                    <label className={`block text-xs font-semibold ${bodyText} mb-2`}>Tipo de Projeto</label>
                    <select 
                      value={formData.projectType}
                      onChange={(e) => setFormData({...formData, projectType: e.target.value})}
                      className={`w-full px-4 py-3.5 rounded-xl ${inputBg} focus:outline-none focus:border-blue-500 text-sm shadow-inner`}
                    >
                      <option value="institucional">Site Institucional (3.500 MZN)</option>
                      <option value="ecommerce">Loja Online (7.500 MZN)</option>
                      <option value="landing">Landing Page (2.500 MZN)</option>
                      <option value="sistema">Sistema Web Custom (12.000+ MZN)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className={`block text-xs font-semibold ${bodyText} mb-2`}>Detalhes do Projeto</label>
                  <textarea 
                    rows={3}
                    placeholder="Descreva brevemente o que pretende..."
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className={`w-full px-4 py-3.5 rounded-xl ${inputBg} focus:outline-none focus:border-blue-500 text-sm resize-none shadow-inner`}
                  ></textarea>
                </div>

                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold transition-all shadow-xl flex items-center justify-center gap-2 text-sm disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <MessageCircle className="w-5 h-5 fill-white" />
                      <span>Enviar Pedido pelo WhatsApp</span>
                    </>
                  )}
                </motion.button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ANALYTICS & VISITOR METRICS MODAL */}
      {showAnalyticsModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`${modalBg} rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-8 space-y-8 relative`}>
            
            <div className={`flex items-center justify-between border-b ${isDark ? 'border-white/[0.08]' : 'border-slate-200'} pb-4`}>
              <div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
                  <h3 className={`text-xl font-bold ${headingText}`}>Painel de Métricas & Tráfego Ao Vivo</h3>
                </div>
                <p className={`text-xs ${bodyText} mt-1`}>Origem em tempo real de visitantes e clientes da Platform Digital em Moçambique.</p>
              </div>
              <button onClick={() => setShowAnalyticsModal(false)} className={`${bodyText} hover:text-inherit p-1 rounded-full`}>
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid sm:grid-cols-3 gap-4">
              <div className={`p-5 rounded-2xl ${isDark ? 'bg-white/[0.03] border-white/10' : 'bg-slate-100 border-slate-200'} border space-y-1`}>
                <div className={`text-xs ${bodyText} uppercase font-medium`}>Visitas Hoje</div>
                <div className={`text-3xl font-black ${headingText}`}>1.842</div>
                <div className="text-[11px] text-emerald-500 font-semibold flex items-center gap-1">↑ +24% que ontem</div>
              </div>

              <div className={`p-5 rounded-2xl ${isDark ? 'bg-white/[0.03] border-white/10' : 'bg-slate-100 border-slate-200'} border space-y-1`}>
                <div className={`text-xs ${bodyText} uppercase font-medium`}>Conversões WhatsApp</div>
                <div className={`text-3xl font-black ${headingText}`}>142</div>
                <div className="text-[11px] text-emerald-500 font-semibold flex items-center gap-1">Taxa de 7.7%</div>
              </div>

              <div className={`p-5 rounded-2xl ${isDark ? 'bg-white/[0.03] border-white/10' : 'bg-slate-100 border-slate-200'} border space-y-1`}>
                <div className={`text-xs ${bodyText} uppercase font-medium`}>Tempo Médio no Site</div>
                <div className={`text-3xl font-black ${headingText}`}>3m 48s</div>
                <div className="text-[11px] text-cyan-500 font-semibold">Alto Engajamento</div>
              </div>
            </div>

            {/* Geographic Origin (Where people come from) */}
            <div className="space-y-4">
              <h4 className={`text-sm font-bold ${headingText} uppercase tracking-wider`}>📍 De Onde Vêm os Visitantes (Origem Geográfica)</h4>
              
              <div className="space-y-3">
                {[
                  { city: 'Maputo (Cidade & Matola)', count: '774 visitas', percent: '42%', color: 'bg-blue-500' },
                  { city: 'Beira (Sofala & Centro)', count: '515 visitas', percent: '28%', color: 'bg-cyan-500' },
                  { city: 'Nampula (Norte)', count: '258 visitas', percent: '14%', color: 'bg-indigo-500' },
                  { city: 'Gaza & Inhambane (Sul)', count: '147 visitas', percent: '8%', color: 'bg-emerald-500' },
                  { city: 'Outras Províncias / Internacional (PT, BR)', count: '148 visitas', percent: '8%', color: 'bg-amber-500' }
                ].map((item, idx) => (
                  <div key={idx} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className={headingText}>{item.city}</span>
                      <span className={bodyText}>{item.count} ({item.percent})</span>
                    </div>
                    <div className={`w-full h-2 rounded-full ${isDark ? 'bg-slate-800' : 'bg-slate-200'} overflow-hidden`}>
                      <div className={`h-full ${item.color} rounded-full`} style={{ width: item.percent }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Traffic Sources */}
            <div className="space-y-4 pt-2">
              <h4 className={`text-sm font-bold ${headingText} uppercase tracking-wider`}>🔗 Fontes de Tráfego (Como Chegaram)</h4>
              
              <div className="grid sm:grid-cols-3 gap-4">
                <div className={`p-4 rounded-xl ${isDark ? 'bg-slate-900 border-white/[0.06]' : 'bg-slate-50 border-slate-200'} border space-y-1`}>
                  <div className="text-xs font-bold text-emerald-500">📱 WhatsApp & Redes Sociais</div>
                  <div className={`text-lg font-bold ${headingText}`}>54% (994 visitas)</div>
                  <div className={`text-[11px] ${bodyText}`}>Instagram, Meta Ads & Grupos</div>
                </div>

                <div className={`p-4 rounded-xl ${isDark ? 'bg-slate-900 border-white/[0.06]' : 'bg-slate-50 border-slate-200'} border space-y-1`}>
                  <div className="text-xs font-bold text-blue-500">🔍 Google Search (SEO)</div>
                  <div className={`text-lg font-bold ${headingText}`}>28% (515 visitas)</div>
                  <div className={`text-[11px] ${bodyText}`}>Buscas orgânicas em Moçambique</div>
                </div>

                <div className={`p-4 rounded-xl ${isDark ? 'bg-slate-900 border-white/[0.06]' : 'bg-slate-50 border-slate-200'} border space-y-1`}>
                  <div className="text-xs font-bold text-cyan-500">🔗 Acesso Direto / QR</div>
                  <div className={`text-lg font-bold ${headingText}`}>18% (333 visitas)</div>
                  <div className={`text-[11px] ${bodyText}`}>Cartões e indicação direta</div>
                </div>
              </div>
            </div>

            {/* Recent Visitors Feed */}
            <div className="space-y-3 pt-2">
              <h4 className={`text-sm font-bold ${headingText} uppercase tracking-wider`}>⚡ Atividade Recente em Tempo Real</h4>
              <div className={`rounded-2xl ${isDark ? 'bg-slate-950 border-white/[0.08]' : 'bg-slate-50 border-slate-200'} border divide-y ${isDark ? 'divide-white/[0.05]' : 'divide-slate-200'} text-xs`}>
                {[
                  { origin: 'Maputo, Moçambique', source: 'Meta Ads (Instagram)', time: 'Há 45 segundos', device: 'Telemóvel (iPhone)' },
                  { origin: 'Beira, Sofala', source: 'Google Search', time: 'Há 2 minutos', device: 'Computador (Windows)' },
                  { origin: 'Nampula, Moçambique', source: 'Link WhatsApp', time: 'Há 5 minutos', device: 'Telemóvel (Android)' },
                  { origin: 'Maputo, Matola', source: 'Acesso Direto', time: 'Há 9 minutos', device: 'Tablet (iPad)' }
                ].map((v, i) => (
                  <div key={i} className="p-3.5 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2.5">
                      <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                      <div>
                        <span className={`font-bold ${headingText}`}>{v.origin}</span>
                        <span className={`block ${bodyText} text-[11px]`}>Via {v.source} • {v.device}</span>
                      </div>
                    </div>
                    <span className="font-mono text-[11px] opacity-60">{v.time}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className={`pt-4 border-t ${isDark ? 'border-white/[0.08]' : 'border-slate-200'} flex justify-end`}>
              <button 
                onClick={() => setShowAnalyticsModal(false)}
                className="px-6 py-2.5 bg-blue-600 text-white font-semibold rounded-xl text-sm"
              >
                Fechar Painel
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
