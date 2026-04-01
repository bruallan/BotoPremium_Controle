import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, ScatterChart, Scatter, ZAxis, ReferenceLine, ReferenceArea } from 'recharts';
import { portfolioData } from '@/src/data/mockData';

function formatCurrency(value: number) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
}

function MetricCard({ title, value, icon: Icon }: any) {
  return (
    <Card className="bg-white border-gold-200 shadow-sm hover:shadow-md transition-shadow">
      <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
        <CardTitle className="text-sm font-medium text-stone-500">{title}</CardTitle>
        <div className="p-2 bg-gold-50 rounded-full">
          <Icon className="w-4 h-4 text-gold-600" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-stone-800 font-serif">{value}</div>
      </CardContent>
    </Card>
  );
}

// Custom shape for the scatter plot based on quadrants
const CustomShape = (props: any) => {
  const { cx, cy, payload, targetMargin, targetVolume } = props;
  const { margem, volume } = payload;

  const size = 12;

  // Render the base circle for all points
  const circle = <circle cx={cx} cy={cy} r={size / 2} fill="#D4AF37" stroke="#AA7A28" strokeWidth={2} />;

  // Q2: Bottom Right (High Margin, Low Volume) - Up Arrow
  if (margem >= targetMargin && volume < targetVolume) {
    return (
      <g>
        {circle}
        <g transform={`translate(${cx + size/2 + 2},${cy - size/2 - 2})`}>
          <path d="M4 10L4 0M4 0L0 4M4 0L8 4" stroke="#D4AF37" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </g>
      </g>
    );
  }

  // Q3: Top Left (Low Margin, High Volume) - Right Arrow
  if (margem < targetMargin && volume >= targetVolume) {
    return (
      <g>
        {circle}
        <g transform={`translate(${cx + size/2 + 2},${cy - size/2})`}>
          <path d="M0 4L10 4M10 4L6 0M10 4L6 8" stroke="#D4AF37" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </g>
      </g>
    );
  }

  // Q1 and Q4 just get the circle
  return circle;
};

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-white p-3 border border-gold-200 shadow-md rounded-lg">
        <p className="font-semibold text-stone-900 mb-1 font-serif">{data.name}</p>
        <p className="text-sm text-stone-600">Categoria: <span className="font-medium text-stone-900">{data.categoria}</span></p>
        <p className="text-sm text-stone-600">Margem: <span className="font-medium text-stone-900">{data.margem}%</span></p>
        <p className="text-sm text-stone-600">Volume: <span className="font-medium text-stone-900">{data.volume} vendas</span></p>
      </div>
    );
  }
  return null;
};

export function TabPortfolio() {
  // Calculate Target (Median/Mean)
  const targetMargin = portfolioData.services.reduce((acc, curr) => acc + curr.margem, 0) / portfolioData.services.length;
  const targetVolume = portfolioData.services.reduce((acc, curr) => acc + curr.volume, 0) / portfolioData.services.length;

  const maxVolume = Math.max(...portfolioData.services.map(s => s.volume)) + 20;

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <MetricCard title="Lucro Médio Global por Procedimento" value={formatCurrency(portfolioData.lucroMedio)} icon={TrendingUp} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Segmented Bar Chart */}
        <Card className="border-gold-200 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base font-semibold text-stone-800 font-serif">Métricas por Categoria</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[400px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={portfolioData.categories} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e5e5" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#78716c' }} dy={10} />
                  <YAxis yAxisId="left" orientation="left" stroke="#D4AF37" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} tickFormatter={(val) => `R$${val/1000}k`} />
                  <YAxis yAxisId="right" orientation="right" stroke="#885C23" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} tickFormatter={(val) => `R$${val/1000}k`} />
                  <Tooltip 
                    cursor={{fill: '#fbf9f1'}}
                    contentStyle={{ borderRadius: '8px', border: '1px solid #eadeb5', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    formatter={(value: number, name: string) => [formatCurrency(value), name === 'ticketMedio' ? 'Tícket Médio' : name.charAt(0).toUpperCase() + name.slice(1)]}
                  />
                  <Legend verticalAlign="bottom" height={36} iconType="circle" />
                  <Bar yAxisId="left" dataKey="faturamento" name="Faturamento" fill="#D4AF37" radius={[4, 4, 0, 0]} />
                  <Bar yAxisId="left" dataKey="custos" name="Custos" fill="#EADEB5" radius={[4, 4, 0, 0]} />
                  <Bar yAxisId="right" dataKey="ticketMedio" name="Tícket Médio" fill="#885C23" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Scatter Plot (Matrix) */}
        <Card className="border-gold-200 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base font-semibold text-stone-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-serif">
              <span>Matriz de Margem vs. Volume</span>
              <div className="flex flex-wrap gap-3 text-xs font-normal font-sans">
                <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-[#dcfce7]"></div> Estrelas</span>
                <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-[#dbeafe]"></div> ↑ Oportunidades</span>
                <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-[#fef9c3]"></div> → Otimizar</span>
                <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-[#fee2e2]"></div> Abacaxis</span>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[400px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
                  <XAxis 
                    type="number" 
                    dataKey="margem" 
                    name="Margem" 
                    tick={{ fontSize: 12, fill: '#78716c' }} 
                    label={{ value: 'Margem (%)', position: 'insideBottom', offset: -10, fontSize: 12, fill: '#78716c' }} 
                    domain={[0, 100]}
                  />
                  <YAxis 
                    type="number" 
                    dataKey="volume" 
                    name="Volume" 
                    tick={{ fontSize: 12, fill: '#78716c' }} 
                    label={{ value: 'Volume de Vendas (Qtd)', angle: -90, position: 'insideLeft', fontSize: 12, fill: '#78716c' }} 
                    domain={[0, maxVolume]}
                  />
                  <ZAxis type="category" dataKey="name" name="Procedimento" />
                  
                  {/* Quadrant Backgrounds */}
                  {/* @ts-ignore */}
                  <ReferenceArea x1={targetMargin} x2={100} y1={targetVolume} y2={maxVolume} fill="#dcfce7" fillOpacity={0.4} /> {/* Q1: Estrelas */}
                  {/* @ts-ignore */}
                  <ReferenceArea x1={targetMargin} x2={100} y1={0} y2={targetVolume} fill="#dbeafe" fillOpacity={0.4} /> {/* Q2: Oportunidades */}
                  {/* @ts-ignore */}
                  <ReferenceArea x1={0} x2={targetMargin} y1={targetVolume} y2={maxVolume} fill="#fef9c3" fillOpacity={0.4} /> {/* Q3: Otimizar */}
                  {/* @ts-ignore */}
                  <ReferenceArea x1={0} x2={targetMargin} y1={0} y2={targetVolume} fill="#fee2e2" fillOpacity={0.4} /> {/* Q4: Abacaxis */}

                  <Tooltip content={<CustomTooltip />} cursor={{ strokeDasharray: '3 3' }} />
                  
                  {/* Crosshairs */}
                  <ReferenceLine x={targetMargin} stroke="#a8a29e" strokeDasharray="3 3" label={{ position: 'top', value: 'Média Margem', fill: '#a8a29e', fontSize: 10 }} />
                  <ReferenceLine y={targetVolume} stroke="#a8a29e" strokeDasharray="3 3" label={{ position: 'right', value: 'Média Vol.', fill: '#a8a29e', fontSize: 10 }} />
                  
                  <Scatter 
                    name="Serviços" 
                    data={portfolioData.services} 
                    shape={<CustomShape targetMargin={targetMargin} targetVolume={targetVolume} />} 
                  />
                </ScatterChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
