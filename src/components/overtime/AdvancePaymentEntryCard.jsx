import React, { useState } from 'react';
import { format } from 'date-fns';
import { Wallet, Pencil, Trash2 } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { useLanguage } from '@/lib/LanguageContext';

export default function AdvancePaymentEntryCard({ entry, onDelete, onEdit, onRequestDeletion, isAdmin }) {
  const [deletionReason, setDeletionReason] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const { t } = useLanguage();

  const dateStr = entry.date?.split('T')[0] || entry.date;
  const [year, month, day] = (dateStr || '').split('-').map(Number);
  const parsedDate = year ? new Date(year, month - 1, day) : new Date();

  const handleRequestDeletion = () => {
    onRequestDeletion(entry.id, deletionReason);
    setDeletionReason('');
    setDialogOpen(false);
  };

  return (
    <div className="bg-card rounded-xl border border-border p-4 flex items-start justify-between shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start gap-3">
        <div className="p-2 bg-red-50 dark:bg-red-950/30 rounded-lg mt-0.5 flex-shrink-0">
          <span className="text-[10px] font-medium text-red-600 dark:text-red-500 uppercase tracking-wide">{t('advanceCard.paymentLabel')}</span>
        </div>
        <div>
          <p className="text-sm font-medium text-foreground">{format(parsedDate, 'EEE, MMM d')}</p>
          <div className="flex items-center gap-1.5 mt-0.5 text-muted-foreground text-xs">
            <Wallet className="w-3.5 h-3.5 flex-shrink-0" />
            <span className="line-clamp-2">{entry.description}</span>
          </div>
          <div className="flex items-center gap-2 mt-1 flex-wrap">
            {entry.status === 'pending' && (
              <span className="text-xs bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-500 px-2 py-0.5 rounded-full font-medium">{t('advanceCard.pending')}</span>
            )}
            {entry.status === 'declined' && (
              <span className="text-xs bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-500 px-2 py-0.5 rounded-full font-medium">{t('advanceCard.declined')}</span>
            )}
            {entry.deletion_requested && (
              <span className="text-xs bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-500 px-2 py-0.5 rounded-full font-medium">{t('advanceCard.deletionRequested')}</span>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <span className="font-bold text-red-600 dark:text-red-500 text-base whitespace-nowrap">−₪{Math.round(entry.amount || 0)}</span>

        {!entry.deletion_requested && (
          <button onClick={() => onEdit(entry)} className="flex items-center justify-center w-11 h-11 rounded-full text-muted-foreground hover:bg-blue-50 dark:hover:bg-blue-900/30 hover:text-blue-600 transition-colors">
            <Pencil className="w-4 h-4" />
          </button>
        )}

        {isAdmin ? (
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <button className="flex items-center justify-center w-11 h-11 rounded-full text-muted-foreground hover:bg-red-50 dark:hover:bg-red-900/30 hover:text-red-500 transition-colors">
                <Trash2 className="w-4 h-4" />
              </button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>{t('advanceCard.deleteTitle')}</AlertDialogTitle>
                <AlertDialogDescription>{t('advanceCard.deleteDesc')}</AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>{t('advanceCard.cancel')}</AlertDialogCancel>
                <AlertDialogAction onClick={() => onDelete(entry.id)} className="bg-red-500 hover:bg-red-600">{t('advanceCard.delete')}</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        ) : !entry.deletion_requested ? (
          <AlertDialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <AlertDialogTrigger asChild>
              <button className="flex items-center justify-center w-11 h-11 rounded-full text-muted-foreground hover:bg-red-50 dark:hover:bg-red-900/30 hover:text-red-500 transition-colors">
                <Trash2 className="w-4 h-4" />
              </button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>{t('advanceCard.requestDeletionTitle')}</AlertDialogTitle>
                <AlertDialogDescription>{t('advanceCard.requestDeletionDesc')}</AlertDialogDescription>
              </AlertDialogHeader>
              <Textarea
                placeholder={t('advanceCard.deletionReasonPlaceholder')}
                value={deletionReason}
                onChange={(e) => setDeletionReason(e.target.value)}
                rows={3}
                className="mx-6 mb-2 text-sm"
              />
              <AlertDialogFooter>
                <AlertDialogCancel>{t('advanceCard.cancel')}</AlertDialogCancel>
                <AlertDialogAction
                  onClick={handleRequestDeletion}
                  disabled={!deletionReason.trim()}
                  className="bg-red-500 hover:bg-red-600"
                >
                  {t('advanceCard.submitRequest')}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        ) : null}
      </div>
    </div>
  );
}