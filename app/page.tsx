"use client"
import React, { useState } from 'react';
import { Layers, Maximize2, Minimize2, Info, Grid3x3, X, Home, Bed, Bath, Car, Ruler, DoorOpen } from 'lucide-react';

interface Lot {
  id: number;
  number: string;
  x: number;
  y: number;
  width: number;
  height: number;
  status: 'occupied' | 'available' | 'reserved';
  owner: string;
  area: string;
  frontage: number;
  house: {
    totalArea: number;
    builtArea: number;
    floors: number;
    rooms: {
      name: string;
      area: number;
      floor: number;
      type: 'living' | 'kitchen' | 'dining' | 'bathroom' | 'bedroom' | 'garage' | 'service' | 'closet' | 'hall' | 'office';
    }[];
  } | null;
};

const Condo2DViewer = () => {
  const [selectedLot, setSelectedLot] = useState<Lot | null>(null);
  const [showGrid, setShowGrid] = useState(true);
  const [zoom, setZoom] = useState(1);
  const [showModal, setShowModal] = useState(false);

  const lots = [
    { 
      id: 1, 
      number: 'L01', 
      x: 80, 
      y: 80, 
      width: 180, 
      height: 220, 
      status: 'occupied', 
      owner: 'João Silva', 
      area: '450m²', 
      frontage: 15,
      house: {
        totalArea: 280,
        builtArea: 220,
        floors: 2,
        rooms: [
          { name: 'Sala de Estar', area: 35, floor: 1, type: 'living' },
          { name: 'Cozinha', area: 20, floor: 1, type: 'kitchen' },
          { name: 'Sala de Jantar', area: 25, floor: 1, type: 'dining' },
          { name: 'Lavabo', area: 4, floor: 1, type: 'bathroom' },
          { name: 'Área de Serviço', area: 12, floor: 1, type: 'service' },
          { name: 'Garagem', area: 36, floor: 1, type: 'garage' },
          { name: 'Suíte Master', area: 30, floor: 2, type: 'bedroom' },
          { name: 'Closet', area: 8, floor: 2, type: 'closet' },
          { name: 'Quarto 1', area: 18, floor: 2, type: 'bedroom' },
          { name: 'Quarto 2', area: 16, floor: 2, type: 'bedroom' },
          { name: 'Banheiro Social', area: 8, floor: 2, type: 'bathroom' },
          { name: 'Hall', area: 8, floor: 2, type: 'hall' }
        ]
      }
    },
    { 
      id: 2, 
      number: 'L02', 
      x: 280, 
      y: 80, 
      width: 180, 
      height: 220, 
      status: 'available', 
      owner: '', 
      area: '450m²', 
      frontage: 15,
      house: null
    },
    { 
      id: 3, 
      number: 'L03', 
      x: 480, 
      y: 80, 
      width: 180, 
      height: 220, 
      status: 'occupied', 
      owner: 'Maria Santos', 
      area: '450m²', 
      frontage: 15,
      house: {
        totalArea: 320,
        builtArea: 250,
        floors: 2,
        rooms: [
          { name: 'Sala de Estar', area: 40, floor: 1, type: 'living' },
          { name: 'Cozinha Gourmet', area: 28, floor: 1, type: 'kitchen' },
          { name: 'Sala de Jantar', area: 30, floor: 1, type: 'dining' },
          { name: 'Lavabo', area: 5, floor: 1, type: 'bathroom' },
          { name: 'Escritório', area: 15, floor: 1, type: 'office' },
          { name: 'Garagem', area: 40, floor: 1, type: 'garage' },
          { name: 'Suíte Master', area: 35, floor: 2, type: 'bedroom' },
          { name: 'Closet', area: 10, floor: 2, type: 'closet' },
          { name: 'Quarto 1', area: 20, floor: 2, type: 'bedroom' },
          { name: 'Quarto 2', area: 18, floor: 2, type: 'bedroom' },
          { name: 'Banheiro Social', area: 9, floor: 2, type: 'bathroom' }
        ]
      }
    },
    { 
      id: 4, 
      number: 'L04', 
      x: 680, 
      y: 80, 
      width: 180, 
      height: 220, 
      status: 'reserved', 
      owner: 'Pedro Costa', 
      area: '450m²', 
      frontage: 15,
      house: null
    },
    
    { id: 5, number: 'L05', x: 80, y: 340, width: 180, height: 220, status: 'occupied', owner: 'Ana Oliveira', area: '480m²', frontage: 15, house: null },
    { id: 6, number: 'L06', x: 280, y: 340, width: 180, height: 220, status: 'available', owner: '', area: '480m²', frontage: 15, house: null },
    { id: 7, number: 'L07', x: 480, y: 340, width: 180, height: 220, status: 'occupied', owner: 'Carlos Mendes', area: '480m²', frontage: 15, house: null },
    { id: 8, number: 'L08', x: 680, y: 340, width: 180, height: 220, status: 'available', owner: '', area: '480m²', frontage: 15, house: null },
    
    { id: 9, number: 'L09', x: 80, y: 600, width: 180, height: 220, status: 'occupied', owner: 'Luisa Fernandes', area: '500m²', frontage: 15, house: null },
    { id: 10, number: 'L10', x: 280, y: 600, width: 180, height: 220, status: 'reserved', owner: 'Roberto Lima', area: '500m²', frontage: 15, house: null },
    { id: 11, number: 'L11', x: 480, y: 600, width: 180, height: 220, status: 'occupied', owner: 'Sofia Rocha', area: '500m²', frontage: 15, house: null },
    { id: 12, number: 'L12', x: 680, y: 600, width: 180, height: 220, status: 'available', owner: '', area: '500m²', frontage: 15, house: null },
  ];

  const getRoomIcon = (type: string) => {
    switch(type) {
      case 'bedroom': return <Bed className="w-4 h-4" />;
      case 'bathroom': return <Bath className="w-4 h-4" />;
      case 'garage': return <Car className="w-4 h-4" />;
      case 'living':
      case 'dining':
      case 'kitchen': return <Home className="w-4 h-4" />;
      default: return <DoorOpen className="w-4 h-4" />;
    }
  };

  const getRoomColor = (type: string) => {
    switch(type) {
      case 'bedroom': return 'bg-purple-500/20 border-purple-500';
      case 'bathroom': return 'bg-blue-500/20 border-blue-500';
      case 'garage': return 'bg-gray-500/20 border-gray-500';
      case 'living': return 'bg-green-500/20 border-green-500';
      case 'dining': return 'bg-yellow-500/20 border-yellow-500';
      case 'kitchen': return 'bg-orange-500/20 border-orange-500';
      case 'office': return 'bg-indigo-500/20 border-indigo-500';
      case 'service': return 'bg-teal-500/20 border-teal-500';
      default: return 'bg-slate-500/20 border-slate-500';
    }
  };

  const handleLotClick = (lot: Lot) => {
    setSelectedLot(lot);
    if (lot.house) {
      setShowModal(true);
    }
  };
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'occupied': return '#3b82f6';
      case 'available': return '#10b981';
      case 'reserved': return '#f59e0b';
      default: return '#9ca3af';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'occupied': return 'Ocupado';
      case 'available': return 'Disponível';
      case 'reserved': return 'Reservado';
      default: return 'Desconhecido';
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Header Arquitetônico */}
      <div className="border-b border-slate-700 bg-slate-800/50 backdrop-blur-sm">
        <div className="max-w-[1800px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-light tracking-wider text-slate-100">CONDOMÍNIO RESIDENCIAL</h1>
              <p className="text-sm text-slate-400 font-light mt-1">Vista Verde - Planta de Implantação</p>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span>ESCALA 1:500</span>
                <span className="text-slate-600">|</span>
                <span>PRANCHA 01/01</span>
              </div>
              
              <div className="flex gap-2">
                <button
                  onClick={() => setShowGrid(!showGrid)}
                  className={`p-2 rounded transition ${showGrid ? 'bg-slate-700 text-white' : 'bg-slate-800 text-slate-400'}`}
                  title="Grade"
                >
                  <Grid3x3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setZoom(Math.min(zoom + 0.1, 1.5))}
                  className="p-2 bg-slate-800 hover:bg-slate-700 rounded transition"
                  title="Ampliar"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setZoom(Math.max(zoom - 0.1, 0.6))}
                  className="p-2 bg-slate-800 hover:bg-slate-700 rounded transition"
                  title="Reduzir"
                >
                  <Minimize2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1800px] mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Planta Principal */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-sm shadow-2xl overflow-hidden border border-slate-300">
              {/* Carimbo/Selo */}
              <div className="bg-slate-50 border-b border-slate-300 px-6 py-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Layers className="w-5 h-5 text-slate-700" />
                  <span className="text-sm font-medium text-slate-700 tracking-wide">PLANTA DE SITUAÇÃO</span>
                </div>
                <div className="text-xs text-slate-500">
                  Área total: 24.000m² | Lotes: 12
                </div>
              </div>

              {/* SVG da Planta */}
              <div className="bg-slate-50 p-8">
                <svg 
                  viewBox="0 0 940 900" 
                  className="w-full h-auto"
                  style={{ transform: `scale(${zoom})`, transition: 'transform 0.3s ease' }}
                >
                  <defs>
                    {/* Padrões de hachura */}
                    <pattern id="hatchOccupied" patternUnits="userSpaceOnUse" width="4" height="4" patternTransform="rotate(45)">
                      <line x1="0" y1="0" x2="0" y2="4" stroke="#3b82f6" strokeWidth="0.5" opacity="0.3" />
                    </pattern>
                    <pattern id="hatchAvailable" patternUnits="userSpaceOnUse" width="4" height="4" patternTransform="rotate(45)">
                      <line x1="0" y1="0" x2="0" y2="4" stroke="#10b981" strokeWidth="0.5" opacity="0.3" />
                    </pattern>
                    <pattern id="hatchReserved" patternUnits="userSpaceOnUse" width="4" height="4" patternTransform="rotate(45)">
                      <line x1="0" y1="0" x2="0" y2="4" stroke="#f59e0b" strokeWidth="0.5" opacity="0.3" />
                    </pattern>
                    
                    {/* Grade de fundo */}
                    <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e2e8f0" strokeWidth="0.5"/>
                    </pattern>
                  </defs>

                  {/* Fundo com grade */}
                  {showGrid && <rect width="940" height="900" fill="url(#grid)" />}
                  
                  {/* Perímetro do condomínio */}
                  <rect x="50" y="50" width="840" height="800" fill="none" stroke="#1e293b" strokeWidth="3" strokeDasharray="10,5" />
                  
                  {/* Cerca/Muro */}
                  <rect x="50" y="50" width="840" height="800" fill="none" stroke="#334155" strokeWidth="1.5" />

                  {/* Vias internas */}
                  <g stroke="#64748b" strokeWidth="2" fill="none">
                    {/* Via principal horizontal */}
                    <line x1="50" y1="310" x2="890" y2="310" strokeWidth="3" />
                    <line x1="50" y1="570" x2="890" y2="570" strokeWidth="3" />
                    
                    {/* Marcações de via */}
                    <line x1="150" y1="310" x2="170" y2="310" stroke="#94a3b8" strokeWidth="2" strokeDasharray="20,10" />
                    <line x1="250" y1="310" x2="270" y2="310" stroke="#94a3b8" strokeWidth="2" strokeDasharray="20,10" />
                    <line x1="350" y1="310" x2="370" y2="310" stroke="#94a3b8" strokeWidth="2" strokeDasharray="20,10" />
                    
                    <line x1="150" y1="570" x2="170" y2="570" stroke="#94a3b8" strokeWidth="2" strokeDasharray="20,10" />
                    <line x1="250" y1="570" x2="270" y2="570" stroke="#94a3b8" strokeWidth="2" strokeDasharray="20,10" />
                    <line x1="350" y1="570" x2="370" y2="570" stroke="#94a3b8" strokeWidth="2" strokeDasharray="20,10" />
                  </g>

                  {/* Calçadas */}
                  <g fill="#cbd5e1" opacity="0.3">
                    <rect x="50" y="300" width="840" height="20" />
                    <rect x="50" y="560" width="840" height="20" />
                  </g>

                  {/* Lotes */}
                  {lots.map((lot) => {
                    const isSelected = selectedLot?.id === lot.id;
                    const hatchPattern = lot.status === 'occupied' ? 'url(#hatchOccupied)' :
                                        lot.status === 'reserved' ? 'url(#hatchReserved)' :
                                        'url(#hatchAvailable)';
                    
                    return (
                      <g key={lot.id} className="cursor-pointer" onClick={() => handleLotClick(lot)}>
                        {/* Lote base */}
                        <rect
                          x={lot.x}
                          y={lot.y}
                          width={lot.width}
                          height={lot.height}
                          fill={hatchPattern}
                          stroke={isSelected ? '#ef4444' : '#475569'}
                          strokeWidth={isSelected ? '3' : '1.5'}
                          className="transition-all"
                        />
                        
                        {/* Contorno do lote */}
                        <rect
                          x={lot.x}
                          y={lot.y}
                          width={lot.width}
                          height={lot.height}
                          fill="none"
                          stroke={getStatusColor(lot.status)}
                          strokeWidth="2"
                          opacity="0.8"
                        />
                        
                        {/* Edificação esquemática */}
                        <rect
                          x={lot.x + 30}
                          y={lot.y + 40}
                          width={lot.width - 60}
                          height={lot.height - 80}
                          fill="white"
                          stroke="#334155"
                          strokeWidth="1.5"
                          opacity="0.7"
                        />
                        
                        {/* Divisões internas da edificação */}
                        <line 
                          x1={lot.x + 30} 
                          y1={lot.y + 40 + (lot.height - 80) / 2} 
                          x2={lot.x + lot.width - 30} 
                          y2={lot.y + 40 + (lot.height - 80) / 2}
                          stroke="#cbd5e1"
                          strokeWidth="1"
                        />
                        <line 
                          x1={lot.x + 30 + (lot.width - 60) / 2} 
                          y1={lot.y + 40} 
                          x2={lot.x + 30 + (lot.width - 60) / 2} 
                          y2={lot.y + lot.height - 40}
                          stroke="#cbd5e1"
                          strokeWidth="1"
                        />
                        
                        {/* Acesso/garagem */}
                        <rect
                          x={lot.x + lot.width/2 - 20}
                          y={lot.y + lot.height - 40}
                          width="40"
                          height="20"
                          fill="#94a3b8"
                          stroke="#475569"
                          strokeWidth="1"
                        />
                        
                        {/* Área verde/quintal */}
                        <circle
                          cx={lot.x + 50}
                          cy={lot.y + 50}
                          r="8"
                          fill="#22c55e"
                          opacity="0.4"
                        />
                        
                        {/* Número do lote */}
                        <text
                          x={lot.x + lot.width / 2}
                          y={lot.y + lot.height / 2}
                          textAnchor="middle"
                          className="font-mono font-bold"
                          fill={isSelected ? '#ef4444' : '#1e293b'}
                          fontSize="18"
                        >
                          {lot.number}
                        </text>
                        
                        {/* Área do lote */}
                        <text
                          x={lot.x + lot.width / 2}
                          y={lot.y + lot.height / 2 + 20}
                          textAnchor="middle"
                          className="font-mono"
                          fill="#64748b"
                          fontSize="10"
                        >
                          {lot.area}
                        </text>
                      </g>
                    );
                  })}

                  {/* Área de lazer */}
                  <g>
                    <rect x="900" y="200" width="280" height="200" fill="#e0f2fe" stroke="#0369a1" strokeWidth="2" />
                    <text x="1040" y="290" textAnchor="middle" className="font-mono" fill="#0369a1" fontSize="12">PISCINA</text>
                    <circle cx="1040" cy="310" r="40" fill="#0ea5e9" opacity="0.3" />
                  </g>
                  
                  <g>
                    <rect x="900" y="450" width="280" height="150" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
                    <text x="1040" y="530" textAnchor="middle" className="font-mono" fill="#d97706" fontSize="12">CHURRASQUEIRA</text>
                  </g>

                  {/* Portaria */}
                  <g>
                    <rect x="430" y="30" width="80" height="40" fill="#334155" stroke="#1e293b" strokeWidth="2" />
                    <text x="470" y="55" textAnchor="middle" className="font-mono" fill="white" fontSize="10">PORTARIA</text>
                  </g>

                  {/* Rosa dos ventos */}
                  <g transform="translate(880, 80)">
                    <circle cx="0" cy="0" r="25" fill="white" stroke="#334155" strokeWidth="1.5" />
                    <polygon points="0,-20 -4,-5 0,-8 4,-5" fill="#1e293b" />
                    <text x="0" y="-28" textAnchor="middle" className="font-mono font-bold" fill="#1e293b" fontSize="12">N</text>
                  </g>

                  {/* Cotas e medidas */}
                  <g stroke="#64748b" strokeWidth="0.5" fill="none">
                    <line x1="80" y1="850" x2="260" y2="850" markerEnd="url(#arrowhead)" />
                    <text x="170" y="870" textAnchor="middle" className="font-mono" fill="#64748b" fontSize="9">15.00m</text>
                  </g>
                </svg>
              </div>

              {/* Legenda técnica */}
              <div className="bg-slate-50 border-t border-slate-300 px-6 py-4">
                <div className="flex items-center gap-8 text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 border-2 border-blue-500 bg-blue-500/20"></div>
                    <span className="text-slate-700">Ocupado</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 border-2 border-green-500 bg-green-500/20"></div>
                    <span className="text-slate-700">Disponível</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 border-2 border-yellow-500 bg-yellow-500/20"></div>
                    <span className="text-slate-700">Reservado</span>
                  </div>
                  <div className="ml-auto text-slate-500">
                    Clique nos lotes para mais informações
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Painel lateral de informações */}
          <div className="space-y-6">
            {/* Informações do lote selecionado */}
            <div className="bg-slate-800 rounded-sm shadow-xl border border-slate-700">
              <div className="border-b border-slate-700 px-5 py-3 flex items-center gap-2 bg-slate-800/50">
                <Info className="w-4 h-4 text-slate-400" />
                <h3 className="text-sm font-medium text-slate-200 tracking-wide">DADOS DO LOTE</h3>
              </div>
              
              {selectedLot ? (
                <div className="p-5 space-y-4">
                  <div>
                    <div className="text-2xl font-bold text-white mb-1">{selectedLot.number}</div>
                    <div className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                      selectedLot.status === 'occupied' ? 'bg-blue-500/20 text-blue-300' :
                      selectedLot.status === 'available' ? 'bg-green-500/20 text-green-300' :
                      'bg-yellow-500/20 text-yellow-300'
                    }`}>
                      {getStatusText(selectedLot.status)}
                    </div>
                  </div>

                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between border-b border-slate-700 pb-2">
                      <span className="text-slate-400">Área total:</span>
                      <span className="text-white font-mono">{selectedLot.area}</span>
                    </div>
                    <div className="flex justify-between border-b border-slate-700 pb-2">
                      <span className="text-slate-400">Testada:</span>
                      <span className="text-white font-mono">{selectedLot.frontage}m</span>
                    </div>
                    {selectedLot.owner && (
                      <div className="flex justify-between border-b border-slate-700 pb-2">
                        <span className="text-slate-400">Proprietário:</span>
                        <span className="text-white">{selectedLot.owner}</span>
                      </div>
                    )}
                  </div>

                  <div className="pt-3 border-t border-slate-700">
                    <div className="text-xs text-slate-400 mb-2">Infraestrutura:</div>
                    <div className="text-xs text-slate-300 space-y-1">
                      <div>• Água e esgoto</div>
                      <div>• Energia elétrica</div>
                      <div>• Iluminação pública</div>
                      <div>• Pavimentação asfáltica</div>
                    </div>
                  </div>

                  {selectedLot.house && (
                    <button
                      onClick={() => setShowModal(true)}
                      className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded transition font-medium text-sm"
                    >
                      Ver Planta da Residência
                    </button>
                  )}
                </div>
              ) : (
                <div className="p-8 text-center text-slate-400">
                  <Layers className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p className="text-sm">Selecione um lote na planta para visualizar as informações</p>
                </div>
              )}
            </div>

            {/* Resumo quantitativo */}
            <div className="bg-slate-800 rounded-sm shadow-xl border border-slate-700">
              <div className="border-b border-slate-700 px-5 py-3 bg-slate-800/50">
                <h3 className="text-sm font-medium text-slate-200 tracking-wide">QUADRO DE ÁREAS</h3>
              </div>
              
              <div className="p-5 space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-400">Total de lotes:</span>
                  <span className="text-white font-mono">{lots.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Ocupados:</span>
                  <span className="text-blue-400 font-mono">{lots.filter(l => l.status === 'occupied').length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Disponíveis:</span>
                  <span className="text-green-400 font-mono">{lots.filter(l => l.status === 'available').length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Reservados:</span>
                  <span className="text-yellow-400 font-mono">{lots.filter(l => l.status === 'reserved').length}</span>
                </div>
                <div className="pt-3 border-t border-slate-700 flex justify-between font-medium">
                  <span className="text-slate-300">Área total:</span>
                  <span className="text-white font-mono">24.000m²</span>
                </div>
              </div>
            </div>

            {/* Carimbo técnico */}
            <div className="bg-slate-800 rounded-sm shadow-xl border border-slate-700 p-4 text-xs text-slate-400 space-y-1">
              <div className="font-medium text-slate-200 mb-2">DADOS TÉCNICOS</div>
              <div>Responsável: Arq. João Silva</div>
              <div>CREA: 12345/D</div>
              <div>Data: Janeiro/2026</div>
              <div>Revisão: 00</div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal de Planta da Residência */}
      {showModal && selectedLot?.house && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 rounded-lg shadow-2xl border border-slate-700 max-w-6xl w-full max-h-[90vh] overflow-hidden">
            {/* Header do Modal */}
            <div className="bg-slate-900 border-b border-slate-700 px-6 py-4 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-light text-white tracking-wide">
                  PLANTA RESIDENCIAL - LOTE {selectedLot.number}
                </h2>
                <p className="text-sm text-slate-400 mt-1">{selectedLot.owner}</p>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className="p-2 hover:bg-slate-800 rounded-lg transition"
              >
                <X className="w-6 h-6 text-slate-400" />
              </button>
            </div>

            {/* Conteúdo do Modal */}
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-100px)]">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Visualização da Planta */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Pavimento Térreo */}
                  <div className="bg-white rounded-lg shadow-xl overflow-hidden">
                    <div className="bg-slate-100 border-b border-slate-300 px-4 py-3">
                      <h3 className="text-sm font-semibold text-slate-700">PAVIMENTO TÉRREO</h3>
                    </div>
                    <div className="p-6 bg-slate-50">
                      <svg viewBox="0 0 800 600" className="w-full h-auto border border-slate-300">
                        <defs>
                          <pattern id="floor" width="20" height="20" patternUnits="userSpaceOnUse">
                            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e2e8f0" strokeWidth="0.5"/>
                          </pattern>
                        </defs>
                        
                        <rect width="800" height="600" fill="url(#floor)" />
                        
                        {/* Garagem */}
                        <rect x="50" y="50" width="300" height="200" fill="#9ca3af20" stroke="#1e293b" strokeWidth="2" />
                        <text x="200" y="140" textAnchor="middle" className="text-sm font-medium" fill="#1e293b">GARAGEM</text>
                        <text x="200" y="160" textAnchor="middle" className="text-xs" fill="#64748b">
                          {selectedLot.house.rooms.find(r => r.type === 'garage')?.area}m²
                        </text>
                        
                        {/* Sala de Estar */}
                        <rect x="370" y="50" width="380" height="250" fill="#10b98120" stroke="#1e293b" strokeWidth="2" />
                        <text x="560" y="165" textAnchor="middle" className="text-sm font-medium" fill="#1e293b">SALA DE ESTAR</text>
                        <text x="560" y="185" textAnchor="middle" className="text-xs" fill="#64748b">
                          {selectedLot.house.rooms.find(r => r.name === 'Sala de Estar')?.area}m²
                        </text>
                        
                        {/* Sala de Jantar */}
                        <rect x="370" y="320" width="200" height="230" fill="#eab30820" stroke="#1e293b" strokeWidth="2" />
                        <text x="470" y="425" textAnchor="middle" className="text-sm font-medium" fill="#1e293b">SALA DE</text>
                        <text x="470" y="445" textAnchor="middle" className="text-sm font-medium" fill="#1e293b">JANTAR</text>
                        <text x="470" y="465" textAnchor="middle" className="text-xs" fill="#64748b">
                          {selectedLot.house.rooms.find(r => r.name === 'Sala de Jantar')?.area}m²
                        </text>
                        
                        {/* Cozinha */}
                        <rect x="590" y="320" width="160" height="150" fill="#f9731620" stroke="#1e293b" strokeWidth="2" />
                        <text x="670" y="385" textAnchor="middle" className="text-sm font-medium" fill="#1e293b">COZINHA</text>
                        <text x="670" y="405" textAnchor="middle" className="text-xs" fill="#64748b">
                          {selectedLot.house.rooms.find(r => r.type === 'kitchen')?.area}m²
                        </text>
                        
                        {/* Área de Serviço */}
                        <rect x="590" y="490" width="160" height="60" fill="#14b8a620" stroke="#1e293b" strokeWidth="2" />
                        <text x="670" y="525" textAnchor="middle" className="text-xs font-medium" fill="#1e293b">ÁREA SERVIÇO</text>
                        
                        {/* Lavabo */}
                        <rect x="50" y="270" width="300" height="100" fill="#3b82f620" stroke="#1e293b" strokeWidth="2" />
                        <text x="200" y="325" textAnchor="middle" className="text-sm font-medium" fill="#1e293b">LAVABO</text>
                        
                        {/* Hall/Escada */}
                        <rect x="50" y="390" width="300" height="160" fill="#94a3b820" stroke="#1e293b" strokeWidth="2" />
                        <text x="200" y="460" textAnchor="middle" className="text-sm font-medium" fill="#1e293b">HALL / ESCADA</text>
                        
                        {/* Portas */}
                        <line x1="200" y1="50" x2="200" y2="60" stroke="#1e293b" strokeWidth="3" />
                        <line x1="370" y1="150" x2="380" y2="150" stroke="#1e293b" strokeWidth="3" />
                        <line x1="570" y1="320" x2="570" y2="330" stroke="#1e293b" strokeWidth="3" />
                        
                        {/* Cotas */}
                        <line x1="50" y1="570" x2="750" y2="570" stroke="#64748b" strokeWidth="1" markerStart="url(#arrow)" markerEnd="url(#arrow)" />
                        <text x="400" y="590" textAnchor="middle" className="text-xs" fill="#64748b">14.00m</text>
                      </svg>
                    </div>
                  </div>

                  {/* Pavimento Superior */}
                  <div className="bg-white rounded-lg shadow-xl overflow-hidden">
                    <div className="bg-slate-100 border-b border-slate-300 px-4 py-3">
                      <h3 className="text-sm font-semibold text-slate-700">PAVIMENTO SUPERIOR</h3>
                    </div>
                    <div className="p-6 bg-slate-50">
                      <svg viewBox="0 0 800 600" className="w-full h-auto border border-slate-300">
                        <rect width="800" height="600" fill="url(#floor)" />
                        
                        {/* Suíte Master */}
                        <rect x="50" y="50" width="350" height="250" fill="#a855f720" stroke="#1e293b" strokeWidth="2" />
                        <text x="225" y="165" textAnchor="middle" className="text-sm font-medium" fill="#1e293b">SUÍTE MASTER</text>
                        <text x="225" y="185" textAnchor="middle" className="text-xs" fill="#64748b">
                          {selectedLot.house.rooms.find(r => r.name === 'Suíte Master')?.area}m²
                        </text>
                        
                        {/* Closet */}
                        <rect x="50" y="320" width="150" height="230" fill="#ec489920" stroke="#1e293b" strokeWidth="2" />
                        <text x="125" y="430" textAnchor="middle" className="text-sm font-medium" fill="#1e293b">CLOSET</text>
                        
                        {/* Banheiro Suíte */}
                        <rect x="220" y="320" width="180" height="230" fill="#3b82f620" stroke="#1e293b" strokeWidth="2" />
                        <text x="310" y="425" textAnchor="middle" className="text-sm font-medium" fill="#1e293b">BANHEIRO</text>
                        <text x="310" y="445" textAnchor="middle" className="text-sm font-medium" fill="#1e293b">SUÍTE</text>
                        
                        {/* Quarto 1 */}
                        <rect x="420" y="50" width="330" height="200" fill="#a855f720" stroke="#1e293b" strokeWidth="2" />
                        <text x="585" y="145" textAnchor="middle" className="text-sm font-medium" fill="#1e293b">QUARTO 1</text>
                        <text x="585" y="165" textAnchor="middle" className="text-xs" fill="#64748b">
                          {selectedLot.house.rooms.find(r => r.name === 'Quarto 1')?.area}m²
                        </text>
                        
                        {/* Quarto 2 */}
                        <rect x="420" y="270" width="330" height="180" fill="#a855f720" stroke="#1e293b" strokeWidth="2" />
                        <text x="585" y="355" textAnchor="middle" className="text-sm font-medium" fill="#1e293b">QUARTO 2</text>
                        <text x="585" y="375" textAnchor="middle" className="text-xs" fill="#64748b">
                          {selectedLot.house.rooms.find(r => r.name === 'Quarto 2')?.area}m²
                        </text>
                        
                        {/* Banheiro Social */}
                        <rect x="420" y="470" width="180" height="80" fill="#3b82f620" stroke="#1e293b" strokeWidth="2" />
                        <text x="510" y="515" textAnchor="middle" className="text-xs font-medium" fill="#1e293b">BANHEIRO</text>
                        
                        {/* Hall */}
                        <rect x="620" y="470" width="130" height="80" fill="#94a3b820" stroke="#1e293b" strokeWidth="2" />
                        <text x="685" y="515" textAnchor="middle" className="text-xs font-medium" fill="#1e293b">HALL</text>
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Painel de Dados */}
                <div className="space-y-4">
                  {/* Resumo Geral */}
                  <div className="bg-slate-900 rounded-lg p-4 border border-slate-700">
                    <h3 className="text-sm font-semibold text-slate-200 mb-3 flex items-center gap-2">
                      <Ruler className="w-4 h-4" />
                      RESUMO GERAL
                    </h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between border-b border-slate-700 pb-2">
                        <span className="text-slate-400">Área construída:</span>
                        <span className="text-white font-mono">{selectedLot.house.builtArea}m²</span>
                      </div>
                      <div className="flex justify-between border-b border-slate-700 pb-2">
                        <span className="text-slate-400">Área total:</span>
                        <span className="text-white font-mono">{selectedLot.house.totalArea}m²</span>
                      </div>
                      <div className="flex justify-between border-b border-slate-700 pb-2">
                        <span className="text-slate-400">Pavimentos:</span>
                        <span className="text-white font-mono">{selectedLot.house.floors}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Cômodos:</span>
                        <span className="text-white font-mono">{selectedLot.house.rooms.length}</span>
                      </div>
                    </div>
                  </div>

                  {/* Lista de Cômodos - Térreo */}
                  <div className="bg-slate-900 rounded-lg p-4 border border-slate-700">
                    <h3 className="text-sm font-semibold text-slate-200 mb-3">TÉRREO</h3>
                    <div className="space-y-2">
                      {selectedLot.house.rooms.filter(r => r.floor === 1).map((room, idx) => (
                        <div 
                          key={idx} 
                          className={`flex items-center justify-between p-2 rounded border ${getRoomColor(room.type)}`}
                        >
                          <div className="flex items-center gap-2">
                            {getRoomIcon(room.type)}
                            <span className="text-xs text-slate-200">{room.name}</span>
                          </div>
                          <span className="text-xs font-mono text-slate-300">{room.area}m²</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Lista de Cômodos - Superior */}
                  <div className="bg-slate-900 rounded-lg p-4 border border-slate-700">
                    <h3 className="text-sm font-semibold text-slate-200 mb-3">SUPERIOR</h3>
                    <div className="space-y-2">
                      {selectedLot.house.rooms.filter(r => r.floor === 2).map((room, idx) => (
                        <div 
                          key={idx} 
                          className={`flex items-center justify-between p-2 rounded border ${getRoomColor(room.type)}`}
                        >
                          <div className="flex items-center gap-2">
                            {getRoomIcon(room.type)}
                            <span className="text-xs text-slate-200">{room.name}</span>
                          </div>
                          <span className="text-xs font-mono text-slate-300">{room.area}m²</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Totais por Tipo */}
                  <div className="bg-slate-900 rounded-lg p-4 border border-slate-700">
                    <h3 className="text-sm font-semibold text-slate-200 mb-3">TOTALIZADORES</h3>
                    <div className="space-y-2 text-xs">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Bed className="w-3 h-3 text-purple-400" />
                          <span className="text-slate-300">Quartos</span>
                        </div>
                        <span className="text-white font-mono">
                          {selectedLot.house.rooms.filter(r => r.type === 'bedroom').length}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Bath className="w-3 h-3 text-blue-400" />
                          <span className="text-slate-300">Banheiros</span>
                        </div>
                        <span className="text-white font-mono">
                          {selectedLot.house.rooms.filter(r => r.type === 'bathroom').length}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Car className="w-3 h-3 text-gray-400" />
                          <span className="text-slate-300">Vagas</span>
                        </div>
                        <span className="text-white font-mono">
                          {selectedLot.house.rooms.filter(r => r.type === 'garage').length}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Condo2DViewer;