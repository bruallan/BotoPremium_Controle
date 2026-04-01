import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Checkbox } from '@/components/ui/checkbox';
import { CalendarIcon, RefreshCw, Sparkles, AlertCircle } from 'lucide-react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { DateRange } from 'react-day-picker';

import { TabOverview } from './tabs/TabOverview';
import { TabMarketing } from './tabs/TabMarketing';
import { TabOperational } from './tabs/TabOperational';
import { TabFinancial } from './tabs/TabFinancial';
import { TabPortfolio } from './tabs/TabPortfolio';

import { regions, units } from '@/src/data/mockData';

function MultiSelect({ title, options, selected, onChange }: { title: string, options: string[], selected: string[], onChange: (val: string[]) => void }) {
  const allSelected = selected.length === options.length;

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" className="w-[200px] justify-between border-gold-300 text-stone-700 hover:bg-gold-50 hover:text-gold-800">
          <span className="truncate">{selected.length > 0 ? `${title} (${selected.length})` : title}</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[220px] p-0 border-gold-200 shadow-lg" align="start">
        <div className="max-h-[300px] overflow-y-auto p-3 space-y-3 bg-white">
          <div className="flex items-center space-x-2 pb-2 border-b border-gold-100">
            <Checkbox 
              id={`all-${title}`} 
              checked={allSelected}
              onCheckedChange={(checked) => {
                if (checked) onChange(options);
                else onChange([]);
              }}
              className="border-gold-400 text-gold-600 focus-visible:ring-gold-500 data-[state=checked]:bg-gold-500 data-[state=checked]:border-gold-500"
            />
            <label htmlFor={`all-${title}`} className="text-sm font-medium leading-none text-stone-700 cursor-pointer">
              Selecionar Todos
            </label>
          </div>
          {options.map(opt => (
            <div key={opt} className="flex items-center space-x-2">
              <Checkbox 
                id={opt} 
                checked={selected.includes(opt)}
                onCheckedChange={(checked) => {
                  if (checked) onChange([...selected, opt]);
                  else onChange(selected.filter(x => x !== opt));
                }}
                className="border-gold-400 text-gold-600 focus-visible:ring-gold-500 data-[state=checked]:bg-gold-500 data-[state=checked]:border-gold-500"
              />
              <label htmlFor={opt} className="text-sm font-medium leading-none text-stone-700 cursor-pointer">
                {opt}
              </label>
            </div>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
}

export function Dashboard() {
  const [lastRefresh] = useState(new Date());
  const [period, setPeriod] = useState('7d');
  const [date, setDate] = useState<DateRange | undefined>({
    from: new Date(2026, 3, 1),
    to: new Date(2026, 3, 7),
  });
  
  const [selectedRegions, setSelectedRegions] = useState<string[]>([]);
  const [selectedUnits, setSelectedUnits] = useState<string[]>([]);

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 flex flex-col font-sans">
      {/* Dados Fictícios Tag */}
      <div className="bg-gold-500 text-white text-xs font-medium py-1.5 px-4 text-center flex items-center justify-center gap-2 shadow-sm">
        <AlertCircle className="w-3.5 h-3.5" />
        <span>Aviso: Todos os dados apresentados neste painel são fictícios.</span>
      </div>

      {/* Global Header & Filters */}
      <header className="bg-white border-b border-gold-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-[1600px] mx-auto px-4 py-4 flex flex-col xl:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-gold-400 to-gold-600 rounded-xl flex items-center justify-center text-white shadow-md">
              <Sparkles className="w-5 h-5" />
            </div>
            <h1 className="text-2xl font-serif font-semibold text-stone-800 tracking-tight">Painel Operacional</h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 bg-stone-50 px-2 py-1.5 rounded-md border border-gold-200">
              <CalendarIcon className="w-4 h-4 text-gold-600 ml-2" />
              <Select value={period} onValueChange={setPeriod}>
                <SelectTrigger className="h-8 border-0 bg-transparent shadow-none focus:ring-0 p-2 w-[140px] text-stone-700 font-medium">
                  <SelectValue placeholder="Período" />
                </SelectTrigger>
                <SelectContent className="border-gold-200">
                  <SelectItem value="hoje">Hoje</SelectItem>
                  <SelectItem value="7d">Últimos 7 dias</SelectItem>
                  <SelectItem value="mes">Mês atual</SelectItem>
                  <SelectItem value="personalizado">Personalizado</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {period === 'personalizado' && (
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="border-gold-300 text-stone-700 hover:bg-gold-50 hover:text-gold-800">
                    {date?.from ? (
                      date.to ? (
                        <>
                          {format(date.from, "dd/MM/yyyy")} - {format(date.to, "dd/MM/yyyy")}
                        </>
                      ) : (
                        format(date.from, "dd/MM/yyyy")
                      )
                    ) : (
                      <span>Selecione as datas</span>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0 border-gold-200" align="start">
                  <Calendar
                    initialFocus
                    mode="range"
                    defaultMonth={date?.from}
                    selected={date}
                    onSelect={setDate}
                    numberOfMonths={2}
                    locale={ptBR}
                    className="bg-white"
                  />
                </PopoverContent>
              </Popover>
            )}

            <MultiSelect 
              title="Regiões" 
              options={regions} 
              selected={selectedRegions} 
              onChange={setSelectedRegions} 
            />

            <MultiSelect 
              title="Unidades" 
              options={units} 
              selected={selectedUnits} 
              onChange={setSelectedUnits} 
            />
          </div>

          <div className="flex items-center gap-2 text-xs text-stone-500 bg-stone-50 border border-stone-200 px-3 py-2 rounded-md shadow-inner">
            <RefreshCw className="w-3 h-3 text-gold-600" />
            <span>Atualizado: {format(lastRefresh, "dd/MM/yyyy HH:mm", { locale: ptBR })}</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-[1600px] w-full mx-auto p-4 md:p-6">
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="bg-white border border-gold-200 p-1 rounded-lg w-full justify-start overflow-x-auto flex-nowrap h-auto shadow-sm">
            <TabsTrigger value="overview" className="px-5 py-2.5 text-stone-600 data-[state=active]:bg-gold-50 data-[state=active]:text-gold-800 data-[state=active]:font-semibold rounded-md transition-all">Visão Geral</TabsTrigger>
            <TabsTrigger value="marketing" className="px-5 py-2.5 text-stone-600 data-[state=active]:bg-gold-50 data-[state=active]:text-gold-800 data-[state=active]:font-semibold rounded-md transition-all">Marketing & Comercial</TabsTrigger>
            <TabsTrigger value="operational" className="px-5 py-2.5 text-stone-600 data-[state=active]:bg-gold-50 data-[state=active]:text-gold-800 data-[state=active]:font-semibold rounded-md transition-all">Operacional & Agenda</TabsTrigger>
            <TabsTrigger value="financial" className="px-5 py-2.5 text-stone-600 data-[state=active]:bg-gold-50 data-[state=active]:text-gold-800 data-[state=active]:font-semibold rounded-md transition-all">Financeiro</TabsTrigger>
            <TabsTrigger value="portfolio" className="px-5 py-2.5 text-stone-600 data-[state=active]:bg-gold-50 data-[state=active]:text-gold-800 data-[state=active]:font-semibold rounded-md transition-all">Matriz Estratégica</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="m-0 focus-visible:outline-none">
            <TabOverview />
          </TabsContent>
          <TabsContent value="marketing" className="m-0 focus-visible:outline-none">
            <TabMarketing />
          </TabsContent>
          <TabsContent value="operational" className="m-0 focus-visible:outline-none">
            <TabOperational />
          </TabsContent>
          <TabsContent value="financial" className="m-0 focus-visible:outline-none">
            <TabFinancial />
          </TabsContent>
          <TabsContent value="portfolio" className="m-0 focus-visible:outline-none">
            <TabPortfolio />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
