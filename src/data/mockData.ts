export const regions = ['São Paulo', 'Rio de Janeiro', 'Minas Gerais', 'Paraná', 'Santa Catarina', 'Rio Grande do Sul', 'Bahia'];

const cities = [
  "São Paulo", "Rio de Janeiro", "Belo Horizonte", "Curitiba", "Florianópolis", "Porto Alegre", "Salvador", 
  "Campinas", "Guarulhos", "São Bernardo do Campo", "Santo André", "Osasco", "Sorocaba", "Ribeirão Preto", 
  "São José dos Campos", "Uberlândia", "Contagem", "Juiz de Fora", "Londrina", "Maringá", "Joinville", 
  "Blumenau", "Caxias do Sul", "Pelotas", "Feira de Santana", "Vitória da Conquista", "Niterói", 
  "Duque de Caxias", "Nova Iguaçu", "São Gonçalo", "Santos", "Diadema", "Jundiaí", "Piracicaba", "Bauru", 
  "Franca", "Ponta Grossa", "Cascavel", "São José dos Pinhais", "Foz do Iguaçu", "Chapecó", "Itajaí", 
  "Criciúma", "Santa Maria", "Canoas", "Novo Hamburgo", "São Leopoldo", "Camaçari", "Itabuna", "Ilhéus", 
  "Lauro de Freitas", "Jequié", "Teixeira de Freitas", "Barreiras", "Alagoinhas", "Porto Seguro", 
  "Simões Filho", "Paulo Afonso", "Eunápolis", "Santo Antônio de Jesus", "Valença", "Candeias", 
  "Guanambi", "Jacobina", "Serrinha", "Senhor do Bonfim", "Dias d'Ávila", "Luís Eduardo Magalhães", 
  "Itapetinga", "Irecê", "Campo Formoso", "Casa Nova", "Bom Jesus da Lapa", "Brumado", "Conceição do Coité", 
  "Itamaraju", "Itaberaba", "Cruz das Almas", "Ipirá", "Santo Amaro"
];

export const units = cities.slice(0, 80).map(city => `Botopremium ${city}`);

export const overviewData = {
  faturamentoTotal: 1250000,
  faturamentoMoM: 12.5,
  vendasTotais: 850,
  vendasMoM: 5.2,
  ticketMedio: 1470,
  ticketMoM: 6.9,
  cac: 150,
  cacMoM: -2.5,
  cpl: 25,
  cplMoM: -1.2,
};

export const timeSeriesData = Array.from({ length: 30 }).map((_, i) => ({
  date: new Date(2026, 3, i + 1).toISOString().split('T')[0],
  faturamento: Math.floor(Math.random() * 50000) + 20000,
}));

export const funnelData = [
  { stage: 'Leads', count: 5000 },
  { stage: 'Agendamentos', count: 2000 },
  { stage: 'Comparecimentos', count: 1200 },
  { stage: 'Vendas', count: 850 },
];

export const rankingData = units.slice(0, 10).map((unit, i) => ({
  id: i + 1,
  unit,
  faturamento: Math.floor(Math.random() * 400000) + 100000,
  vendas: Math.floor(Math.random() * 300) + 50,
  ticketMedio: Math.floor(Math.random() * 2000) + 800,
})).sort((a, b) => b.faturamento - a.faturamento);

export const marketingData = {
  totalLeads: 5000,
  cplOrigin: { trafego: 28, indicacao: 5, organico: 0 },
  tempoLeadAgendamento: '2.5 dias',
  tempoAgendamentoVenda: '1.2 dias',
  leadsByOrigin: [
    { name: 'Tráfego', value: 3000 },
    { name: 'Indicação', value: 1200 },
    { name: 'Orgânico', value: 800 },
  ],
  faturamentoByOrigin: [
    { name: 'Tráfego', value: 600000 },
    { name: 'Indicação', value: 450000 },
    { name: 'Orgânico', value: 200000 },
  ],
  salesByType: [
    { name: 'Novo Cliente', value: 500 },
    { name: 'Recorrência', value: 350 },
  ],
};

