import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Users, Clock, Target, DollarSign, Trophy, Award } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { marketingData, consultantsRanking, sellersRanking } from '@/src/data/mockData';

function formatCurrency(value: number) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
}

const COLORS = ['#D4AF37', '#885C23', '#EADEB5', '#613E22'];

function MetricCard({ title, value, icon: Icon, subtext }: any) {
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
        {subtext && <p className="text-xs text-stone-500 mt-1">{subtext}</p>}
      </CardContent>
    </Card>
  );
}

export function TabMarketing() {
  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard title="Total de Leads" value={marketingData.totalLeads} icon={Users} />
        <MetricCard title="CPL Médio (Tráfego)" value={formatCurrency(marketingData.cplOrigin.trafego)} icon={DollarSign} subtext="Indicação: R$ 5,00 | Orgânico: R$ 0,00" />
        <MetricCard title="Tempo Médio Lead-Agendamento" value={marketingData.tempoLeadAgendamento} icon={Clock} />
        <MetricCard title="Tempo Médio Agendamento-Venda" value={marketingData.tempoAgendamentoVenda} icon={Target} />
      </div>

      {/* Composition Charts */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-gold-200 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base font-semibold text-stone-800 text-center font-serif">Leads por Origem</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[250px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={marketingData.leadsByOrigin} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                    {marketingData.leadsByOrigin.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #eadeb5', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                  <Legend verticalAlign="bottom" height={36} iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="border-gold-200 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base font-semibold text-stone-800 text-center font-serif">Faturamento por Origem</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[250px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={marketingData.faturamentoByOrigin} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                    {marketingData.faturamentoByOrigin.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value: number) => formatCurrency(value)} contentStyle={{ borderRadius: '8px', border: '1px solid #eadeb5', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                  <Legend verticalAlign="bottom" height={36} iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="border-gold-200 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base font-semibold text-stone-800 text-center font-serif">Tipo de Venda</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[250px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={marketingData.salesByType} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                    {marketingData.salesByType.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={['#D4AF37', '#885C23'][index % 2]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #eadeb5', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                  <Legend verticalAlign="bottom" height={36} iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Rankings */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-gold-200 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base font-semibold text-stone-800 font-serif">Ranking de Consultores (Agendamentos)</CardTitle>
            <Trophy className="w-5 h-5 text-gold-500" />
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent border-gold-100">
                  <TableHead className="font-semibold text-stone-800">Consultor</TableHead>
                  <TableHead className="text-right font-semibold text-stone-800">Agendamentos</TableHead>
                  <TableHead className="text-right font-semibold text-stone-800">Origem Predominante</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[...consultantsRanking].sort((a, b) => b.agendamentos - a.agendamentos).map((row, i) => (
                  <TableRow key={i} className="border-stone-100">
                    <TableCell className="font-medium text-stone-700">{row.name}</TableCell>
                    <TableCell className="text-right text-stone-900 font-bold">{row.agendamentos}</TableCell>
                    <TableCell className="text-right">
                      <Badge variant="outline" className="font-normal bg-gold-50 text-gold-800 border-gold-200">
                        {row.origin}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="border-gold-200 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base font-semibold text-stone-800 font-serif">Ranking de Vendedores (Vendas)</CardTitle>
            <Award className="w-5 h-5 text-gold-500" />
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent border-gold-100">
                  <TableHead className="font-semibold text-stone-800">Vendedor</TableHead>
                  <TableHead className="text-right font-semibold text-stone-800">Qtd Vendas</TableHead>
                  <TableHead className="text-right font-semibold text-stone-800">Tícket Médio</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[...sellersRanking].sort((a, b) => b.vendas - a.vendas).map((row, i) => (
                  <TableRow key={i} className="border-stone-100">
                    <TableCell className="font-medium text-stone-700">{row.name}</TableCell>
                    <TableCell className="text-right text-stone-900 font-bold">{row.vendas}</TableCell>
                    <TableCell className="text-right text-stone-600">{formatCurrency(row.ticketMedio)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
