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
  AlertCircle
} from 'lucide-react';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeHeroTab, setActiveHeroTab] = useState('institucionais');
  const [activePortfolioFilter, setActivePortfolioFilter] = useState('todos');
  const [selectedProject, setSelectedProject] = useState<any | null>(null);

  // Cookie Consent Banner state
  const [cookieConsent, setCookieConsent] = useState<'pending' | 'accepted' | 'declined'>('pending');

  // Legal Modals state
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | 'cookies' | null>(null);

  // Loading animation state for form/calc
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

  // Pricing calculation logic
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

  return (
    <div className="min-h-screen bg-[#070e1b] text-slate-100 selection:bg-blue-600 selection:text-white font-sans antialiased overflow-x-hidden">
      
      {/* HEADER / TOP BAR */}
      <motion.header 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="sticky top-0 z-50 bg-[#070e1b]/80 backdrop-blur-2xl border-b border-slate-800/80"
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-8">
          
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-3 text-lg font-bold tracking-tight whitespace-nowrap shrink-0 group">
            <div className="w-10 h-10 rounded-xl overflow-hidden bg-white shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform flex items-center justify-center p-0.5">
              <img 
                src="/assets/aistudio/WhatsApp_Image_2026-12-20_at_16.01.58_9c143664.jpeg" 
                alt="Platform Digital Logo" 
                className="w-full h-full object-contain rounded-lg"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-white font-extrabold tracking-wide text-base leading-tight">Ponto Digital</span>
              <span className="text-[9px] text-cyan-400 font-semibold uppercase tracking-wider">Platform Digital</span>
            </div>
          </a>

          {/* Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#inicio" className="hover:text-blue-400 transition-colors whitespace-nowrap shrink-0">Início</a>
            <a href="#servicos" className="hover:text-blue-400 transition-colors whitespace-nowrap shrink-0">Nossos Sites</a>
            <a href="#como-funciona" className="hover:text-blue-400 transition-colors whitespace-nowrap shrink-0">Como Funciona</a>
            <a href="#servicos" className="hover:text-blue-400 transition-colors whitespace-nowrap shrink-0">Serviços</a>
            <a href="#portfolio" className="hover:text-blue-400 transition-colors whitespace-nowrap shrink-0">Portfólio</a>
            <a href="#precos" className="hover:text-blue-400 transition-colors whitespace-nowrap shrink-0">Preços</a>
            <a href="#contacto" className="hover:text-blue-400 transition-colors whitespace-nowrap shrink-0">Contato</a>
          </nav>

          {/* Primary CTA */}
          <div className="flex items-center gap-4 shrink-0">
            <a 
              href="https://wa.me/258877693240?text=Olá%20Platform%20Digital,%20gostaria%20de%20falar%20com%20um%20especialista." 
              target="_blank" 
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-[#0070F3] hover:bg-blue-600 rounded-xl transition-all shadow-lg shadow-blue-600/30 hover:scale-105 whitespace-nowrap shrink-0"
            >
              <span>Falar com Especialista</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-slate-300 hover:text-white focus:outline-none"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#0a1428]/95 backdrop-blur-2xl border-b border-slate-800 px-6 py-6 space-y-4 shadow-2xl">
            <a href="#inicio" onClick={() => setMobileMenuOpen(false)} className="block text-base font-medium text-slate-200 hover:text-blue-400 py-2 border-b border-slate-800">Início</a>
            <a href="#servicos" onClick={() => setMobileMenuOpen(false)} className="block text-base font-medium text-slate-200 hover:text-blue-400 py-2 border-b border-slate-800">Nossos Sites</a>
            <a href="#como-funciona" onClick={() => setMobileMenuOpen(false)} className="block text-base font-medium text-slate-200 hover:text-blue-400 py-2 border-b border-slate-800">Como Funciona</a>
            <a href="#servicos" onClick={() => setMobileMenuOpen(false)} className="block text-base font-medium text-slate-200 hover:text-blue-400 py-2 border-b border-slate-800">Serviços</a>
            <a href="#portfolio" onClick={() => setMobileMenuOpen(false)} className="block text-base font-medium text-slate-200 hover:text-blue-400 py-2 border-b border-slate-800">Portfólio</a>
            <a href="#precos" onClick={() => setMobileMenuOpen(false)} className="block text-base font-medium text-slate-200 hover:text-blue-400 py-2 border-b border-slate-800">Preços</a>
            <a href="#contacto" onClick={() => setMobileMenuOpen(false)} className="block text-base font-medium text-slate-200 hover:text-blue-400 py-2">Contato</a>
          </div>
        )}
      </motion.header>

      {/* HERO SECTION WITH GLASSMORPHISM & FRAMER MOTION */}
      <section id="inicio" className="relative pt-20 pb-32 overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#0f2042] via-[#070e1b] to-[#070e1b]">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Column */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-6 space-y-8"
            >
              
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs font-semibold tracking-wide backdrop-blur-xl">
                <span className="text-blue-400 font-mono">—</span>
                <span>Soluções Web de Alta Performance</span>
                <span className="text-blue-400 font-mono">—</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]" style={{ textWrap: 'balance' }}>
                Seu Negócio Online com um <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500">Site Profissional</span>
              </h1>

              <p className="text-slate-300 text-base sm:text-lg max-w-xl leading-relaxed">
                Criamos e vendemos sites sob medida, rápidos, otimizados para o Google e prontos para converter visitantes em clientes.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a 
                  href="https://wa.me/258877693240?text=Olá%20Platform%20Digital,%20quero%20escolher%20meu%20site!"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 bg-[#0070F3] hover:bg-blue-600 text-white rounded-2xl font-bold shadow-2xl shadow-blue-600/40 hover:scale-105 transition-all flex items-center gap-2 text-base"
                >
                  <span>Escolher Meu Site</span>
                  <ArrowRight className="w-5 h-5" />
                </a>

                <a 
                  href="#portfolio"
                  className="px-8 py-4 bg-slate-900/80 hover:bg-slate-800 text-slate-200 border border-slate-700/80 rounded-2xl font-semibold backdrop-blur-2xl transition-all hover:scale-105 text-base shadow-xl"
                >
                  Ver Modelos & Portfólio
                </a>
              </div>

            </motion.div>

            {/* Right Column: 3D Mockup with Glassmorphism & Hover States */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-6 relative"
            >
              <div className="relative mx-auto max-w-xl lg:max-w-none">
                
                {/* Floating Metric Card 1 */}
                <motion.div 
                  animate={{ y: [0, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                  className="absolute -top-6 -left-4 sm:left-4 z-20 bg-slate-900/80 backdrop-blur-2xl border border-slate-700/80 px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3.5"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center font-bold text-sm shadow-inner">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 font-medium">Taxa de Conversão</div>
                    <div className="text-sm font-extrabold text-white">+150% Conversão</div>
                  </div>
                </motion.div>

                {/* Floating Metric Card 2 */}
                <motion.div 
                  animate={{ y: [0, 10, 0] }}
                  transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                  className="absolute top-1/3 -right-4 sm:-right-8 z-20 bg-slate-900/80 backdrop-blur-2xl border border-slate-700/80 px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3.5"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-sm shadow-inner">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 font-medium">Google Lighthouse</div>
                    <div className="text-sm font-extrabold text-emerald-400">Velocidade 98/100</div>
                  </div>
                </motion.div>

                {/* Laptop Mockup Image with Glass Wrapper */}
                <div className="rounded-3xl overflow-hidden border border-slate-700/80 bg-slate-900/80 backdrop-blur-2xl shadow-2xl relative group hover:border-blue-500/50 transition-all duration-500">
                  <img 
                    src="/src/assets/images/portfolio_institutional_mockup_1797772125819.jpg" 
                    alt="Platform Digital Preview"
                    className="w-full h-[380px] sm:h-[440px] object-cover transform group-hover:scale-105 transition duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070e1b] via-transparent to-transparent opacity-80"></div>
                </div>

                {/* Trusted Companies Sub-banner with Glassmorphism */}
                <div className="mt-6 bg-slate-900/70 backdrop-blur-2xl border border-slate-800/80 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
                  <span className="text-xs font-semibold text-slate-400 whitespace-nowrap">Confiável por mais de 500 empresas</span>
                  <div className="flex items-center gap-6 opacity-75 text-xs font-bold tracking-wider text-slate-300">
                    <span>Google</span>
                    <span>Slack</span>
                    <span>stripe</span>
                    <span>WOOCOMMERCE</span>
                  </div>
                </div>

              </div>
            </motion.div>

          </div>

          {/* Interactive Feature Selector Cards Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-20">
            {[
              { id: 'institucionais', title: 'Sites Institucionais', desc: 'Empresas & Negócios', icon: Globe },
              { id: 'ecommerce', title: 'Lojas Virtuais / E-Commerce', desc: 'Venda de Produtos', icon: ShoppingBag },
              { id: 'landing', title: 'Landing Pages', desc: 'Campanhas & Vendas', icon: Layout },
              { id: 'suporte', title: 'Suporte & Hospedagem', desc: 'Segurança 24/7', icon: Server }
            ].map(item => {
              const Icon = item.icon;
              const isActive = activeHeroTab === item.id;
              return (
                <div 
                  key={item.id}
                  onClick={() => setActiveHeroTab(item.id)}
                  className={`p-6 rounded-2xl border transition-all cursor-pointer flex items-center gap-4 backdrop-blur-xl group hover:scale-[1.02] ${
                    isActive
                      ? 'bg-[#0f1f3d]/90 border-blue-500 shadow-2xl shadow-blue-500/20 ring-2 ring-blue-500/30'
                      : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="w-12 h-12 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-sm">{item.title}</h3>
                    <p className="text-xs text-slate-400 mt-0.5">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Stats Bar with Glassmorphism */}
          <div className="mt-8 bg-slate-900/70 backdrop-blur-2xl border border-slate-800/80 rounded-2xl p-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-8 items-center shadow-2xl">
            <div className="text-center sm:text-left">
              <div className="text-3xl lg:text-4xl font-black text-white tabular-nums">500+</div>
              <div className="text-xs text-slate-400 mt-1 font-medium">Sites Entregues</div>
            </div>
            <div className="text-center sm:text-left">
              <div className="text-3xl lg:text-4xl font-black text-white tabular-nums">98%</div>
              <div className="text-xs text-slate-400 mt-1 font-medium">Satisfação de Clientes</div>
            </div>
            <div className="text-center sm:text-left">
              <div className="text-3xl lg:text-4xl font-black text-white tabular-nums">24/7</div>
              <div className="text-xs text-slate-400 mt-1 font-medium">Suporte Dedicado</div>
            </div>
            <div className="text-center sm:text-right">
              <a 
                href="https://wa.me/258877693240?text=Olá%20Platform%20Digital,%20quero%20solicitar%20um%20orçamento%20grátis!"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold rounded-xl text-xs uppercase tracking-wider shadow-xl shadow-blue-600/30 transition-all hover:scale-105"
              >
                <span>Solicitar Orçamento Grátis</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="text-xs text-slate-500 font-medium tracking-wider">
              Moderno <span className="text-blue-500 mx-2">·</span> Rápido <span className="text-blue-500 mx-2">·</span> Seguro <span className="text-blue-500 mx-2">·</span> Otimizado para SEO <span className="text-blue-500 mx-2">·</span> Design Responsivo
            </p>
          </div>

        </div>
      </section>

      {/* SERVICES SECTION WITH BENTO GRID & NEGATIVE SPACE */}
      <section id="servicos" className="py-28 max-w-7xl mx-auto px-6 border-t border-slate-800/80">
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="text-blue-400 text-xs font-bold uppercase tracking-widest">Especialidades & Soluções</div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white" style={{ textWrap: 'balance' }}>
            Tudo o que a sua empresa precisa para dominar a internet
          </h2>
          <p className="text-slate-400 text-base lg:text-lg">
            Soluções completas com domínio, alojamento, e-mails profissionais e otimização para motores de busca incluídos.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          <div className="bg-slate-900/60 backdrop-blur-2xl border border-slate-800 p-8 rounded-3xl hover:border-blue-500/50 transition-all duration-300 flex flex-col justify-between group shadow-xl hover:-translate-y-1">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-blue-600/20 text-blue-400 flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors shadow-inner">
                <Globe className="w-7 h-7" />
              </div>
              <div className="text-xs font-bold text-blue-400 mb-1.5">01. Institucional</div>
              <h3 className="text-2xl font-bold text-white mb-3">Sites Institucionais</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-8">
                Páginas profissionais completas para apresentar a sua empresa, equipa, serviços e portfólio com foco absoluto em gerar contactos e confiança.
              </p>
            </div>
            <div className="pt-6 border-t border-slate-800/80 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-400">A partir de</span>
              <span className="text-xl font-extrabold text-blue-400">3.500 MZN</span>
            </div>
          </div>

          <div className="bg-slate-900/60 backdrop-blur-2xl border border-slate-800 p-8 rounded-3xl hover:border-blue-500/50 transition-all duration-300 flex flex-col justify-between group shadow-xl hover:-translate-y-1">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-blue-600/20 text-blue-400 flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors shadow-inner">
                <ShoppingBag className="w-7 h-7" />
              </div>
              <div className="text-xs font-bold text-blue-400 mb-1.5">02. E-Commerce</div>
              <h3 className="text-2xl font-bold text-white mb-3">Lojas Online</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-8">
                Soluções de comércio eletrónico seguras e fáceis de gerir para vender os seus produtos diretamente na internet com pagamentos integrados.
              </p>
            </div>
            <div className="pt-6 border-t border-slate-800/80 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-400">A partir de</span>
              <span className="text-xl font-extrabold text-blue-400">7.500 MZN</span>
            </div>
          </div>

          <div className="bg-slate-900/60 backdrop-blur-2xl border border-slate-800 p-8 rounded-3xl hover:border-blue-500/50 transition-all duration-300 flex flex-col justify-between group shadow-xl hover:-translate-y-1">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-blue-600/20 text-blue-400 flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors shadow-inner">
                <Layout className="w-7 h-7" />
              </div>
              <div className="text-xs font-bold text-blue-400 mb-1.5">03. Alta Conversão</div>
              <h3 className="text-2xl font-bold text-white mb-3">Landing Pages</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-8">
                Páginas de venda altamente otimizadas para campanhas de marketing (Facebook Ads, Instagram, Google) com foco total em conversão e leads.
              </p>
            </div>
            <div className="pt-6 border-t border-slate-800/80 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-400">A partir de</span>
              <span className="text-xl font-extrabold text-blue-400">2.500 MZN</span>
            </div>
          </div>

        </div>
      </section>

      {/* PORTFOLIO SECTION */}
      <section id="portfolio" className="py-28 bg-[#0a1428]/80 backdrop-blur-xl border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <div className="text-blue-400 text-xs font-bold uppercase tracking-widest">Trabalhos Recentes</div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mt-2">
                Portfólio de Projetos de Sucesso
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 bg-slate-900/80 p-1.5 rounded-2xl border border-slate-800 shadow-inner">
              {[
                { id: 'todos', label: 'Todos' },
                { id: 'institucional', label: 'Institucional' },
                { id: 'ecommerce', label: 'Lojas Online' },
                { id: 'landing', label: 'Landing Pages' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActivePortfolioFilter(tab.id)}
                  className={`px-5 py-2.5 text-xs font-semibold rounded-xl transition-all ${
                    activePortfolioFilter === tab.id
                      ? 'bg-blue-600 text-white shadow-lg'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {filteredPortfolio.map(project => (
              <div 
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="bg-slate-900/80 backdrop-blur-2xl rounded-3xl overflow-hidden border border-slate-800 hover:border-blue-500/50 transition-all duration-300 cursor-pointer group flex flex-col justify-between shadow-2xl hover:-translate-y-1"
              >
                <div className="relative overflow-hidden aspect-video bg-slate-950">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-slate-900/90 backdrop-blur-md text-white text-xs font-semibold px-3.5 py-1.5 rounded-xl border border-slate-700">
                    {project.categoryName}
                  </div>
                  <div className="absolute bottom-4 right-4 bg-emerald-600 text-white text-xs font-bold px-3.5 py-2 rounded-xl shadow-xl flex items-center gap-1.5">
                    <TrendingUp className="w-3.5 h-3.5" />
                    <span>{project.results}</span>
                  </div>
                </div>

                <div className="p-8 space-y-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-xs text-slate-400 font-medium mb-1.5">Cliente: {project.client}</div>
                    <h3 className="text-2xl font-bold text-white group-hover:text-blue-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-slate-400 text-sm mt-3 leading-relaxed line-clamp-2">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-6 border-t border-slate-800/80">
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, idx) => (
                        <span key={idx} className="text-xs bg-slate-800/80 text-slate-300 px-3 py-1 rounded-lg font-medium">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="text-blue-400 text-xs font-bold flex items-center gap-1.5 group-hover:translate-x-1.5 transition-transform">
                      Ver Detalhes <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* INTERACTIVE PRICING CALCULATOR SECTION */}
      <section id="calculadora" className="py-28 max-w-7xl mx-auto px-6">
        <div className="bg-gradient-to-br from-[#0A2540] via-[#0f345c] to-[#0A2540] text-white rounded-3xl p-8 lg:p-16 shadow-2xl relative overflow-hidden border border-blue-900/50 backdrop-blur-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10">
            
            <div className="lg:col-span-7 space-y-8">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/20 text-blue-300 text-xs font-semibold">
                <Calculator className="w-3.5 h-3.5" />
                <span>Simulador Instantâneo</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
                Calcule o investimento para o seu site
              </h2>
              <p className="text-slate-300 text-base leading-relaxed">
                Selecione o tipo de projeto e os recursos desejados para obter uma estimativa imediata em Meticais (MZN) e avance direto pelo WhatsApp.
              </p>

              <div className="space-y-4 pt-2">
                <label className="text-xs font-bold uppercase tracking-wider text-blue-300">1. Escolha o Tipo de Projeto</label>
                <div className="grid sm:grid-cols-2 gap-3.5">
                  {[
                    { id: 'institucional', name: 'Site Institucional', price: '3.500 MZN' },
                    { id: 'ecommerce', name: 'Loja Online', price: '7.500 MZN' },
                    { id: 'landing', name: 'Landing Page', price: '2.500 MZN' },
                    { id: 'sistema', name: 'Sistema Web Custom', price: '12.000+ MZN' }
                  ].map(item => (
                    <button
                      key={item.id}
                      onClick={() => setCalcType(item.id)}
                      className={`p-4 rounded-2xl border text-left transition-all flex items-center justify-between hover:scale-[1.02] ${
                        calcType === item.id
                          ? 'bg-blue-600 border-blue-500 text-white shadow-xl'
                          : 'bg-white/5 border-white/10 text-slate-200 hover:bg-white/10'
                      }`}
                    >
                      <span className="font-semibold text-sm">{item.name}</span>
                      <span className="text-xs opacity-90 font-mono">{item.price}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4 pt-2">
                <label className="text-xs font-bold uppercase tracking-wider text-blue-300">2. Recursos Opcionais</label>
                <div className="grid sm:grid-cols-2 gap-3.5">
                  {[
                    { key: 'seo', label: 'SEO Avançado (+1.000 MZN)' },
                    { key: 'admin', label: 'Painel Administrativo (+1.500 MZN)' },
                    { key: 'payments', label: 'Integração M-Pesa/Pagamentos (+2.000 MZN)' },
                    { key: 'branding', label: 'Identidade Visual / Logo (+1.500 MZN)' }
                  ].map(extra => (
                    <label 
                      key={extra.key}
                      className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center gap-3.5 hover:scale-[1.02] ${
                        (calcExtras as any)[extra.key]
                          ? 'bg-blue-500/20 border-blue-400 text-white'
                          : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                      }`}
                    >
                      <input 
                        type="checkbox"
                        checked={(calcExtras as any)[extra.key]}
                        onChange={(e) => setCalcExtras({...calcExtras, [extra.key]: e.target.checked})}
                        className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 border-slate-600 bg-slate-800"
                      />
                      <span className="text-xs font-medium">{extra.label}</span>
                    </label>
                  ))}
                </div>
              </div>

            </div>

            <div className="lg:col-span-5 bg-slate-900/80 backdrop-blur-2xl p-8 lg:p-10 rounded-3xl border border-white/10 flex flex-col justify-between space-y-8 shadow-2xl">
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-white border-b border-white/10 pb-4">Resumo do Orçamento</h3>
                
                <div className="space-y-3 text-sm text-slate-300">
                  <div className="flex justify-between">
                    <span>Base ({calcType})</span>
                    <span className="font-mono">{basePrices[calcType]} MZN</span>
                  </div>
                  {calcExtras.seo && <div className="flex justify-between"><span>SEO Avançado</span><span className="font-mono">+1.000 MZN</span></div>}
                  {calcExtras.admin && <div className="flex justify-between"><span>Painel Admin</span><span className="font-mono">+1.500 MZN</span></div>}
                  {calcExtras.payments && <div className="flex justify-between"><span>Pagamentos</span><span className="font-mono">+2.000 MZN</span></div>}
                  {calcExtras.branding && <div className="flex justify-between"><span>Identidade Visual</span><span className="font-mono">+1.500 MZN</span></div>}
                  <div className="flex justify-between pt-2 border-t border-white/10"><span>Hospedagem & Domínio (1 Ano)</span><span className="font-mono text-emerald-400 font-bold">Incluído</span></div>
                </div>
              </div>

              <div className="pt-6 border-t border-white/10 space-y-6">
                <div>
                  <div className="text-xs text-slate-300 font-medium">Investimento Estimado</div>
                  <div className="text-4xl lg:text-5xl font-black text-white tabular-nums tracking-tight mt-1.5">
                    {calculateTotal().toLocaleString()} MZN
                  </div>
                </div>

                <button 
                  onClick={handleCalculatorWhatsApp}
                  disabled={isSubmitting}
                  className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl font-bold shadow-2xl shadow-emerald-600/40 transition-all hover:scale-[1.02] flex items-center justify-center gap-2 text-base disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <MessageCircle className="w-5 h-5 fill-white" />
                      <span>Enviar Orçamento via WhatsApp</span>
                    </>
                  )}
                </button>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* PRICING CARDS SECTION */}
      <section id="precos" className="py-28 bg-[#0a1428]/80 backdrop-blur-xl border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <div className="text-blue-400 text-xs font-bold uppercase tracking-widest">Planos Transparentes</div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
              Pacotes Populares para o seu Negócio
            </h2>
            <p className="text-slate-400 text-base">
              Sem taxas ocultas. Pagamento flexível e suporte técnico dedicado em Moçambique.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            
            <div className="bg-slate-900/80 backdrop-blur-2xl rounded-3xl p-8 border border-slate-800 shadow-2xl flex flex-col justify-between relative group hover:border-slate-700 transition-all hover:-translate-y-1">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-blue-400 mb-2">Essencial</div>
                <h3 className="text-2xl font-bold text-white mb-2">Essencial</h3>
                <p className="text-slate-400 text-sm mb-6">Ideal para novos negócios e profissionais independentes.</p>
                <div className="text-3xl font-black text-white mb-8 tabular-nums">
                  3.500 <span className="text-sm font-semibold text-slate-400">MZN</span>
                </div>
                
                <ul className="space-y-4 text-sm text-slate-300 mb-8">
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Site Institucional (até 5 páginas)</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Design 100% Responsivo (Telemóvel/PC)</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Botão de WhatsApp Direto</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Hospedagem & Domínio (.co.mz) por 1 ano</span>
                  </li>
                </ul>
              </div>

              <a 
                href="https://wa.me/258877693240?text=Olá%20Platform%20Digital,%20quero%20contratar%20o%20plano%20Essencial%20(3.500%20MZN)."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 bg-slate-800 hover:bg-slate-700 text-white rounded-2xl font-semibold text-center transition-colors text-sm border border-slate-700 shadow-lg"
              >
                Contratar Plano Essencial
              </a>
            </div>

            <div className="bg-[#0f1f3d]/90 backdrop-blur-2xl text-white rounded-3xl p-8 border-2 border-blue-500 shadow-2xl flex flex-col justify-between relative group scale-105 z-10 hover:-translate-y-1 transition-all">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-[11px] font-bold uppercase tracking-wider px-4 py-1.5 rounded-full shadow-lg">
                Mais Popular
              </div>

              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-blue-300 mb-2">Profissional</div>
                <h3 className="text-2xl font-bold text-white mb-2">Profissional & Lojas</h3>
                <p className="text-slate-300 text-sm mb-6">Para empresas que querem vender e captar muitos clientes.</p>
                <div className="text-3xl font-black text-white mb-8 tabular-nums">
                  6.500 <span className="text-sm font-semibold text-blue-300">MZN</span>
                </div>
                
                <ul className="space-y-4 text-sm text-slate-200 mb-8">
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Loja Online / Site Completo</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Painel Administrativo para Gestão</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Otimização SEO para Google</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Integração de Pagamentos & WhatsApp</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>E-mails profissionais ilimitados</span>
                  </li>
                </ul>
              </div>

              <a 
                href="https://wa.me/258877693240?text=Olá%20Platform%20Digital,%20quero%20contratar%20o%20plano%20Profissional%20(6.500%20MZN)."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-bold text-center transition-colors text-sm shadow-xl shadow-blue-600/40"
              >
                Contratar Plano Profissional
              </a>
            </div>

            <div className="bg-slate-900/80 backdrop-blur-2xl rounded-3xl p-8 border border-slate-800 shadow-2xl flex flex-col justify-between relative group hover:border-slate-700 transition-all hover:-translate-y-1">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-blue-400 mb-2">Personalizado</div>
                <h3 className="text-2xl font-bold text-white mb-2">Sob Medida</h3>
                <p className="text-slate-400 text-sm mb-6">Para portais complexos, aplicativos web e grandes empresas.</p>
                <div className="text-3xl font-black text-white mb-8 tabular-nums">
                  Sob Consulta
                </div>
                
                <ul className="space-y-4 text-sm text-slate-300 mb-8">
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Arquitetura de Software Customizada</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Integrações com APIs de Terceiros</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Gestão de Tráfego & Marketing Digital</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Suporte Prioritário 24/7</span>
                  </li>
                </ul>
              </div>

              <a 
                href="https://wa.me/258877693240?text=Olá%20Platform%20Digital,%20gostaria%20de%20um%20orçamento%20personalizado%20sob%20medida."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 bg-slate-800 hover:bg-slate-700 text-white rounded-2xl font-semibold text-center transition-colors text-sm border border-slate-700 shadow-lg"
              >
                Falar com Especialista
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section className="py-28 max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="text-blue-400 text-xs font-bold uppercase tracking-widest">Prova Social Verificada</div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            O que dizem os nossos clientes
          </h2>
          <p className="text-slate-400 text-base">
            Avaliações reais de empresas e empreendedores que transformaram a sua presença digital com a Platform Digital.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          
          <div className="bg-slate-900/60 backdrop-blur-2xl border border-slate-800 p-8 rounded-3xl shadow-2xl flex flex-col justify-between hover:border-slate-700 transition-all hover:-translate-y-1">
            <div className="space-y-4">
              <div className="flex gap-1 text-amber-400">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-400" />)}
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                "O nosso site institucional ficou espetacular e a entrega foi super rápida. Em menos de 2 semanas já estávamos a receber clientes diretamente pelo WhatsApp em Maputo."
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-slate-800/80 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-sm shadow-inner">
                  AV
                </div>
                <div>
                  <div className="font-bold text-white text-sm">António Valente</div>
                  <div className="text-xs text-slate-400">Diretor, Archer & Vale</div>
                </div>
              </div>
              <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-md font-semibold">Verificado</span>
            </div>
          </div>

          <div className="bg-slate-900/60 backdrop-blur-2xl border border-slate-800 p-8 rounded-3xl shadow-2xl flex flex-col justify-between hover:border-slate-700 transition-all hover:-translate-y-1">
            <div className="space-y-4">
              <div className="flex gap-1 text-amber-400">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-400" />)}
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                "A nossa loja online triplicou as vendas no primeiro mês. O suporte da equipa da Platform Digital é excecional e sempre disponíveis para ajudar."
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-slate-800/80 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-sm shadow-inner">
                  MS
                </div>
                <div>
                  <div className="font-bold text-white text-sm">Marta Sitoe</div>
                  <div className="text-xs text-slate-400">Fundadora, Maison Selène</div>
                </div>
              </div>
              <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-md font-semibold">Verificado</span>
            </div>
          </div>

          <div className="bg-slate-900/60 backdrop-blur-2xl border border-slate-800 p-8 rounded-3xl shadow-2xl flex flex-col justify-between hover:border-slate-700 transition-all hover:-translate-y-1">
            <div className="space-y-4">
              <div className="flex gap-1 text-amber-400">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-400" />)}
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                "Profissionalismo de alto nível. O site ficou moderno, carrega instantaneamente no telemóvel e ajudou-nos a expandir para todo o país."
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-slate-800/80 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-sm shadow-inner">
                  JN
                </div>
                <div>
                  <div className="font-bold text-white text-sm">Jorge Nhantumbo</div>
                  <div className="text-xs text-slate-400">Gerente, MozAgro</div>
                </div>
              </div>
              <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-md font-semibold">Verificado</span>
            </div>
          </div>

        </div>
      </section>

      {/* CONTACT & REGIONAL MANAGERS SECTION */}
      <section id="contacto" className="py-28 bg-[#0a1428]/80 backdrop-blur-xl border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            <div className="lg:col-span-5 space-y-6">
              <div className="text-blue-400 text-xs font-bold uppercase tracking-widest">Fale Connosco · Cobertura Nacional</div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white" style={{ textWrap: 'balance' }}>
                Gestores Regionais em Moçambique
              </h2>
              <p className="text-slate-400 text-base leading-relaxed">
                Para garantir um atendimento ágil em todo o país, conte com os nossos gestores especializados por região.
              </p>

              <div className="space-y-4 pt-2">
                <div className="p-6 rounded-2xl bg-slate-900/80 backdrop-blur-2xl border border-blue-500/40 shadow-xl space-y-3.5 hover:border-blue-500 transition-all">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs font-bold text-blue-400 uppercase tracking-wider">Gestor Principal</div>
                      <h4 className="text-lg font-bold text-white">Sidiq Amido</h4>
                    </div>
                    <span className="text-xs bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full font-semibold">Beira (Centro & Norte)</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">Coordenação geral das operações, desenvolvimento e atendimento para as províncias do centro e norte.</p>
                  <a 
                    href="https://wa.me/258877693240?text=Olá%20Sidiq%20Amido,%20gostaria%20de%20falar%20sobre%20um%20projeto%20com%20a%20Platform%20Digital."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-bold text-emerald-400 hover:text-emerald-300 transition-colors pt-1"
                  >
                    <MessageCircle className="w-4 h-4 fill-current" />
                    <span>WhatsApp: +258 87 769 3240</span>
                  </a>
                </div>

                <div className="p-6 rounded-2xl bg-slate-900/80 backdrop-blur-2xl border border-slate-800 hover:border-slate-700 transition-all space-y-3.5 shadow-xl">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs font-bold text-cyan-400 uppercase tracking-wider">Gestor Regional</div>
                      <h4 className="text-lg font-bold text-white">Ribeiro Seguro</h4>
                    </div>
                    <span className="text-xs bg-cyan-500/20 text-cyan-300 px-3 py-1 rounded-full font-semibold">Maputo / Matola (Sul)</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">Atendimento comercial, suporte e coordenação de projetos para a região sul de Moçambique.</p>
                  <a 
                    href="https://wa.me/258848726916?text=Olá%20Ribeiro%20Seguro,%20gostaria%20de%20falar%20sobre%20um%20projeto%20com%20a%20Platform%20Digital."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-bold text-emerald-400 hover:text-emerald-300 transition-colors pt-1"
                  >
                    <MessageCircle className="w-4 h-4 fill-current" />
                    <span>WhatsApp: +258 84 872 6916</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-slate-900/80 backdrop-blur-2xl p-8 lg:p-12 rounded-3xl border border-slate-800 shadow-2xl">
              <h3 className="text-2xl font-bold text-white mb-2">Envie os Detalhes do Seu Projeto</h3>
              <p className="text-slate-400 text-xs mb-8">Preencha apenas os dados necessários para iniciarmos o seu atendimento.</p>

              {formSubmitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto shadow-inner">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-bold text-white">Mensagem Enviada com Sucesso!</h4>
                  <p className="text-slate-400 text-sm max-w-md mx-auto">
                    O WhatsApp foi aberto com os seus dados. Um dos nossos gestores regionais responderá em breve.
                  </p>
                  <a 
                    href="https://wa.me/258877693240" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white font-bold rounded-xl text-sm shadow-lg"
                  >
                    <MessageCircle className="w-4 h-4 fill-white" />
                    Abrir WhatsApp Novamente
                  </a>
                </div>
              ) : (
                <form onSubmit={handleBriefingSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-2">O seu Nome *</label>
                      <input 
                        type="text" 
                        required
                        placeholder="Ex: Carlos Machel"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full px-4 py-3.5 rounded-xl bg-slate-950/80 border border-slate-800 text-white focus:outline-none focus:border-blue-500 text-sm shadow-inner"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-2">Telemóvel / WhatsApp *</label>
                      <input 
                        type="tel" 
                        required
                        placeholder="+258 84 123 4567"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        className="w-full px-4 py-3.5 rounded-xl bg-slate-950/80 border border-slate-800 text-white focus:outline-none focus:border-blue-500 text-sm shadow-inner"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-2">Nome do Negócio / Empresa *</label>
                      <input 
                        type="text" 
                        required
                        placeholder="Ex: Consultoria MZ"
                        value={formData.businessType}
                        onChange={(e) => setFormData({...formData, businessType: e.target.value})}
                        className="w-full px-4 py-3.5 rounded-xl bg-slate-950/80 border border-slate-800 text-white focus:outline-none focus:border-blue-500 text-sm shadow-inner"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-2">Tipo de Projeto</label>
                      <select 
                        value={formData.projectType}
                        onChange={(e) => setFormData({...formData, projectType: e.target.value})}
                        className="w-full px-4 py-3.5 rounded-xl bg-slate-950/80 border border-slate-800 text-white focus:outline-none focus:border-blue-500 text-sm shadow-inner"
                      >
                        <option value="institucional" className="bg-slate-900">Site Institucional (3.500 MZN)</option>
                        <option value="ecommerce" className="bg-slate-900">Loja Online (7.500 MZN)</option>
                        <option value="landing" className="bg-slate-900">Landing Page (2.500 MZN)</option>
                        <option value="sistema" className="bg-slate-900">Sistema Web Custom (12.000+ MZN)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-2">Detalhes do Projeto</label>
                    <textarea 
                      rows={3}
                      placeholder="Descreva brevemente o que pretende..."
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      className="w-full px-4 py-3.5 rounded-xl bg-slate-950/80 border border-slate-800 text-white focus:outline-none focus:border-blue-500 text-sm resize-none shadow-inner"
                    ></textarea>
                  </div>

                  <div className="flex items-start gap-3 pt-1">
                    <input 
                      type="checkbox" 
                      required 
                      id="lgpd" 
                      className="mt-1 w-4 h-4 rounded text-blue-600 focus:ring-blue-500 border-slate-700 bg-slate-950" 
                    />
                    <label htmlFor="lgpd" className="text-xs text-slate-400">
                      Concordo com a <button type="button" onClick={() => setLegalModal('privacy')} className="text-blue-400 underline">Política de Privacidade</button> e o tratamento dos meus dados estritamente necessários para o atendimento.
                    </label>
                  </div>

                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold transition-all shadow-xl shadow-emerald-600/30 hover:scale-[1.02] flex items-center justify-center gap-2 text-base disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                      <>
                        <MessageCircle className="w-5 h-5 fill-white" />
                        <span>Enviar Pedido pelo WhatsApp</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* PROFESSIONAL FOOTER WITH GLASSMORPHISM & NEGATIVE SPACE */}
      <footer className="bg-[#050b14] text-white py-20 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12 lg:gap-16 mb-16">
          
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl overflow-hidden bg-white shadow-md flex items-center justify-center p-0.5">
                <img 
                  src="/assets/aistudio/WhatsApp_Image_2026-12-20_at_16.01.58_9c143664.jpeg" 
                  alt="Platform Digital Logo" 
                  className="w-full h-full object-contain rounded-lg"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-base leading-tight">Ponto Digital</span>
                <span className="text-[9px] text-cyan-400 font-semibold uppercase tracking-wider">Platform Digital</span>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Criação de sites profissionais, lojas online e plataformas digitais de alto impacto em Moçambique.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider mb-5 text-blue-400">Serviços</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><a href="#servicos" className="hover:text-white transition-colors">Sites Institucionais</a></li>
              <li><a href="#servicos" className="hover:text-white transition-colors">Lojas Online (E-commerce)</a></li>
              <li><a href="#servicos" className="hover:text-white transition-colors">Landing Pages</a></li>
              <li><a href="#servicos" className="hover:text-white transition-colors">SEO & Otimização</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider mb-5 text-blue-400">Legal & Privacidade</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><button onClick={() => setLegalModal('privacy')} className="hover:text-white transition-colors text-left">Política de Privacidade</button></li>
              <li><button onClick={() => setLegalModal('terms')} className="hover:text-white transition-colors text-left">Termos de Uso</button></li>
              <li><button onClick={() => setLegalModal('cookies')} className="hover:text-white transition-colors text-left">Política de Cookies</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider mb-5 text-blue-400">Gestores Regionais</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400" />
                <span>Sidiq Amido (Beira / Centro-Norte)</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400" />
                <span>Ribeiro Seguro (Maputo / Sul: 84 872 6916)</span>
              </li>
              <li className="text-xs text-slate-500 pt-2">
                NIF: 400123982 · Moçambique
              </li>
            </ul>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <div>© {new Date().getFullYear()} Platform Digital (Ponto Digital). Todos os direitos reservados.</div>
          <div className="flex gap-6">
            <button onClick={() => setLegalModal('privacy')} className="hover:text-slate-400 transition-colors">Privacidade</button>
            <button onClick={() => setLegalModal('terms')} className="hover:text-slate-400 transition-colors">Termos</button>
            <button onClick={() => setLegalModal('cookies')} className="hover:text-slate-400 transition-colors">Cookies</button>
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP BUTTON */}
      <a 
        href="https://wa.me/258877693240?text=Olá%20Platform%20Digital,%20gostaria%20de%20falar%20sobre%20um%20site."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar no WhatsApp"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#20ba5a] text-white p-4 rounded-full shadow-2xl flex items-center justify-center transition-transform hover:scale-110 animate-bounce duration-1000"
      >
        <MessageCircle className="w-7 h-7 fill-white" />
      </a>

      {/* COOKIE CONSENT BANNER */}
      {cookieConsent === 'pending' && (
        <div className="fixed bottom-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-2xl border-t border-slate-800 p-4 sm:p-6 shadow-2xl">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-slate-300 text-xs sm:text-sm">
              <Cookie className="w-5 h-5 text-blue-400 shrink-0" />
              <span>
                Utilizamos cookies e tecnologias semelhantes para otimizar a sua experiência. Ao continuar a navegar, concorda com a nossa <button onClick={() => setLegalModal('cookies')} className="text-blue-400 underline">Política de Cookies</button>.
              </span>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <button 
                onClick={() => setCookieConsent('declined')}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-semibold transition-colors border border-slate-700"
              >
                Recusar
              </button>
              <button 
                onClick={() => setCookieConsent('accepted')}
                className="px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold shadow-lg transition-colors"
              >
                Aceitar Todos
              </button>
            </div>
          </div>
        </div>
      )}

      {/* LEGAL MODALS */}
      {legalModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl border border-slate-800 p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2 text-white font-bold text-lg">
                <FileText className="w-5 h-5 text-blue-400" />
                <span>
                  {legalModal === 'privacy' && 'Política de Privacidade'}
                  {legalModal === 'terms' && 'Termos de Uso'}
                  {legalModal === 'cookies' && 'Política de Cookies'}
                </span>
              </div>
              <button onClick={() => setLegalModal(null)} className="text-slate-400 hover:text-white p-1 rounded-full">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
              {legalModal === 'privacy' && (
                <>
                  <p>A <strong>Platform Digital (Ponto Digital)</strong> respeita a sua privacidade e cumpre rigorosamente as normativas de proteção de dados e LGPD.</p>
                  <h4 className="font-bold text-white mt-4">1. Recolha de Dados</h4>
                  <p>Recolhemos apenas os dados estritamente necessários para o atendimento comercial (Nome, Telefone/WhatsApp e detalhes do projeto) submetidos voluntariamente nos nossos formulários.</p>
                  <h4 className="font-bold text-white mt-4">2. Utilização dos Dados</h4>
                  <p>Os seus dados são utilizados exclusivamente pelos nossos gestores regionais (Sidiq Amido e Ribeiro Seguro) para responder aos seus pedidos de orçamento e suporte técnico.</p>
                </>
              )}
              {legalModal === 'terms' && (
                <>
                  <p>Estes <strong>Termos de Uso</strong> regulam a utilização dos serviços de criação de sites, lojas online e landing pages prestados pela Platform Digital em Moçambique.</p>
                  <h4 className="font-bold text-white mt-4">1. Prazos e Execução</h4>
                  <p>Os projetos são iniciados após a confirmação do pagamento e entrega do briefing por parte do cliente, com prazos estipulados conforme cada plano escolhido.</p>
                  <h4 className="font-bold text-white mt-4">2. Garantia e Suporte</h4>
                  <p>Todos os sites incluem alojamento e domínio pelo período de 1 ano, além de suporte técnico dedicado.</p>
                </>
              )}
              {legalModal === 'cookies' && (
                <>
                  <p>Esta <strong>Política de Cookies</strong> explica como a Platform Digital utiliza cookies e tecnologias similares para reconhecê-lo quando visita o nosso site.</p>
                  <h4 className="font-bold text-white mt-4">1. O que são Cookies?</h4>
                  <p>Cookies são pequenos ficheiros de texto armazenados no seu dispositivo para garantir o funcionamento correto do site e analisar a performance.</p>
                  <h4 className="font-bold text-white mt-4">2. Gestão de Cookies</h4>
                  <p>Pode aceitar ou recusar cookies através do banner de consentimento ou das definições do seu navegador.</p>
                </>
              )}
            </div>

            <div className="pt-4 border-t border-slate-800 flex justify-end">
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
          <div className="bg-slate-900 rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200 border border-slate-800">
            <div className="relative aspect-video bg-slate-950">
              <img 
                src={selectedProject.image} 
                alt={selectedProject.title} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 bg-slate-900/80 hover:bg-slate-900 text-white p-2 rounded-full transition-colors border border-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-8 space-y-6">
              <div>
                <div className="text-xs font-bold text-blue-400 uppercase tracking-wider mb-1">{selectedProject.categoryName} • {selectedProject.client}</div>
                <h3 className="text-2xl font-bold text-white">{selectedProject.title}</h3>
                <p className="text-slate-400 text-sm mt-2">{selectedProject.description}</p>
              </div>

              <div className="p-4 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center gap-3">
                <TrendingUp className="w-5 h-5 text-blue-400 shrink-0" />
                <div>
                  <div className="text-xs text-blue-400 font-semibold uppercase">Resultado Comprovado</div>
                  <div className="text-base font-bold text-white">{selectedProject.results}</div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                {selectedProject.tags.map((tag: string, idx: number) => (
                  <span key={idx} className="text-xs bg-slate-800 text-slate-300 px-3 py-1 rounded-lg font-medium">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex gap-4 pt-4 border-t border-slate-800">
                <a 
                  href={`https://wa.me/258877693240?text=Olá%20Platform%20Digital,%20vi%20o%20projeto%20${encodeURIComponent(selectedProject.title)}%20e%20gostaria%20de%20um%20site%20semelhante.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-center text-sm shadow-lg flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>Quero um Site Semelhante</span>
                </a>
                <button 
                  onClick={() => setSelectedProject(null)}
                  className="px-6 py-3.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl font-semibold text-sm transition-colors border border-slate-700"
                >
                  Fechar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
