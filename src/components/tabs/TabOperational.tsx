import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { CalendarDays, Activity, CalendarX2, RefreshCcw, AlertTriangle, XCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { operationalData, heatmapData, agendamentosTable } from '@/src/data/mockData';

function MetricCard({ title, value, icon: Icon, suffix = "", alert = false }: any) {
  return (
    <Card className={`bg-white border-gold-200 shadow-sm hover:shadow-md transition-shadow ${alert ? 'border-l-4 border-l-rose-500' : ''}`}>
      <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
        <CardTitle className={`text-sm font-medium ${alert ? 'text-rose-600' : 'text-stone-500'}`}>{title}</CardTitle>
        <div className={`p-2 rounded-full ${alert ? 'bg-rose-50' : 'bg-gold-50'}`}>
          <Icon className={`w-4 h-4 ${alert ? 'text-rose-500' : 'text-gold-600'}`} />
        </div>
      </CardHeader>
      <CardContent>
        <div className={`text-2xl font-bold font-serif ${alert ? 'text-rose-600' : 'text-stone-800'}`}>{value}{suffix}</div>
      </CardContent>
    </Card>
  );
}

export function TabOperational() {
  // Simple heatmap color logic based on value
  const getHeatmapColor = (value: number) => {
    if (value > 200) return '#885C23'; // gold-700
    if (value > 150) return '#AA7A28'; // gold-600
    if (value > 100) return '#D4AF59'; // gold-400
    return '#F5F0DB'; // gold-100
  };

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
        <MetricCard title="Uso da Agenda" value={operationalData.ocupacao} suffix="%" icon={CalendarDays} />
        <MetricCard title="% Procedimentos" value={operationalData.procedimentos} suffix="%" icon={Activity} />
        <MetricCard title="Dias Zerados" value={operationalData.diasZerados} icon={CalendarX2} />
        <MetricCard title="Recorrência" value={operationalData.recorrencia} suffix="%" icon={RefreshCcw} />
        
        {/* Alert Cards */}
        <MetricCard title="Cancelamentos" value={operationalData.cancelamentos} icon={AlertTriangle} alert={true} />
        <MetricCard title="Agend. Excluídos" value={operationalData.excluidos} icon={XCircle} alert={true} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Heatmap / Bar Chart */}
        <Card className="lg:col-span-1 border-gold-200 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base font-semibold text-stone-800 font-serif">Comparecimentos por Dia</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={heatmapData} margin={{ top: 20, right: 0, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e5e5" />
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#78716c' }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#78716c' }} />
                  <Tooltip 
                    cursor={{fill: '#fbf9f1'}}
                    contentStyle={{ borderRadius: '8px', border: '1px solid #eadeb5', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="comparecimentos" radius={[4, 4, 0, 0]}>
                    {heatmapData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={getHeatmapColor(entry.comparecimentos)} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Detailed Table */}
        <Card className="lg:col-span-2 border-gold-200 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base font-semibold text-stone-800 font-serif">Agendamentos Detalhados</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent border-gold-100">
                  <TableHead className="font-semibold text-stone-800">Data</TableHead>
                  <TableHead className="font-semibold text-stone-800">Unidade</TableHead>
                  <TableHead className="font-semibold text-stone-800">Serviço</TableHead>
                  <TableHead className="text-right font-semibold text-stone-800">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {agendamentosTable.map((row) => (
                  <TableRow key={row.id} className="border-stone-100">
                    <TableCell className="text-stone-600">{row.data}</TableCell>
                    <TableCell className="font-medium text-stone-700">{row.unidade}</TableCell>
                    <TableCell className="text-stone-600">{row.servico}</TableCell>
                    <TableCell className="text-right">
                      <Badge variant="outline" className={`font-normal ${
                        row.status === 'Confirmado' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 
                        row.status === 'Pendente' ? 'bg-amber-50 text-amber-700 border-amber-200' : 
                        'bg-rose-50 text-rose-700 border-rose-200'
                      }`}>
                        {row.status}
                      </Badge>
                    </TableCell>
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
