import React, { useState } from 'react';
import { Artwork, MainView } from '../types';
import { GlassCard } from '../components/GlassCard';
import {
  Sparkles,
  ShoppingBag,
  ArrowRightLeft,
  Tag,
  ShieldCheck,
  Search,
  Filter,
  Eye,
  CheckCircle,
  ArrowRight,
  TrendingUp,
  Award,
  Layers
} from 'lucide-react';

interface LandingPageProps {
  artworks: Artwork[];
  setCurrentView: (view: MainView) => void;
  onSelectArtwork: (artwork: Artwork) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  artworks,
  setCurrentView,
  onSelectArtwork
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStyle, setSelectedStyle] = useState<string>('todos');

  const stylesList = ['todos', 'Abstrato', 'Impressionismo', 'Surrealismo', 'Modernismo', 'Contemporâneo'];

  const filteredArtworks = artworks.filter((art) => {
    const matchesSearch =
      art.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      art.artist.toLowerCase().includes(searchTerm.toLowerCase()) ||
      art.technique.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStyle = selectedStyle === 'todos' || art.style === selectedStyle;
    return matchesSearch && matchesStyle && art.status === 'approved';
  });

  return (
    <div className="space-y-20 pb-16">
      {/* Hero Section */}
      <section className="relative pt-8 md:pt-16 px-4 max-w-7xl mx-auto">
        {/* Background ambient glowing spheres */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-amber-500/20 via-emerald-500/20 to-blue-600/20 rounded-full blur-3xl pointer-events-none -z-10 animate-pulse" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Text */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel-light border border-amber-400/30 text-amber-300 text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-4 h-4 text-amber-400 animate-spin" />
              Plataforma Exclusiva de Troca & Venda de Quadros
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1]">
              Onde obras de arte encontram{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-emerald-400 to-blue-400">
                novos olhares
              </span>{' '}
              e colecionadores.
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              O Quadrex une a sofisticação da arte fina ao design Glassmorphism. Negocie, venda ou troque quadros valiosos com curadoria certificada e transparência total.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={() => setCurrentView('login')}
                className="glass-btn-primary w-full sm:w-auto px-8 py-4 rounded-2xl text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-3 group shadow-xl"
              >
                <span>Explorar Marketplace</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => {
                  const el = document.getElementById('como-funciona');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="glass-card w-full sm:w-auto px-7 py-4 rounded-2xl text-sm font-semibold text-slate-200 hover:text-white flex items-center justify-center gap-2"
              >
                Como Funciona
              </button>
            </div>

            {/* Quick Metrics Badge */}
            <div className="pt-8 grid grid-cols-3 gap-4 border-t border-white/10 max-w-lg mx-auto lg:mx-0">
              <div>
                <p className="text-2xl sm:text-3xl font-black text-amber-400">+250</p>
                <p className="text-xs text-slate-400">Obras Curadas</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-black text-emerald-400">R$ 1.2M</p>
                <p className="text-xs text-slate-400">Volume de Trocas</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-black text-blue-400">100%</p>
                <p className="text-xs text-slate-400">Autenticidade</p>
              </div>
            </div>
          </div>

          {/* Floating Glass Showcase Art Frame */}
          <div className="lg:col-span-5 relative flex justify-center">
            {/* Background Decorative Glass Frame */}
            <div className="relative w-full max-w-md aspect-[4/5] glass-panel rounded-3xl p-4 border border-white/20 shadow-2xl overflow-hidden group hover:scale-[1.02] transition-transform duration-500">
              <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-inner">
                <img
                  src="https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&q=80&w=1000"
                  alt="Quadro em destaque"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-80" />
                
                {/* Overlay Glass Card details inside frame */}
                <div className="absolute bottom-4 left-4 right-4 glass-panel p-4 rounded-2xl border border-white/20 backdrop-blur-xl space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-amber-400/20 text-amber-300 border border-amber-400/30">
                      Obra em Destaque
                    </span>
                    <span className="text-xs font-mono font-bold text-emerald-400">R$ 8.500</span>
                  </div>
                  <h3 className="text-base font-bold text-white leading-tight">Harmonia Esmeralda e Ouro</h3>
                  <p className="text-xs text-slate-300">Sérgio Camargo — Óleo e folha de ouro</p>
                </div>
              </div>

              {/* Floating Glass Floating Badges */}
              <div className="absolute -top-3 -right-3 glass-panel px-3 py-2 rounded-xl border border-white/30 text-xs font-bold text-amber-300 flex items-center gap-1.5 shadow-xl animate-bounce">
                <Award className="w-4 h-4 text-amber-400" />
                Certificado Digital
              </div>

              <div className="absolute -bottom-3 -left-3 glass-panel px-3 py-2 rounded-xl border border-white/30 text-xs font-semibold text-emerald-300 flex items-center gap-1.5 shadow-xl">
                <ArrowRightLeft className="w-4 h-4 text-emerald-400" />
                Disponível para Troca
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Como Funciona Section */}
      <section id="como-funciona" className="max-w-7xl mx-auto px-4 pt-12">
        <div className="text-center space-y-3 mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
            Processo Transparente
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Como funciona o Quadrex
          </h2>
          <p className="text-slate-400 text-sm max-w-xl mx-auto">
            Uma experiência fluida e segura baseada em 3 pilares para quem ama colecionar obras de arte.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <GlassCard glowColor="amber" className="space-y-4 relative overflow-hidden group">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-slate-950 font-bold shadow-lg shadow-amber-500/20 group-hover:scale-110 transition-transform">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">1. Comprar Quadros</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Explore o catálogo curado de quadros originais. Adquira diretamente de outros colecionadores com pagamento protegido e garantia de autenticidade.
            </p>
            <div className="pt-2 text-xs font-semibold text-amber-300 flex items-center gap-1">
              Saiba mais sobre compras <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </GlassCard>

          <GlassCard glowColor="emerald" className="space-y-4 relative overflow-hidden group">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-slate-950 font-bold shadow-lg shadow-emerald-500/20 group-hover:scale-110 transition-transform">
              <Tag className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">2. Vender Coleção</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Cadastre suas obras com fotos, dimensões, artista e técnica. Defina o preço desejado ou indique interesse em propostas de troca por outras telas.
            </p>
            <div className="pt-2 text-xs font-semibold text-emerald-300 flex items-center gap-1">
              Publicar um anúncio <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </GlassCard>

          <GlassCard glowColor="blue" className="space-y-4 relative overflow-hidden group">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-bold shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform">
              <ArrowRightLeft className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">3. Propor Trocas</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Ofereça uma ou mais obras da sua galeria em troca de um quadro do catálogo. Adicione ou receba a diferença de valor em dinheiro com facilidade.
            </p>
            <div className="pt-2 text-xs font-semibold text-blue-300 flex items-center gap-1">
              Simular negociação <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </GlassCard>
        </div>
      </section>

      {/* Featured Artworks Gallery */}
      <section className="max-w-7xl mx-auto px-4 pt-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
              Galeria de Obras
            </span>
            <h2 className="text-3xl font-black text-white tracking-tight mt-1">
              Quadros em Destaque
            </h2>
          </div>

          {/* Search & Style Filter */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Buscar por artista, obra ou técnica..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="glass-input pl-10 pr-4 py-2 text-xs rounded-xl text-white w-full"
              />
            </div>

            <div className="flex items-center gap-1 bg-slate-900/60 p-1 rounded-xl border border-white/10 overflow-x-auto max-w-full">
              {stylesList.map((style) => (
                <button
                  key={style}
                  onClick={() => setSelectedStyle(style)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
                    selectedStyle === style
                      ? 'bg-amber-400 text-slate-950 font-bold shadow'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {style === 'todos' ? 'Todos os Estilos' : style}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredArtworks.map((art) => (
            <GlassCard
              key={art.id}
              onClick={() => onSelectArtwork(art)}
              hoverable
              className="group flex flex-col justify-between overflow-hidden p-0 rounded-2xl border border-white/15"
            >
              {/* Artwork Image Container */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900">
                <img
                  src={art.imageUrl}
                  alt={art.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60" />

                {/* Badge Type */}
                <div className="absolute top-3 left-3 flex gap-1">
                  {art.type === 'trade' && (
                    <span className="px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase bg-blue-500/80 text-white backdrop-blur-md border border-white/20">
                      Troca
                    </span>
                  )}
                  {art.type === 'sale' && (
                    <span className="px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase bg-emerald-500/80 text-white backdrop-blur-md border border-white/20">
                      Venda
                    </span>
                  )}
                  {art.type === 'both' && (
                    <span className="px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase bg-gradient-to-r from-amber-500 to-emerald-500 text-slate-950 backdrop-blur-md border border-white/20">
                      Venda / Troca
                    </span>
                  )}
                </div>

                <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="glass-panel p-2 rounded-xl text-white">
                    <Eye className="w-4 h-4 text-amber-300" />
                  </div>
                </div>
              </div>

              {/* Artwork Content */}
              <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                    <span>{art.style}</span>
                    <span>{art.dimensions}</span>
                  </div>

                  <h3 className="text-base font-bold text-white line-clamp-1 group-hover:text-amber-300 transition-colors">
                    {art.title}
                  </h3>
                  <p className="text-xs text-slate-300 mt-0.5">{art.artist}</p>
                  <p className="text-[11px] text-slate-400 italic mt-1">{art.technique}</p>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] uppercase text-slate-400 font-medium">Preço de Referência</p>
                    <p className="text-base font-black text-amber-400 font-mono">
                      R$ {art.price.toLocaleString('pt-BR')}
                    </p>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectArtwork(art);
                    }}
                    className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-white/10 hover:bg-amber-400 hover:text-slate-950 text-white border border-white/15 transition-all"
                  >
                    Ver Quadro
                  </button>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Call To Action Banner */}
      <section className="max-w-7xl mx-auto px-4 pt-8">
        <GlassCard glowColor="amber" className="p-8 sm:p-12 relative overflow-hidden bg-gradient-to-r from-slate-950 via-emerald-950/40 to-slate-950 border border-white/20">
          <div className="relative z-10 max-w-2xl space-y-4">
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              Possui quadros valiosos na sua coleção?
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              Junte-se à comunidade de colecionadores do Quadrex. Cadastre seus quadros gratuitamente e receba propostas de troca ou ofertas diretas de compra.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                onClick={() => setCurrentView('login')}
                className="glass-btn-primary px-8 py-3.5 rounded-2xl text-xs font-bold uppercase tracking-wider shadow-lg"
              >
                Cadastrar Minha Coleção
              </button>
            </div>
          </div>
        </GlassCard>
      </section>
    </div>
  );
};
