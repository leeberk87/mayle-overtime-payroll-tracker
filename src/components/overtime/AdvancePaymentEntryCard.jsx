import React, { useState } from 'react';
import { format } from 'date-fns';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Trash2, FileText, Pencil } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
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
    <Card className="bg-card border-border shadow-sm hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className="text-sm font-medium text-foreground">
                {format(parsedDate, 'EEE, MMM d')}
              </span>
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

            <div className="flex items-center gap-4">
              <div className="text-red-600 dark:text-red-500 font-semibold">
                −₪{Math.round(entry.amount || 0)}
              </div>
            </div>

            {entry.description && (
              <div className="mt-2 flex items-start gap-1.5 text-muted-foreground text-xs">
                <FileText className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
                <span className="line-clamp-2">{entry.description}</span>
              </div>
            )}
          </div>

          <div className="flex gap-1">
            {!entry.deletion_requested && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onEdit(entry)}
                className="text-muted-foreground hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30"
              >
                <Pencil className="w-4 h-4" />
              </Button>
            )}

            {isAdmin ? (
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <button className="flex items-center justify-center w-11 h-11 rounded-full text-muted-foreground hover:bg-red-50 dark:hover:bg-red-900/30 hover:text-red-500 transition-colors -mr-2">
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
                  <button className="flex items-center justify-center w-11 h-11 rounded-full text-muted-foreground hover:bg-red-50 dark:hover:bg-red-900/30 hover:text-red-500 transition-colors -mr-2">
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
      </CardContent>
    </Card>
  );
}