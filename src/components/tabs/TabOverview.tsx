import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ArrowDownIcon, ArrowUpIcon, DollarSign, Users, Target, TrendingUp, BarChart3 } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { overviewData, timeSeriesData, funnelData, rankingData } from '@/src/data/mockData';

function formatCurrency(value: number) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
}

function MetricCard({ title, value, icon: Icon, trend, trendValue }: any) {
  const isPositive = trend > 0;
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
        <p className={`text-xs flex items-center mt-1 ${isPositive ? 'text-emerald-600' : 'text-rose-600'}`}>
          {isPositive ? <ArrowUpIcon className="w-3 h-3 mr-1" /> : <ArrowDownIcon className="w-3 h-3 mr-1" />}
          {Math.abs(trend)}% {trendValue}
        </p>
      </CardContent>
    </Card>
  );
}

export function TabOverview() {
  const [timeView, setTimeView] = useState('mensal');

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <MetricCard title="Faturamento Total" value={formatCurrency(overviewData.faturamentoTotal)} icon={DollarSign} trend={overviewData.faturamentoMoM} trendValue="vs mês anterior" />
        <MetricCard title="Vendas Totais" value={overviewData.vendasTotais} icon={Target} trend={overviewData.vendasMoM} trendValue="vs mês anterior" />
        <MetricCard title="Tícket Médio" value={formatCurrency(overviewData.ticketMedio)} icon={TrendingUp} trend={overviewData.ticketMoM} trendValue="vs mês anterior" />
        <MetricCard title="CAC" value={formatCurrency(overviewData.cac)} icon={Users} trend={overviewData.cacMoM} trendValue="vs mês anterior" />
        <MetricCard title="CPL Médio" value={formatCurrency(overviewData.cpl)} icon={BarChart3} trend={overviewData.cplMoM} trendValue="vs mês anterior" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Time-Series Chart */}
        <Card className="lg:col-span-2 border-gold-200 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base font-semibold text-stone-800 font-serif">Evolução do Faturamento</CardTitle>
            <div className="flex bg-stone-50 p-1 rounded-md border border-gold-100">
              <Button variant="ghost" size="sm" className={`h-7 px-3 text-xs ${timeView === 'semanal' ? 'bg-white shadow-sm text-gold-700' : 'text-stone-500'}`} onClick={() => setTimeView('semanal')}>Semanal</Button>
              <Button variant="ghost" size="sm" className={`h-7 px-3 text-xs ${timeView === 'quinzenal' ? 'bg-white shadow-sm text-gold-700' : 'text-stone-500'}`} onClick={() => setTimeView('quinzenal')}>Quinzenal</Button>
              <Button variant="ghost" size="sm" className={`h-7 px-3 text-xs ${timeView === 'mensal' ? 'bg-white shadow-sm text-gold-700' : 'text-stone-500'}`} onClick={() => setTimeView('mensal')}>Mensal</Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={timeSeriesData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorFat" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#D4AF37" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e5e5" />
                  <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#78716c' }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#78716c' }} tickFormatter={(val) => `R$${val/1000}k`} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: '1px solid #eadeb5', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    formatter={(value: number) => [formatCurrency(value), 'Faturamento']}
                    labelFormatter={(label) => `Data: ${label}`}
                  />
                  <Area type="monotone" dataKey="faturamento" stroke="#D4AF37" strokeWidth={3} fillOpacity={1} fill="url(#colorFat)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Funnel Chart */}
        <Card className="border-gold-200 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base font-semibold text-stone-800 font-serif">Funil de Conversão</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={funnelData} layout="vertical" margin={{ top: 0, right: 30, left: 40, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#e5e5e5" />
                  <XAxis type="number" hide />
                  <YAxis dataKey="stage" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#57534e', fontWeight: 500 }} width={100} />
                  <Tooltip 
                    cursor={{fill: '#fbf9f1'}}
                    contentStyle={{ borderRadius: '8px', border: '1px solid #eadeb5', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="count" radius={[0, 4, 4, 0]} barSize={32}>
                    {funnelData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={['#eadeb5', '#dfc687', '#d4af59', '#aa7a28'][index % 4]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 text-center text-sm text-stone-500">
              Taxa Global (Leads → Vendas): <span className="font-bold text-gold-700">{((funnelData[3].count / funnelData[0].count) * 100).toFixed(1)}%</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Ranking Table */}
      <Card className="border-gold-200 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base font-semibold text-stone-800 font-serif">Ranking por Unidade</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent border-gold-100">
                <TableHead className="font-semibold text-stone-800">Unidade</TableHead>
                <TableHead className="text-right font-semibold text-stone-800">Faturamento</TableHead>
                <TableHead className="text-right font-semibold text-stone-800">Qtd Vendas</TableHead>
                <TableHead className="text-right font-semibold text-stone-800">Tícket Médio</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rankingData.map((row) => (
                <TableRow key={row.id} className="border-stone-100">
                  <TableCell className="font-medium text-stone-700">{row.unit}</TableCell>
                  <TableCell className="text-right text-stone-900 font-bold">{formatCurrency(row.faturamento)}</TableCell>
                  <TableCell className="text-right text-stone-600">{row.vendas}</TableCell>
                  <TableCell className="text-right text-stone-600">{formatCurrency(row.ticketMedio)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
