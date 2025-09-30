import React, { useState, useMemo } from "react";

// Simulador simples de Orçamento x Vendas para Shopee Ads
// Component React export default
// Usa Tailwind para estilização. Assume presença de recharts disponível no ambiente.

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend
} from "recharts";

export default function BudgetSimulator() {
  const [price, setPrice] = useState(59);
  const [roasMin, setRoasMin] = useState(4.45);
  const [roasMax, setRoasMax] = useState(7.9);
  const [dailyBudget, setDailyBudget] = useState(20);
  const [days, setDays] = useState(30);

  const budgets = [20, 50, 100, 200, 500];

  const results = useMemo(() => {
    const calc = (budget) => {
      const revenueMin = +(budget * roasMin).toFixed(2);
      const revenueMax = +(budget * roasMax).toFixed(2);
      const unitsMinDay = +(revenueMin / price).toFixed(2);
      const unitsMaxDay = +(revenueMax / price).toFixed(2);
      const revenueMinMonth = +(revenueMin * days).toFixed(2);
      const revenueMaxMonth = +(revenueMax * days).toFixed(2);
      const unitsMinMonth = +(unitsMinDay * days).toFixed(0);
      const unitsMaxMonth = +(unitsMaxDay * days).toFixed(0);
      return {
        budget,
        revenueMin,
        revenueMax,
        unitsMinDay,
        unitsMaxDay,
        revenueMinMonth,
        revenueMaxMonth,
        unitsMinMonth,
        unitsMaxMonth
      };
    };

    return budgets.map(calc);
  }, [price, roasMin, roasMax, days]);

  const current = useMemo(() => {
    const revMin = +(dailyBudget * roasMin).toFixed(2);
    const revMax = +(dailyBudget * roasMax).toFixed(2);
    const unitsMinDay = +(revMin / price).toFixed(2);
    const unitsMaxDay = +(revMax / price).toFixed(2);
    return {
      revMin,
      revMax,
      unitsMinDay,
      unitsMaxDay,
      revMinMonth: +(revMin * days).toFixed(2),
      revMaxMonth: +(revMax * days).toFixed(2),
      unitsMinMonth: +(unitsMinDay * days).toFixed(0),
      unitsMaxMonth: +(unitsMaxDay * days).toFixed(0)
    };
  }, [dailyBudget, roasMin, roasMax, price, days]);

  const chartData = results.map((r) => ({
    budget: `R$ ${r.budget}`,
    "Min Faturamento/dia": r.revenueMin,
    "Max Faturamento/dia": r.revenueMax
  }));

  return (
    <div className="p-6 max-w-5xl mx-auto bg-white rounded-2xl shadow-md">
      <header className="mb-6">
        <h1 className="text-2xl font-semibold">Simulador de Orçamento — Shopee Ads</h1>
        <p className="text-sm text-gray-600 mt-1">Veja estimativa de faturamento e unidades com base no ROAS.</p>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-3">
          <label className="block text-sm font-medium">Preço do produto (R$)</label>
          <input type="number" value={price} onChange={(e) => setPrice(Number(e.target.value))} className="w-full p-2 border rounded" />

          <label className="block text-sm font-medium mt-2">ROAS mínimo (ex: 4.45)</label>
          <input type="number" step="0.01" value={roasMin} onChange={(e) => setRoasMin(Number(e.target.value))} className="w-full p-2 border rounded" />

          <label className="block text-sm font-medium mt-2">ROAS máximo (ex: 7.90)</label>
          <input type="number" step="0.01" value={roasMax} onChange={(e) => setRoasMax(Number(e.target.value))} className="w-full p-2 border rounded" />
        </div>

        <div className="space-y-3">
          <label className="block text-sm font-medium">Orçamento diário (R$)</label>
          <input type="number" value={dailyBudget} onChange={(e) => setDailyBudget(Number(e.target.value))} className="w-full p-2 border rounded" />

          <label className="block text-sm font-medium mt-2">Período (dias)</label>
          <input type="number" value={days} onChange={(e) => setDays(Number(e.target.value))} className="w-full p-2 border rounded" />

          <div className="mt-4">
            <div className="bg-gray-100 p-3 rounded">
              <div className="text-xs text-gray-500">Estimativa (com orçamento atual)</div>
              <div className="text-lg font-bold">Faturamento/dia: R$ {current.revMin} — R$ {current.revMax}</div>
              <div className="text-sm">Unidades/dia: {current.unitsMinDay} — {current.unitsMaxDay}</div>
              <div className="text-sm mt-2">Faturamento/{days} dias: R$ {current.revMinMonth} — R$ {current.revMaxMonth}</div>
              <div className="text-sm">Unidades/{days} dias: {current.unitsMinMonth} — {current.unitsMaxMonth}</div>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-6">
        <h2 className="font-semibold mb-3">Simulações rápidas</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {results.map((r) => (
            <div key={r.budget} className="p-3 border rounded">
              <div className="text-sm text-gray-500">Orçamento diário: R$ {r.budget}</div>
              <div className="text-md font-bold">Faturamento/dia: R$ {r.revenueMin} — R$ {r.revenueMax}</div>
              <div className="text-sm">Unidades/dia: {r.unitsMinDay} — {r.unitsMaxDay}</div>
              <div className="text-xs text-gray-500 mt-2">Mês ({days}d): R$ {r.revenueMinMonth} — R$ {r.revenueMaxMonth} • Unidades: {r.unitsMinMonth} — {r.unitsMaxMonth}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-6">
        <h2 className="font-semibold mb-3">Gráfico: Orçamento x Faturamento/dia</h2>
        <div className="w-full h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="budget" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="Min Faturamento/dia" stackId="a" />
              <Bar dataKey="Max Faturamento/dia" stackId="a" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      <footer className="text-sm text-gray-600 mt-6">
        Observações: as estimativas são lineares com base no ROAS informado pela plataforma. Resultados reais podem variar por qualidade do anúncio, estoque, sazonalidade e público-alvo.
      </footer>
    </div>
  );
}
