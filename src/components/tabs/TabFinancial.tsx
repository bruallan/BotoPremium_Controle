import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Wallet, CreditCard, Receipt } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { financialData, portfolioData } from '@/src/data/mockData';

function formatCurrency(value: number) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
}

const COLORS_PAYMENT = ['#885C23', '#AA7A28', '#D4AF59', '#EADEB5'];
const COLORS_ANTECIPATION = ['#885C23', '#EADEB5'];

function MetricCard({ title, value, icon: Icon, subtext }: any) {
  return (
    <Card className="bg-white border-gold-200 shadow-sm hover:shadow-md transition-shadow">
      <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
        <CardTitle className="text-sm font-medium text-stone-500">{title}</CardTitle>
        <div className="p-2 rounded-full bg-gold-50">
          <Icon className="w-4 h-4 text-gold-600" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold font-serif text-stone-800">{value}</div>
        {subtext && <p className="text-xs text-stone-500 mt-1">{subtext}</p>}
      </CardContent>
    </Card>
  );
}

export function TabFinancial() {
  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <MetricCard title="Lançamentos em Aberto" value={formatCurrency(financialData.lancamentosAbertos)} icon={Wallet} />
        <MetricCard title="Parcelamento Médio" value={`${financialData.parcelamentoMedio} meses`} icon={CreditCard} />
        <MetricCard title="Custos dos Insumos" value={formatCurrency(financialData.custosInsumos)} icon={Receipt} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Payment Methods Pie Chart */}
        <Card className="border-gold-200 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base font-semibold text-stone-800 font-serif text-center">Formas de Pagamento</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[250px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={financialData.pagamento} cx="50%" cy="50%" outerRadius={80} dataKey="value">
                    {financialData.pagamento.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS_PAYMENT[index % COLORS_PAYMENT.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value: number) => formatCurrency(value)} contentStyle={{ borderRadius: '8px', border: '1px solid #eadeb5', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                  <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: '12px', color: '#57534e' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Anticipation Donut Chart */}
        <Card className="border-gold-200 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base font-semibold text-stone-800 font-serif text-center">Indicador de Antecipação (Vendas Parceladas)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[250px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={financialData.antecipacao} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                    {financialData.antecipacao.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS_ANTECIPATION[index % COLORS_ANTECIPATION.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value: number) => `${value}%`} contentStyle={{ borderRadius: '8px', border: '1px solid #eadeb5', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                  <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: '12px', color: '#57534e' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Analytical Table */}
      <Card className="border-gold-200 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base font-semibold text-stone-800 font-serif">Tabela Analítica de Procedimentos</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent border-gold-100">
                <TableHead className="font-semibold text-stone-800">Procedimento</TableHead>
                <TableHead className="text-right font-semibold text-stone-800">Receita Bruta</TableHead>
                <TableHead className="text-right font-semibold text-stone-800">Custo Insumo</TableHead>
                <TableHead className="text-right font-semibold text-stone-800">Lucro Líquido</TableHead>
                <TableHead className="text-right font-semibold text-stone-800">Margem</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {portfolioData.services.map((row, i) => {
                // Mocking revenue and cost based on margin and volume
                const revenue = row.volume * 1500; // Mock average price
                const profit = revenue * (row.margem / 100);
                const cost = revenue - profit;
                
                return (
                  <TableRow key={i} className="border-stone-100">
                    <TableCell className="font-medium text-stone-700">{row.name}</TableCell>
                    <TableCell className="text-right text-stone-900">{formatCurrency(revenue)}</TableCell>
                    <TableCell className="text-right text-rose-600">{formatCurrency(cost)}</TableCell>
                    <TableCell className="text-right text-emerald-600 font-medium">{formatCurrency(profit)}</TableCell>
                    <TableCell className="text-right">
                      <Badge variant="outline" className={`font-normal ${row.margem >= 60 ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-amber-50 text-amber-700 border-amber-200'}`}>
                        {row.margem}%
                      </Badge>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
