import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Wallet, Car, Clock, TrendingUp, Receipt, ArrowDownCircle } from "lucide-react";
import { useLanguage } from '@/lib/LanguageContext';

export default function SalarySummaryCard({ settings, totalOtPay, totalOtHours, totalExpenses = 0, totalAdvances = 0 }) {
  const { t } = useLanguage();
  const baseSalary = settings?.base_salary || 10000;
  const transport = settings?.transport_allowance || 250;
  const grandTotal = baseSalary + transport + totalOtPay + totalExpenses - totalAdvances;

  const otHoursDisplay = totalOtHours > 0
    ? `${Math.floor(totalOtHours)}h ${Math.round((totalOtHours % 1) * 60)}m`
    : '0h';

  return (
    <Card className="bg-gradient-to-br from-slate-800 to-slate-900 text-white border-0 shadow-xl">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-medium text-slate-200 flex items-center gap-2">
          <TrendingUp className="w-5 h-5" />
          {t('summaryCard.title')}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {/* Compact tiles: 2 per row on mobile, all 5 in a row on desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-2">
          <div className="bg-white/10 rounded-lg p-2.5 backdrop-blur-sm">
            <div className="flex items-center gap-1 text-slate-300 text-[11px] mb-0.5">
              <Wallet className="w-3 h-3 flex-shrink-0" />
              <span>{t('summaryCard.baseSalary')}</span>
            </div>
            <p className="text-base font-semibold">₪{baseSalary.toLocaleString()}</p>
          </div>
          <div className="bg-white/10 rounded-lg p-2.5 backdrop-blur-sm">
            <div className="flex items-center gap-1 text-slate-300 text-[11px] mb-0.5">
              <Car className="w-3 h-3 flex-shrink-0" />
              <span>{t('summaryCard.transport')}</span>
            </div>
            <p className="text-base font-semibold">₪{transport.toLocaleString()}</p>
          </div>
          <div className="bg-white/10 rounded-lg p-2.5 backdrop-blur-sm">
            <div className="flex items-center gap-1 text-slate-300 text-[11px] mb-0.5">
              <Clock className="w-3 h-3 flex-shrink-0" />
              <span>{t('summaryCard.overtimePay')}</span>
            </div>
            <p className="text-base font-semibold text-emerald-400">+₪{totalOtPay.toLocaleString()}</p>
            {totalOtHours > 0 && (
              <p className="text-[10px] text-slate-400 mt-0.5">{t('summaryCard.worked', { hours: otHoursDisplay })}</p>
            )}
          </div>
          <div className="bg-white/10 rounded-lg p-2.5 backdrop-blur-sm">
            <div className="flex items-center gap-1 text-slate-300 text-[11px] mb-0.5">
              <Receipt className="w-3 h-3 flex-shrink-0" />
              <span>{t('summaryCard.expenses')}</span>
            </div>
            <p className="text-base font-semibold text-orange-400">+₪{totalExpenses.toLocaleString()}</p>
          </div>
          <div className="bg-white/10 rounded-lg p-2.5 backdrop-blur-sm">
            <div className="flex items-center gap-1 text-slate-300 text-[11px] mb-0.5">
              <ArrowDownCircle className="w-3 h-3 flex-shrink-0" />
              <span>{t('summaryCard.advances')}</span>
            </div>
            <p className="text-base font-semibold text-red-400">−₪{totalAdvances.toLocaleString()}</p>
          </div>
        </div>

        <div className="border-t border-white/20 pt-3">
          <div className="flex justify-between items-center">
            <span className="text-slate-300 text-sm">{t('summaryCard.grandTotal')}</span>
            <span className="text-3xl font-bold">₪{grandTotal.toLocaleString()}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}