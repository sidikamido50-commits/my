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
  Smile
} from 'lucide-react';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activePortfolioFilter, setActivePortfolioFilter] = useState('todos');
  const [selectedProject, setSelectedProject] = useState<any | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Legal Modals state
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | 'cookies' | null>(null);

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

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 selection:bg-blue-600 selection:text-white font-sans antialiased overflow-x-hidden">
      
      {/* ELITE EDITORIAL TOP BAR */}
      <motion.header 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="sticky top-0 z-50 bg-[#030712]/85 backdrop-blur-2xl border-b border-white/[0.08]"
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-8">
          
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
              <span className="text-white font-extrabold tracking-wide text-base leading-tight">Ponto Digital</span>
              <span className="text-[9px] text-cyan-400 font-semibold uppercase tracking-wider">Platform Digital</span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-slate-400">
            <a href="#sobre" className="hover:text-white transition-colors whitespace-nowrap shrink-0">Sobre Nós</a>
            <a href="#servicos" className="hover:text-white transition-colors whitespace-nowrap shrink-0">Serviços</a>
            <a href="#processo" className="hover:text-white transition-colors whitespace-nowrap shrink-0">Como Trabalhamos</a>
            <a href="#portfolio" className="hover:text-white transition-colors whitespace-nowrap shrink-0">Portfólio</a>
            <a href="#calculadora" className="hover:text-white transition-colors whitespace-nowrap shrink-0">Calculadora</a>
            <a href="#precos" className="hover:text-white transition-colors whitespace-nowrap shrink-0">Investimento</a>
            <a href="#faq" className="hover:text-white transition-colors whitespace-nowrap shrink-0">FAQ</a>
            <a href="#contacto" className="hover:text-white transition-colors whitespace-nowrap shrink-0">Contacto</a>
          </nav>

          <div className="flex items-center gap-4 shrink-0">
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
              className="lg:hidden p-2 text-slate-300 hover:text-white focus:outline-none"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#030712] border-b border-white/[0.08] px-6 py-6 space-y-4">
            <a href="#sobre" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-medium text-slate-300 hover:text-white py-2 border-b border-white/[0.05]">Sobre Nós</a>
            <a href="#servicos" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-medium text-slate-300 hover:text-white py-2 border-b border-white/[0.05]">Serviços</a>
            <a href="#processo" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-medium text-slate-300 hover:text-white py-2 border-b border-white/[0.05]">Como Trabalhamos</a>
            <a href="#portfolio" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-medium text-slate-300 hover:text-white py-2 border-b border-white/[0.05]">Portfólio</a>
            <a href="#calculadora" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-medium text-slate-300 hover:text-white py-2 border-b border-white/[0.05]">Calculadora</a>
            <a href="#precos" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-medium text-slate-300 hover:text-white py-2 border-b border-white/[0.05]">Investimento</a>
            <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-medium text-slate-300 hover:text-white py-2 border-b border-white/[0.05]">FAQ</a>
            <a href="#contacto" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-medium text-slate-300 hover:text-white py-2">Contacto</a>
          </div>
        )}
      </motion.header>

      {/* EDITORIAL HERO SECTION */}
      <section className="relative pt-28 pb-36 max-w-7xl mx-auto px-6 overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-blue-600/10 rounded-full blur-[150px] pointer-events-none"></div>

        <div className="max-w-4xl space-y-8 relative z-10">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-blue-400 bg-blue-500/10 px-4 py-2 rounded-full border border-blue-500/20 backdrop-blur-md"
          >
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            <span>Agência Digital Líder em Moçambique</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.08]"
          >
            Engenharia web de alto impacto para marcas ambiciosas.
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-lg sm:text-xl text-slate-400 font-normal leading-relaxed max-w-2xl"
          >
            Desenhamos e desenvolvemos sites institucionais, lojas online e sistemas web sob medida, otimizados para conversão e performance em todo o território nacional.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="flex flex-wrap items-center gap-4 pt-4"
          >
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="https://wa.me/258877693240?text=Olá%20Platform%20Digital,%20quero%20começar%20meu%20projeto."
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-white text-slate-950 font-semibold rounded-2xl hover:bg-slate-200 transition-all flex items-center gap-2.5 text-sm shadow-2xl"
            >
              <span>Iniciar Projeto no WhatsApp</span>
              <ArrowRight className="w-4 h-4" />
            </motion.a>

            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#calculadora"
              className="px-8 py-4 bg-white/[0.03] hover:bg-white/[0.08] text-white font-semibold rounded-2xl border border-white/10 backdrop-blur-xl transition-all text-sm"
            >
              Simular Orçamento
            </motion.a>
          </motion.div>

        </div>

        {/* Hero Editorial Showcase Grid */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-24 grid md:grid-cols-3 gap-6 relative z-10"
        >
          <div className="p-8 rounded-3xl bg-white/[0.02] border border-white/[0.06] hover:border-blue-500/40 transition-all hover:-translate-y-1 space-y-3 backdrop-blur-xl shadow-xl">
            <div className="text-3xl font-bold text-white tabular-nums">500+</div>
            <div className="text-xs font-semibold uppercase tracking-wider text-blue-400">Projetos Entregues</div>
            <p className="text-sm text-slate-400 pt-1">Presença digital consolidada em Maputo, Beira, Nampula e todo o país.</p>
          </div>
          <div className="p-8 rounded-3xl bg-white/[0.02] border border-white/[0.06] hover:border-blue-500/40 transition-all hover:-translate-y-1 space-y-3 backdrop-blur-xl shadow-xl">
            <div className="text-3xl font-bold text-white tabular-nums">98%</div>
            <div className="text-xs font-semibold uppercase tracking-wider text-blue-400">Satisfação de Clientes</div>
            <p className="text-sm text-slate-400 pt-1">Suporte técnico contínuo e acompanhamento dedicado por gestores regionais.</p>
          </div>
          <div className="p-8 rounded-3xl bg-white/[0.02] border border-white/[0.06] hover:border-blue-500/40 transition-all hover:-translate-y-1 space-y-3 backdrop-blur-xl shadow-xl">
            <div className="text-3xl font-bold text-white tabular-nums">1 Seg.</div>
            <div className="text-xs font-semibold uppercase tracking-wider text-blue-400">Velocidade de Carregamento</div>
            <p className="text-sm text-slate-400 pt-1">Otimização rigorosa para dispositivos móveis e conexões locais.</p>
          </div>
        </motion.div>
      </section>

      {/* ABOUT US / QUEM SOMOS SECTION (NEW FOR HUMAN TOUCH) */}
      <section id="sobre" className="py-28 bg-[#050b14] border-t border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-6 space-y-6"
            >
              <span className="text-xs font-semibold uppercase tracking-widest text-blue-400">Quem Somos · Platform Digital</span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
                Especialistas apaixonados por transformar negócios em Moçambique através da tecnologia.
              </h2>
              <p className="text-slate-300 text-base leading-relaxed">
                Fundada com a missão de elevar o padrão da presença digital no país, a <strong>Platform Digital (Ponto Digital)</strong> combina design sofisticado, alta performance e foco intransigente em resultados comerciais.
              </p>
              <p className="text-slate-400 text-sm leading-relaxed">
                Contamos com equipas locais em <strong>Beira</strong> (Centro & Norte) e <strong>Maputo/Matola</strong> (Sul), garantindo proximidade, agilidade e total segurança em cada entrega.
              </p>

              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
                  <ShieldCheck className="w-6 h-6 text-emerald-400 shrink-0" />
                  <div>
                    <div className="text-xs font-bold text-white">Garantia de Qualidade</div>
                    <div className="text-[11px] text-slate-400">100% Satisfação Comprovada</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
                  <Zap className="w-6 h-6 text-blue-400 shrink-0" />
                  <div>
                    <div className="text-xs font-bold text-white">Entrega Rápida</div>
                    <div className="text-[11px] text-slate-400">A partir de 3 dias úteis</div>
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
              <div className="rounded-3xl overflow-hidden border border-white/[0.08] shadow-2xl relative bg-slate-900">
                <img 
                  src="/src/assets/images/agency_hero_workspace_1797772127203.jpg" 
                  alt="Platform Digital Team Workspace"
                  className="w-full h-[400px] object-cover object-center"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050b14] via-transparent to-transparent opacity-80"></div>
                <div className="absolute bottom-6 left-6 right-6 p-6 rounded-2xl bg-slate-900/90 backdrop-blur-xl border border-white/[0.1] flex items-center justify-between">
                  <div>
                    <div className="text-sm font-bold text-white">Liderança Nacional</div>
                    <div className="text-xs text-slate-400">Sidiq Amido & Ribeiro Seguro</div>
                  </div>
                  <span className="text-xs bg-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full font-semibold">Moçambique</span>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* EDITORIAL SERVICES INDEX */}
      <section id="servicos" className="py-28 max-w-7xl mx-auto px-6 border-t border-white/[0.08]">
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-xl mb-20 space-y-3"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-blue-400">Serviços Especializados</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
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
              className="p-8 rounded-3xl bg-white/[0.02] border border-white/[0.06] hover:border-blue-500/50 transition-all duration-300 flex flex-col justify-between space-y-12 shadow-2xl hover:-translate-y-2"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between text-xs font-mono text-slate-500">
                  <span>{service.index}</span>
                  <span className="text-blue-400 font-bold">{service.price}</span>
                </div>
                <h3 className="text-xl font-bold text-white">{service.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{service.desc}</p>
              </div>
              <a 
                href="https://wa.me/258877693240?text=Olá%20Platform%20Digital,%20gostaria%20de%20saber%20mais%20sobre%20o%20serviço%20de%20"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white hover:text-blue-400 transition-colors group"
              >
                <span>Solicitar Proposta</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          ))}
        </div>
      </section>

      {/* HOW WE WORK / PROCESS SECTION */}
      <section id="processo" className="py-28 bg-[#050b14] border-y border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-xl mb-20 space-y-3"
          >
            <span className="text-xs font-semibold uppercase tracking-widest text-blue-400">Metodologia Comprovada</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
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
                className="p-8 rounded-3xl bg-white/[0.02] border border-white/[0.06] hover:border-blue-500/40 transition-all hover:-translate-y-1 space-y-4 relative shadow-xl"
              >
                <div className="text-3xl font-black font-mono text-blue-500/40">{p.step}</div>
                <h3 className="text-lg font-bold text-white">{p.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO SECTION */}
      <section id="portfolio" className="py-28 max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-3"
          >
            <span className="text-xs font-semibold uppercase tracking-widest text-blue-400">Trabalhos Selecionados</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Portfólio de Projetos
            </h2>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap items-center gap-1.5 bg-white/[0.03] p-1.5 rounded-xl border border-white/[0.06]"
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
                    ? 'bg-white text-slate-950 shadow-sm'
                    : 'text-slate-400 hover:text-white'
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
              className="rounded-3xl overflow-hidden bg-white/[0.02] border border-white/[0.06] hover:border-blue-500/50 transition-all duration-300 cursor-pointer group flex flex-col justify-between shadow-2xl hover:-translate-y-2"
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
                <div className="text-xs text-slate-500 font-mono">Cliente: {project.client}</div>
                <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-400 text-sm line-clamp-2 leading-relaxed">
                  {project.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* PRICING CALCULATOR SECTION */}
      <section id="calculadora" className="py-28 bg-[#050b14] border-y border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="bg-[#080f1e] rounded-3xl p-8 lg:p-16 border border-white/[0.08] shadow-2xl grid lg:grid-cols-12 gap-12 items-center"
          >
            
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-3">
                <span className="text-xs font-semibold uppercase tracking-widest text-blue-400">Simulador de Investimento</span>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                  Calcule o orçamento do seu site em tempo real
                </h2>
              </div>

              <div className="space-y-4">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400">1. Tipo de Projeto</label>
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
                          ? 'bg-white text-slate-950 font-bold border-white shadow-lg'
                          : 'bg-white/[0.02] border-white/[0.08] text-slate-300 hover:bg-white/[0.05]'
                      }`}
                    >
                      <span className="text-sm">{item.name}</span>
                      <span className="text-xs font-mono">{item.price}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400">2. Recursos Opcionais</label>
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
                          ? 'bg-blue-600/20 border-blue-500 text-white'
                          : 'bg-white/[0.02] border-white/[0.08] text-slate-300 hover:bg-white/[0.05]'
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

            <div className="lg:col-span-5 bg-white/[0.03] p-8 lg:p-10 rounded-3xl border border-white/[0.08] flex flex-col justify-between space-y-8 shadow-xl">
              <div className="space-y-6">
                <h3 className="text-lg font-bold text-white border-b border-white/[0.08] pb-4">Resumo do Investimento</h3>
                
                <div className="space-y-3 text-sm text-slate-300">
                  <div className="flex justify-between">
                    <span>Base ({calcType})</span>
                    <span className="font-mono">{basePrices[calcType]} MZN</span>
                  </div>
                  {calcExtras.seo && <div className="flex justify-between"><span>SEO Avançado</span><span className="font-mono">+1.000 MZN</span></div>}
                  {calcExtras.admin && <div className="flex justify-between"><span>Painel Admin</span><span className="font-mono">+1.500 MZN</span></div>}
                  {calcExtras.payments && <div className="flex justify-between"><span>Pagamentos</span><span className="font-mono">+2.000 MZN</span></div>}
                  {calcExtras.branding && <div className="flex justify-between"><span>Identidade Visual</span><span className="font-mono">+1.500 MZN</span></div>}
                  <div className="flex justify-between pt-2 border-t border-white/[0.08]">
                    <span>Hospedagem & Domínio (1 Ano)</span>
                    <span className="font-mono text-emerald-400 font-bold">Incluído</span>
                  </div>
                </div>
              </div>

              <div className="space-y-6 pt-6 border-t border-white/[0.08]">
                <div>
                  <div className="text-xs text-slate-400 font-medium">Total Estimado</div>
                  <div className="text-4xl font-black text-white tabular-nums tracking-tight mt-1">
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

      {/* FAQ SECTION */}
      <section id="faq" className="py-28 max-w-5xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-xl mx-auto mb-20 space-y-3"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-blue-400">Esclarecimentos</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Perguntas Frequentes
          </h2>
          <p className="text-slate-400 text-sm">Tudo o que precisa de saber antes de iniciar o seu projeto.</p>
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
                className="rounded-2xl bg-white/[0.02] border border-white/[0.06] overflow-hidden transition-all shadow-xl"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 focus:outline-none"
                >
                  <span className="font-bold text-white text-base">{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="px-6 pb-6 text-sm text-slate-400 leading-relaxed border-t border-white/[0.04] pt-4"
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
      <section id="contacto" className="py-28 bg-[#050b14] border-t border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-5 space-y-6"
            >
              <span className="text-xs font-semibold uppercase tracking-widest text-blue-400">Atendimento Nacional</span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Gestores Regionais em Moçambique
              </h2>
              <p className="text-slate-400 text-base leading-relaxed">
                Contacte diretamente o gestor responsável pela sua região para um atendimento rápido e personalizado.
              </p>

              <div className="space-y-4 pt-2">
                <div className="p-6 rounded-3xl bg-white/[0.02] border border-white/[0.08] space-y-3 shadow-xl">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-[11px] font-bold text-blue-400 uppercase tracking-wider">Gestor Principal</div>
                      <h4 className="text-lg font-bold text-white">Sidiq Amido</h4>
                    </div>
                    <span className="text-xs bg-blue-500/10 text-blue-300 px-3 py-1 rounded-full font-medium">Beira (Centro & Norte)</span>
                  </div>
                  <a 
                    href="https://wa.me/258877693240?text=Olá%20Sidiq%20Amido,%20gostaria%20de%20falar%20sobre%20um%20projeto."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition-colors pt-2"
                  >
                    <MessageCircle className="w-4 h-4 fill-current" />
                    <span>WhatsApp: +258 87 769 3240</span>
                  </a>
                </div>

                <div className="p-6 rounded-3xl bg-white/[0.02] border border-white/[0.08] space-y-3 shadow-xl">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-[11px] font-bold text-cyan-400 uppercase tracking-wider">Gestor Regional</div>
                      <h4 className="text-lg font-bold text-white">Ribeiro Seguro</h4>
                    </div>
                    <span className="text-xs bg-cyan-500/10 text-cyan-300 px-3 py-1 rounded-full font-medium">Maputo / Matola (Sul)</span>
                  </div>
                  <a 
                    href="https://wa.me/258848726916?text=Olá%20Ribeiro%20Seguro,%20gostaria%20de%20falar%20sobre%20um%20projeto."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition-colors pt-2"
                  >
                    <MessageCircle className="w-4 h-4 fill-current" />
                    <span>WhatsApp: +258 84 872 6916</span>
                  </a>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-7 bg-white/[0.02] p-8 lg:p-12 rounded-3xl border border-white/[0.08] shadow-2xl"
            >
              <h3 className="text-xl font-bold text-white mb-2">Formulário de Briefing</h3>
              <p className="text-slate-400 text-xs mb-8">Preencha os dados necessários para iniciarmos o seu atendimento.</p>

              {formSubmitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-bold text-white">Mensagem Enviada com Sucesso!</h4>
                  <p className="text-slate-400 text-sm max-w-md mx-auto">
                    O WhatsApp foi aberto com os seus dados. Um dos nossos gestores regionais responderá em breve.
                  </p>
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
                        className="w-full px-4 py-3.5 rounded-xl bg-slate-950 border border-white/[0.08] text-white focus:outline-none focus:border-blue-500 text-sm shadow-inner"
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
                        className="w-full px-4 py-3.5 rounded-xl bg-slate-950 border border-white/[0.08] text-white focus:outline-none focus:border-blue-500 text-sm shadow-inner"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-2">Nome do Negócio *</label>
                      <input 
                        type="text" 
                        required
                        placeholder="Ex: Consultoria MZ"
                        value={formData.businessType}
                        onChange={(e) => setFormData({...formData, businessType: e.target.value})}
                        className="w-full px-4 py-3.5 rounded-xl bg-slate-950 border border-white/[0.08] text-white focus:outline-none focus:border-blue-500 text-sm shadow-inner"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-2">Tipo de Projeto</label>
                      <select 
                        value={formData.projectType}
                        onChange={(e) => setFormData({...formData, projectType: e.target.value})}
                        className="w-full px-4 py-3.5 rounded-xl bg-slate-950 border border-white/[0.08] text-white focus:outline-none focus:border-blue-500 text-sm shadow-inner"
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
                      className="w-full px-4 py-3.5 rounded-xl bg-slate-950 border border-white/[0.08] text-white focus:outline-none focus:border-blue-500 text-sm resize-none shadow-inner"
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
            </motion.div>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#02050b] text-white py-16 border-t border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12 mb-12">
          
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
                <span className="font-extrabold text-sm leading-tight">Ponto Digital</span>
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

        <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-white/[0.05] flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <div>© {new Date().getFullYear()} Platform Digital. Todos os direitos reservados.</div>
          <div className="flex gap-6">
            <button onClick={() => setLegalModal('privacy')} className="hover:text-slate-400 transition-colors">Privacidade</button>
            <button onClick={() => setLegalModal('terms')} className="hover:text-slate-400 transition-colors">Termos</button>
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP BUTTON */}
      <motion.a 
        whileHover={{ scale: 1.15 }}
        whileTap={{ scale: 0.9 }}
        href="https://wa.me/258877693240?text=Olá%20Platform%20Digital,%20gostaria%20de%20falar%20sobre%20um%20site."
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
          <div className="bg-slate-900 rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl border border-white/[0.08] p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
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
                  <p>A <strong>Platform Digital (Ponto Digital)</strong> respeita a sua privacidade e cumpre rigorosamente as normativas de proteção de dados.</p>
                  <h4 className="font-bold text-white mt-4">1. Recolha de Dados</h4>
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

            <div className="pt-4 border-t border-white/[0.08] flex justify-end">
              <button 
                onClick={() => setLegalModal(null)}
                className="px-6 py-2 bg-white text-slate-950 font-semibold rounded-xl text-sm"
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
          <div className="bg-slate-900 rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-white/[0.08]">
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
                <div className="text-xs font-bold text-blue-400 uppercase tracking-wider mb-1">{selectedProject.categoryName} • {selectedProject.client}</div>
                <h3 className="text-2xl font-bold text-white">{selectedProject.title}</h3>
                <p className="text-slate-400 text-sm mt-2">{selectedProject.description}</p>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center gap-3">
                <TrendingUp className="w-5 h-5 text-emerald-400 shrink-0" />
                <div>
                  <div className="text-xs text-slate-400 uppercase">Resultado Comprovado</div>
                  <div className="text-base font-bold text-white">{selectedProject.results}</div>
                </div>
              </div>

              <div className="flex gap-4 pt-4 border-t border-white/[0.08]">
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
                  className="px-6 py-3 bg-white/[0.05] hover:bg-white/[0.1] text-slate-300 rounded-xl font-semibold text-sm transition-colors"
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
