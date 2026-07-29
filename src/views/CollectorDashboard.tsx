import React, { useState } from 'react';
import { User, Artwork, TradeProposal, CollectorTab, MainView } from '../types';
import { GlassCard } from '../components/GlassCard';
import {
  Compass,
  Tag,
  Palette,
  ArrowRightLeft,
  Plus,
  Search,
  Filter,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  Eye,
  ShoppingBag,
  Clock,
  Sparkles,
  FileText,
  DollarSign,
  Maximize2,
  Image as ImageIcon,
  Send,
  AlertCircle,
  Layers,
  Heart
} from 'lucide-react';

interface CollectorDashboardProps {
  currentUser: User;
  artworks: Artwork[];
  tradeProposals: TradeProposal[];
  onAddArtwork: (artwork: Artwork) => void;
  onCreateTradeProposal: (proposal: TradeProposal) => void;
  onAcceptTradeProposal: (id: string) => void;
  onRejectTradeProposal: (id: string) => void;
  onBuyArtwork: (artworkId: string) => void;
  setCurrentView: (view: MainView) => void;
  onShowToast: (title: string, description?: string, type?: 'success' | 'error' | 'info') => void;
}

export const CollectorDashboard: React.FC<CollectorDashboardProps> = ({
  currentUser,
  artworks,
  tradeProposals,
  onAddArtwork,
  onCreateTradeProposal,
  onAcceptTradeProposal,
  onRejectTradeProposal,
  onBuyArtwork,
  setCurrentView,
  onShowToast
}) => {
  const [activeTab, setActiveTab] = useState<CollectorTab>('marketplace');
  
  // Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [styleFilter, setStyleFilter] = useState('todos');
  const [typeFilter, setTypeFilter] = useState<'all' | 'sale' | 'trade'>('all');

  // Modals state
  const [selectedArtwork, setSelectedArtwork] = useState<Artwork | null>(null);
  const [isBuyModalOpen, setIsBuyModalOpen] = useState(false);
  const [isTradeModalOpen, setIsTradeModalOpen] = useState(false);
  const [isNewListingModalOpen, setIsNewListingModalOpen] = useState(false);

  // Trade proposal form state
  const [offeredArtworkId, setOfferedArtworkId] = useState('');
  const [cashDifference, setCashDifference] = useState(0);
  const [tradeMessage, setTradeMessage] = useState('');

  // New Listing form state
  const [newTitle, setNewTitle] = useState('');
  const [newArtist, setNewArtist] = useState('');
  const [newTechnique, setNewTechnique] = useState('Óleo sobre tela');
  const [newStyle, setNewStyle] = useState('Abstrato');
  const [newDimensions, setNewDimensions] = useState('100 x 80 cm');
  const [newYear, setNewYear] = useState(2024);
  const [newPrice, setNewPrice] = useState(5000);
  const [newListingType, setNewListingType] = useState<'sale' | 'trade' | 'both'>('both');
  const [newImageUrl, setNewImageUrl] = useState('');
  const [newDescription, setNewDescription] = useState('');

  // Presets for new listing artwork image selection
  const imagePresets = [
    'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&q=80&w=1000',
    'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&q=80&w=1000',
    'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&q=80&w=1000',
    'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=1000',
    'https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?auto=format&fit=crop&q=80&w=1000',
    'https://images.unsplash.com/photo-1549887534-1541e9326642?auto=format&fit=crop&q=80&w=1000'
  ];

  // Filtered lists
  const approvedMarketplaceArtworks = artworks.filter((art) => {
    const isApproved = art.status === 'approved';
    const matchesSearch =
      art.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      art.artist.toLowerCase().includes(searchTerm.toLowerCase()) ||
      art.technique.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStyle = styleFilter === 'todos' || art.style === styleFilter;
    const matchesType =
      typeFilter === 'all' ||
      (typeFilter === 'sale' && (art.type === 'sale' || art.type === 'both')) ||
      (typeFilter === 'trade' && (art.type === 'trade' || art.type === 'both'));
    return isApproved && matchesSearch && matchesStyle && matchesType;
  });

  const myListedArtworks = artworks.filter((art) => art.ownerId === currentUser.id);
  const myCollection = artworks.filter(
    (art) => art.ownerId === currentUser.id && (art.status === 'approved' || art.status === 'traded')
  );

  const myProposals = tradeProposals.filter(
    (p) => p.proposerId === currentUser.id || p.receiverId === currentUser.id
  );

  const handleCreateListingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newArtist || !newPrice) {
      onShowToast('Campos Incompletos', 'Preencha o título, o artista e o valor do quadro.', 'error');
      return;
    }

    const newArt: Artwork = {
      id: `art_${Date.now()}`,
      title: newTitle,
      artist: newArtist,
      technique: newTechnique,
      style: newStyle,
      dimensions: newDimensions,
      year: newYear,
      price: Number(newPrice),
      type: newListingType,
      imageUrl: newImageUrl || imagePresets[Math.floor(Math.random() * imagePresets.length)],
      ownerId: currentUser.id,
      ownerName: currentUser.name,
      ownerAvatar: currentUser.avatar,
      status: 'pending', // Requires admin approval
      featured: false,
      description: newDescription || 'Obra cadastrada pelo colecionador na comunidade Quadrex.',
      createdAt: new Date().toISOString().split('T')[0],
      certificateId: `QDX-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`
    };

    onAddArtwork(newArt);
    setIsNewListingModalOpen(false);
    onShowToast(
      'Anúncio Enviado para Curadoria!',
      'Seu quadro foi cadastrado e passará pela moderação do administrador antes de ir ao marketplace.',
      'success'
    );

    // Reset form
    setNewTitle('');
    setNewArtist('');
    setNewPrice(5000);
    setNewImageUrl('');
    setNewDescription('');
  };

  const handleSendTradeProposalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedArtwork || !offeredArtworkId) {
      onShowToast('Selecione um Quadro', 'Escolha qual obra da sua coleção deseja oferecer.', 'error');
      return;
    }

    const offeredArt = artworks.find((a) => a.id === offeredArtworkId);
    if (!offeredArt) return;

    const newProposal: TradeProposal = {
      id: `trp_${Date.now()}`,
      artworkOfferedId: offeredArt.id,
      artworkOfferedTitle: offeredArt.title,
      artworkOfferedImage: offeredArt.imageUrl,
      artworkTargetId: selectedArtwork.id,
      artworkTargetTitle: selectedArtwork.title,
      artworkTargetImage: selectedArtwork.imageUrl,
      proposerId: currentUser.id,
      proposerName: currentUser.name,
      proposerAvatar: currentUser.avatar,
      receiverId: selectedArtwork.ownerId,
      receiverName: selectedArtwork.ownerName,
      cashDifference: Number(cashDifference),
      status: 'pending',
      createdAt: new Date().toISOString().split('T')[0],
      message: tradeMessage || 'Tenho interesse em trocar este quadro com você!'
    };

    onCreateTradeProposal(newProposal);
    setIsTradeModalOpen(false);
    onShowToast(
      'Proposta de Troca Enviada!',
      `Sua proposta foi entregue a ${selectedArtwork.ownerName}.`,
      'success'
    );
  };

  const handleConfirmPurchase = () => {
    if (!selectedArtwork) return;
    onBuyArtwork(selectedArtwork.id);
    setIsBuyModalOpen(false);
    onShowToast(
      'Compra Concluída!',
      `Você adquiriu o quadro "${selectedArtwork.title}". O certificado e a obra já foram adicionados à sua coleção.`,
      'success'
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* Top Banner Header with User & Admin Access Button */}
      <GlassCard variant="panel" className="relative overflow-hidden p-6 md:p-8 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="flex items-center gap-4">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-16 h-16 rounded-2xl object-cover ring-2 ring-amber-400/50 shadow-xl"
            />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-black text-white">Olá, {currentUser.name}</h1>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-400/20 text-amber-300 border border-amber-400/30">
                  {currentUser.role}
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-0.5">
                Membro desde {currentUser.memberSince} • {currentUser.location}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setIsNewListingModalOpen(true)}
              className="glass-btn-primary px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-lg"
            >
              <Plus className="w-4 h-4" />
              <span>Anunciar Novo Quadro</span>
            </button>

            {/* REQUIREMENT: Button for Admin Panel ONLY IF LOGGED IN USER IS ADMIN */}
            {currentUser.role === 'admin' && (
              <button
                onClick={() => setCurrentView('admin')}
                className="bg-gradient-to-r from-emerald-500 to-blue-600 hover:from-emerald-400 hover:to-blue-500 text-slate-950 font-bold px-5 py-2.5 rounded-xl text-xs uppercase tracking-wider flex items-center gap-2 shadow-xl border border-white/20"
              >
                <ShieldCheck className="w-4 h-4 text-amber-300" />
                <span>Painel Administrativo</span>
              </button>
            )}
          </div>
        </div>

        {/* Resumo Stats Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 mt-6 border-t border-white/10">
          <div className="glass-panel-light p-3.5 rounded-xl">
            <p className="text-[11px] font-medium text-slate-400">Quadros na Coleção</p>
            <p className="text-2xl font-black text-amber-400 mt-0.5">{myCollection.length}</p>
          </div>
          <div className="glass-panel-light p-3.5 rounded-xl">
            <p className="text-[11px] font-medium text-slate-400">Meus Anúncios Ativos</p>
            <p className="text-2xl font-black text-emerald-400 mt-0.5">{myListedArtworks.length}</p>
          </div>
          <div className="glass-panel-light p-3.5 rounded-xl">
            <p className="text-[11px] font-medium text-slate-400">Propostas de Troca</p>
            <p className="text-2xl font-black text-blue-400 mt-0.5">{myProposals.length}</p>
          </div>
          <div className="glass-panel-light p-3.5 rounded-xl">
            <p className="text-[11px] font-medium text-slate-400">Trocas Realizadas</p>
            <p className="text-2xl font-black text-purple-400 mt-0.5">{currentUser.totalTrades}</p>
          </div>
        </div>
      </GlassCard>

      {/* Tabs Navigation */}
      <div className="flex bg-slate-950/80 p-1.5 rounded-2xl border border-white/15 overflow-x-auto">
        <button
          onClick={() => setActiveTab('marketplace')}
          className={`flex-1 min-w-[140px] py-3 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
            activeTab === 'marketplace'
              ? 'bg-amber-400 text-slate-950 shadow-md'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Compass className="w-4 h-4" />
          Marketplace de Quadros
        </button>

        <button
          onClick={() => setActiveTab('my_listings')}
          className={`flex-1 min-w-[140px] py-3 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
            activeTab === 'my_listings'
              ? 'bg-amber-400 text-slate-950 shadow-md'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Tag className="w-4 h-4" />
          Meus Anúncios ({myListedArtworks.length})
        </button>

        <button
          onClick={() => setActiveTab('my_collection')}
          className={`flex-1 min-w-[140px] py-3 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
            activeTab === 'my_collection'
              ? 'bg-amber-400 text-slate-950 shadow-md'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Palette className="w-4 h-4" />
          Minha Coleção ({myCollection.length})
        </button>

        <button
          onClick={() => setActiveTab('trade_proposals')}
          className={`flex-1 min-w-[140px] py-3 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 relative ${
            activeTab === 'trade_proposals'
              ? 'bg-amber-400 text-slate-950 shadow-md'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <ArrowRightLeft className="w-4 h-4" />
          Propostas de Troca
          {myProposals.filter((p) => p.status === 'pending').length > 0 && (
            <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
          )}
        </button>
      </div>

      {/* TAB 1: MARKETPLACE */}
      {activeTab === 'marketplace' && (
        <div className="space-y-6">
          {/* Filters Bar */}
          <div className="glass-panel p-4 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4 border-white/15">
            <div className="relative flex-1 w-full">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Buscar por obra, artista, técnica..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="glass-input pl-10 pr-4 py-2.5 text-xs rounded-xl text-white w-full"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
              <select
                value={styleFilter}
                onChange={(e) => setStyleFilter(e.target.value)}
                className="glass-input px-3 py-2.5 text-xs rounded-xl text-white bg-slate-950"
              >
                <option value="todos">Todos os Estilos</option>
                <option value="Abstrato">Abstrato</option>
                <option value="Impressionismo">Impressionismo</option>
                <option value="Surrealismo">Surrealismo</option>
                <option value="Modernismo">Modernismo</option>
                <option value="Contemporâneo">Contemporâneo</option>
              </select>

              <div className="flex bg-slate-950 p-1 rounded-xl border border-white/10 text-xs">
                <button
                  onClick={() => setTypeFilter('all')}
                  className={`px-3 py-1.5 rounded-lg transition-all ${
                    typeFilter === 'all' ? 'bg-amber-400 text-slate-950 font-bold' : 'text-slate-400'
                  }`}
                >
                  Todos
                </button>
                <button
                  onClick={() => setTypeFilter('sale')}
                  className={`px-3 py-1.5 rounded-lg transition-all ${
                    typeFilter === 'sale' ? 'bg-amber-400 text-slate-950 font-bold' : 'text-slate-400'
                  }`}
                >
                  Venda
                </button>
                <button
                  onClick={() => setTypeFilter('trade')}
                  className={`px-3 py-1.5 rounded-lg transition-all ${
                    typeFilter === 'trade' ? 'bg-amber-400 text-slate-950 font-bold' : 'text-slate-400'
                  }`}
                >
                  Troca
                </button>
              </div>
            </div>
          </div>

          {/* Grid of Artworks */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {approvedMarketplaceArtworks.map((art) => (
              <GlassCard
                key={art.id}
                className="group flex flex-col justify-between overflow-hidden p-0 rounded-2xl border border-white/15"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900">
                  <img
                    src={art.imageUrl}
                    alt={art.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60" />

                  <div className="absolute top-3 left-3">
                    {art.type === 'trade' && (
                      <span className="px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase bg-blue-500/90 text-white backdrop-blur-md">
                        Disponível p/ Troca
                      </span>
                    )}
                    {art.type === 'sale' && (
                      <span className="px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase bg-emerald-500/90 text-white backdrop-blur-md">
                        Apenas Venda
                      </span>
                    )}
                    {art.type === 'both' && (
                      <span className="px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase bg-gradient-to-r from-amber-400 to-emerald-400 text-slate-950 font-extrabold backdrop-blur-md">
                        Venda ou Troca
                      </span>
                    )}
                  </div>

                  <div className="absolute bottom-3 left-3 flex items-center gap-2">
                    <img
                      src={art.ownerAvatar}
                      alt={art.ownerName}
                      className="w-6 h-6 rounded-full object-cover ring-1 ring-white/50"
                    />
                    <span className="text-[11px] text-slate-200 font-medium truncate max-w-[120px]">
                      {art.ownerName}
                    </span>
                  </div>
                </div>

                <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-[11px] text-slate-400">
                      <span>{art.style}</span>
                      <span>{art.dimensions}</span>
                    </div>

                    <h3 className="text-base font-bold text-white mt-0.5 line-clamp-1">{art.title}</h3>
                    <p className="text-xs text-slate-300">{art.artist}</p>
                    <p className="text-[11px] text-slate-400 italic mt-0.5">{art.technique}</p>
                  </div>

                  <div className="pt-3 border-t border-white/10 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-slate-400 font-medium">Valor Estimado</span>
                      <span className="text-base font-black text-amber-400 font-mono">
                        R$ {art.price.toLocaleString('pt-BR')}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      {(art.type === 'sale' || art.type === 'both') && art.ownerId !== currentUser.id && (
                        <button
                          onClick={() => {
                            setSelectedArtwork(art);
                            setIsBuyModalOpen(true);
                          }}
                          className="w-full py-2 rounded-xl text-xs font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 transition-all flex items-center justify-center gap-1 shadow"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          Comprar
                        </button>
                      )}

                      {(art.type === 'trade' || art.type === 'both') && art.ownerId !== currentUser.id && (
                        <button
                          onClick={() => {
                            setSelectedArtwork(art);
                            setIsTradeModalOpen(true);
                          }}
                          className="w-full py-2 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 transition-all flex items-center justify-center gap-1 shadow"
                        >
                          <ArrowRightLeft className="w-3.5 h-3.5" />
                          Propor Troca
                        </button>
                      )}

                      {art.ownerId === currentUser.id && (
                        <div className="col-span-2 text-center py-1.5 text-xs text-amber-300 bg-amber-400/10 rounded-xl font-semibold border border-amber-400/20">
                          Sua Propriedade
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: MEUS ANÚNCIOS */}
      {activeTab === 'my_listings' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white">Seus Anúncios Publicados</h2>
            <button
              onClick={() => setIsNewListingModalOpen(true)}
              className="glass-btn-primary px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Criar Novo Anúncio
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {myListedArtworks.map((art) => (
              <GlassCard key={art.id} className="p-4 space-y-3">
                <div className="flex gap-4">
                  <img
                    src={art.imageUrl}
                    alt={art.title}
                    className="w-24 h-24 rounded-xl object-cover ring-1 ring-white/20"
                  />
                  <div className="space-y-1 flex-1">
                    <div className="flex items-center justify-between">
                      <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                        art.status === 'approved' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'
                      }`}>
                        {art.status === 'approved' ? 'Aprovado' : 'Aguardando Curadoria'}
                      </span>
                    </div>

                    <h3 className="text-sm font-bold text-white leading-tight">{art.title}</h3>
                    <p className="text-xs text-slate-300">{art.artist}</p>
                    <p className="text-xs font-mono font-black text-amber-400">R$ {art.price.toLocaleString('pt-BR')}</p>
                  </div>
                </div>

                <p className="text-xs text-slate-400 line-clamp-2">{art.description}</p>
                <div className="pt-2 border-t border-white/10 text-[11px] text-slate-400 flex justify-between">
                  <span>Certificado: {art.certificateId}</span>
                  <span>{art.createdAt}</span>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: MINHA COLEÇÃO */}
      {activeTab === 'my_collection' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white">Minha Galeria & Certificados</h2>
            <span className="text-xs text-slate-400">{myCollection.length} obras registradas</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {myCollection.map((art) => (
              <GlassCard key={art.id} glowColor="amber" className="p-5 space-y-4">
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden">
                  <img src={art.imageUrl} alt={art.title} className="w-full h-full object-cover" />
                  <div className="absolute bottom-2 right-2 glass-panel px-2.5 py-1 rounded-lg text-[10px] font-bold text-amber-300 border border-white/20">
                    Autêntico Certificado
                  </div>
                </div>

                <div className="space-y-1">
                  <h3 className="text-base font-bold text-white">{art.title}</h3>
                  <p className="text-xs text-slate-300">{art.artist} ({art.year})</p>
                  <p className="text-xs text-slate-400">{art.technique} — {art.dimensions}</p>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                  <span className="text-slate-400">ID de Posse:</span>
                  <span className="font-mono text-emerald-400 font-bold">{art.certificateId}</span>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: PROPOSTAS DE TROCA */}
      {activeTab === 'trade_proposals' && (
        <div className="space-y-6">
          <h2 className="text-xl font-bold text-white">Gerenciador de Propostas de Troca</h2>

          <div className="space-y-4">
            {myProposals.map((prop) => {
              const isProposer = prop.proposerId === currentUser.id;

              return (
                <GlassCard key={prop.id} className="p-6 space-y-4 border-white/20">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-400/30 flex items-center justify-center text-blue-400 font-bold">
                        <ArrowRightLeft className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-white">
                          {isProposer ? `Sua Proposta para ${prop.receiverName}` : `Proposta Recebida de ${prop.proposerName}`}
                        </h3>
                        <p className="text-xs text-slate-400">{prop.createdAt}</p>
                      </div>
                    </div>

                    <span className={`px-3 py-1 rounded-xl text-xs font-bold uppercase tracking-wider ${
                      prop.status === 'accepted'
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                        : prop.status === 'rejected'
                        ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                        : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                    }`}>
                      {prop.status === 'accepted' ? 'Aceita' : prop.status === 'rejected' ? 'Recusada' : 'Pendente'}
                    </span>
                  </div>

                  {/* Visual Art Exchange Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-950/60 p-4 rounded-2xl border border-white/10">
                    <div className="flex items-center gap-3">
                      <img src={prop.artworkOfferedImage} alt="" className="w-16 h-16 rounded-xl object-cover" />
                      <div>
                        <p className="text-[10px] text-amber-400 font-bold uppercase">Obra Oferecida</p>
                        <p className="text-xs font-bold text-white">{prop.artworkOfferedTitle}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <img src={prop.artworkTargetImage} alt="" className="w-16 h-16 rounded-xl object-cover" />
                      <div>
                        <p className="text-[10px] text-emerald-400 font-bold uppercase">Obra Desejada</p>
                        <p className="text-xs font-bold text-white">{prop.artworkTargetTitle}</p>
                      </div>
                    </div>
                  </div>

                  {prop.cashDifference !== 0 && (
                    <div className="text-xs font-mono font-bold text-amber-300">
                      Diferença em Dinheiro: R$ {Math.abs(prop.cashDifference).toLocaleString('pt-BR')} (
                      {prop.cashDifference > 0 ? 'Oferecido pelo proponente' : 'A ser pago pelo recebedor'})
                    </div>
                  )}

                  <p className="text-xs text-slate-300 italic bg-white/5 p-3 rounded-xl">"{prop.message}"</p>

                  {!isProposer && prop.status === 'pending' && (
                    <div className="flex items-center gap-3 pt-2">
                      <button
                        onClick={() => {
                          onAcceptTradeProposal(prop.id);
                          onShowToast('Troca Aceita!', 'A troca foi confirmada com sucesso.', 'success');
                        }}
                        className="flex-1 py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-bold text-xs flex items-center justify-center gap-2"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        Aceitar Proposta de Troca
                      </button>

                      <button
                        onClick={() => {
                          onRejectTradeProposal(prop.id);
                          onShowToast('Proposta Recusada', 'A proposta foi recusada.', 'info');
                        }}
                        className="py-2.5 px-4 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 font-bold text-xs flex items-center justify-center gap-2 border border-rose-500/30"
                      >
                        <XCircle className="w-4 h-4" />
                        Recusar
                      </button>
                    </div>
                  )}
                </GlassCard>
              );
            })}
          </div>
        </div>
      )}

      {/* MODAL: COMPRAR QUADRO */}
      {isBuyModalOpen && selectedArtwork && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <GlassCard variant="panel" className="max-w-lg w-full space-y-6 relative border-amber-400/30">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-amber-400" />
                Aquisição de Quadro
              </h3>
              <button
                onClick={() => setIsBuyModalOpen(false)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="flex gap-4 items-center bg-slate-950/60 p-3 rounded-2xl border border-white/10">
              <img src={selectedArtwork.imageUrl} alt="" className="w-20 h-20 rounded-xl object-cover" />
              <div>
                <h4 className="text-sm font-bold text-white">{selectedArtwork.title}</h4>
                <p className="text-xs text-slate-300">{selectedArtwork.artist}</p>
                <p className="text-xs text-emerald-400 font-mono font-bold mt-1">
                  R$ {selectedArtwork.price.toLocaleString('pt-BR')}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-xs font-semibold text-slate-300">Forma de Pagamento Protegido</label>
              <div className="grid grid-cols-2 gap-2">
                <button className="p-3 rounded-xl bg-amber-400/20 border border-amber-400 text-amber-300 text-xs font-bold flex items-center gap-2 justify-center">
                  <ZapIcon /> Pix Instantâneo
                </button>
                <button className="p-3 rounded-xl bg-slate-900/60 border border-white/10 text-slate-300 text-xs font-medium flex items-center gap-2 justify-center hover:bg-white/10">
                  Cartão em até 12x
                </button>
              </div>
            </div>

            <button
              onClick={handleConfirmPurchase}
              className="glass-btn-primary w-full py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider"
            >
              Confirmar Pagamento R$ {selectedArtwork.price.toLocaleString('pt-BR')}
            </button>
          </GlassCard>
        </div>
      )}

      {/* MODAL: PROPOR TROCA */}
      {isTradeModalOpen && selectedArtwork && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <GlassCard variant="panel" className="max-w-lg w-full space-y-6 relative border-blue-400/30">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <ArrowRightLeft className="w-5 h-5 text-blue-400" />
                Propor Troca de Quadro
              </h3>
              <button
                onClick={() => setIsTradeModalOpen(false)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSendTradeProposalSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-2">
                  Escolha qual quadro da sua coleção oferecer em troca:
                </label>
                <select
                  value={offeredArtworkId}
                  onChange={(e) => setOfferedArtworkId(e.target.value)}
                  className="glass-input p-3 text-xs rounded-xl w-full text-white bg-slate-950"
                  required
                >
                  <option value="">-- Selecione uma obra da sua coleção --</option>
                  {myCollection.map((art) => (
                    <option key={art.id} value={art.id}>
                      {art.title} (Avaliada em R$ {art.price.toLocaleString('pt-BR')})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Diferença em Dinheiro (opcional em R$):
                </label>
                <input
                  type="number"
                  placeholder="Ex: 1000 (você paga a mais) ou -500 (você pede volta)"
                  value={cashDifference}
                  onChange={(e) => setCashDifference(Number(e.target.value))}
                  className="glass-input p-2.5 text-xs rounded-xl w-full text-white"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Mensagem para o Colecionador:
                </label>
                <textarea
                  rows={3}
                  placeholder="Descreva detalhes da sua proposta de troca..."
                  value={tradeMessage}
                  onChange={(e) => setTradeMessage(e.target.value)}
                  className="glass-input p-2.5 text-xs rounded-xl w-full text-white"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider text-slate-950 bg-gradient-to-r from-blue-400 via-emerald-400 to-amber-400 hover:brightness-110 shadow-lg"
              >
                Enviar Proposta Oficial
              </button>
            </form>
          </GlassCard>
        </div>
      )}

      {/* MODAL: NOVO ANÚNCIO */}
      {isNewListingModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
          <GlassCard variant="panel" className="max-w-xl w-full space-y-6 my-8 relative border-emerald-400/30">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Plus className="w-5 h-5 text-emerald-400" />
                Cadastrar Quadro no Marketplace
              </h3>
              <button
                onClick={() => setIsNewListingModalOpen(false)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateListingSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Título da Obra *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Abstração em Azul Safira"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="glass-input p-2.5 text-xs rounded-xl w-full text-white"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Nome do Artista *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Tarsila do Amaral"
                    value={newArtist}
                    onChange={(e) => setNewArtist(e.target.value)}
                    className="glass-input p-2.5 text-xs rounded-xl w-full text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Técnica *</label>
                  <select
                    value={newTechnique}
                    onChange={(e) => setNewTechnique(e.target.value)}
                    className="glass-input p-2.5 text-xs rounded-xl w-full text-white bg-slate-950"
                  >
                    <option value="Óleo sobre tela">Óleo sobre tela</option>
                    <option value="Acrílica sobre tela">Acrílica sobre tela</option>
                    <option value="Aquarela">Aquarela</option>
                    <option value="Técnica mista">Técnica mista</option>
                    <option value="Gravura">Gravura</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Estilo *</label>
                  <select
                    value={newStyle}
                    onChange={(e) => setNewStyle(e.target.value)}
                    className="glass-input p-2.5 text-xs rounded-xl w-full text-white bg-slate-950"
                  >
                    <option value="Abstrato">Abstrato</option>
                    <option value="Impressionismo">Impressionismo</option>
                    <option value="Surrealismo">Surrealismo</option>
                    <option value="Modernismo">Modernismo</option>
                    <option value="Contemporâneo">Contemporâneo</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Dimensões</label>
                  <input
                    type="text"
                    placeholder="100 x 80 cm"
                    value={newDimensions}
                    onChange={(e) => setNewDimensions(e.target.value)}
                    className="glass-input p-2.5 text-xs rounded-xl w-full text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Preço de Referência (R$) *</label>
                  <input
                    type="number"
                    required
                    placeholder="5000"
                    value={newPrice}
                    onChange={(e) => setNewPrice(Number(e.target.value))}
                    className="glass-input p-2.5 text-xs rounded-xl w-full text-white font-mono"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Interesse de Anúncio</label>
                  <select
                    value={newListingType}
                    onChange={(e) => setNewListingType(e.target.value as any)}
                    className="glass-input p-2.5 text-xs rounded-xl w-full text-white bg-slate-950"
                  >
                    <option value="both">Aceita Venda ou Troca</option>
                    <option value="sale">Apenas Venda</option>
                    <option value="trade">Apenas Troca</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Selecione uma imagem de demonstração ou informe URL da foto:
                </label>
                <div className="grid grid-cols-6 gap-2 mb-2">
                  {imagePresets.map((url, i) => (
                    <img
                      key={i}
                      src={url}
                      alt=""
                      onClick={() => setNewImageUrl(url)}
                      className={`w-full aspect-square rounded-lg object-cover cursor-pointer border-2 ${
                        newImageUrl === url ? 'border-amber-400 scale-105' : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                    />
                  ))}
                </div>
                <input
                  type="url"
                  placeholder="Ou cole o link direto da imagem (https://...)"
                  value={newImageUrl}
                  onChange={(e) => setNewImageUrl(e.target.value)}
                  className="glass-input p-2.5 text-xs rounded-xl w-full text-white"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Descrição e Histórico</label>
                <textarea
                  rows={2}
                  placeholder="Detalhes da moldura, procedência da obra..."
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  className="glass-input p-2.5 text-xs rounded-xl w-full text-white"
                />
              </div>

              <button
                type="submit"
                className="glass-btn-primary w-full py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider"
              >
                Enviar Anúncio para Curadoria Quadrex
              </button>
            </form>
          </GlassCard>
        </div>
      )}
    </div>
  );
};

const ZapIcon = () => (
  <svg className="w-4 h-4 text-amber-300" fill="currentColor" viewBox="0 0 24 24">
    <path d="M13 2L3 14h9l-1 8 10-12h-8l1-8z" />
  </svg>
);