export const consultantsRanking = [
  { name: 'Ana Silva', agendamentos: 150, origin: 'Tráfego' },
  { name: 'Carlos Souza', agendamentos: 200, origin: 'Indicação' },
  { name: 'Mariana Costa', agendamentos: 120, origin: 'Tráfego' },
  { name: 'João Pedro', agendamentos: 80, origin: 'Orgânico' },
  { name: 'Beatriz Lima', agendamentos: 180, origin: 'Indicação' },
];

export const sellersRanking = [
  { name: 'Fernanda Alves', vendas: 85, ticketMedio: 1500 },
  { name: 'Ricardo Mendes', vendas: 90, ticketMedio: 1200 },
  { name: 'Camila Rocha', vendas: 75, ticketMedio: 1800 },
  { name: 'Lucas Santos', vendas: 20, ticketMedio: 1100 },
  { name: 'Juliana Castro', vendas: 110, ticketMedio: 1600 },
];

export const operationalData = {
  ocupacao: 78,
  procedimentos: 85,
  diasZerados: 2,
  recorrencia: 42,
  cancelamentos: 45,
  excluidos: 12,
};

export const heatmapData = [
  { day: 'Seg', comparecimentos: 120 },
  { day: 'Ter', comparecimentos: 150 },
  { day: 'Qua', comparecimentos: 180 },
  { day: 'Qui', comparecimentos: 200 },
  { day: 'Sex', comparecimentos: 250 },
  { day: 'Sáb', comparecimentos: 300 },
  { day: 'Dom', comparecimentos: 50 },
];

export const agendamentosTable = Array.from({ length: 10 }).map((_, i) => ({
  id: i,
  data: new Date(2026, 3, Math.floor(Math.random() * 30) + 1).toISOString().split('T')[0],
  unidade: units[Math.floor(Math.random() * 10)],
  status: ['Confirmado', 'Pendente', 'Cancelado'][Math.floor(Math.random() * 3)],
  servico: ['Botox', 'Preenchimento', 'Limpeza de Pele', 'Laser'][Math.floor(Math.random() * 4)],
}));

export const financialData = {
  lancamentosAbertos: 150000,
  parcelamentoMedio: 4.5,
  custosInsumos: 280000,
  pagamento: [
    { name: 'Cartão de Crédito', value: 800000 },
    { name: 'Pix', value: 350000 },
    { name: 'Dinheiro', value: 50000 },
    { name: 'Boleto', value: 50000 },
  ],
  antecipacao: [
    { name: 'Antecipado', value: 60 },
    { name: 'Não Antecipado', value: 40 },
  ],
};

export const portfolioData = {
  lucroMedio: 450,
  categories: [
    { name: 'Facial', ticketMedio: 1500, faturamento: 600000, custos: 150000 },
    { name: 'Corporal', ticketMedio: 1200, faturamento: 450000, custos: 100000 },
    { name: 'Tecnologia', ticketMedio: 2000, faturamento: 200000, custos: 30000 },
  ],
  services: [
    { name: 'Botox', margem: 65, volume: 150, categoria: 'Facial' },
    { name: 'Preenchimento', margem: 70, volume: 120, categoria: 'Facial' },
    { name: 'Limpeza de Pele', margem: 85, volume: 200, categoria: 'Facial' },
    { name: 'Drenagem', margem: 40, volume: 180, categoria: 'Corporal' },
    { name: 'Criolipólise', margem: 55, volume: 80, categoria: 'Corporal' },
    { name: 'Depilação a Laser', margem: 30, volume: 250, categoria: 'Tecnologia' },
    { name: 'Ultraformer', margem: 75, volume: 40, categoria: 'Tecnologia' },
    { name: 'Peeling', margem: 80, volume: 90, categoria: 'Facial' },
    { name: 'Massagem Relaxante', margem: 35, volume: 110, categoria: 'Corporal' },
    { name: 'Radiofrequência', margem: 45, volume: 60, categoria: 'Tecnologia' },
  ],
};
