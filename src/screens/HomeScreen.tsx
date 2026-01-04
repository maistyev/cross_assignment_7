import React, { useCallback, useMemo } from 'react';
import { View, ScrollView, StyleSheet, RefreshControl } from 'react-native';
import { useTheme } from 'react-native-paper';
import { AppText } from '@/components/ui/AppText';
import { AppCard } from '@/components/ui/AppCard';
import { TransactionItem } from '@/components/features/TransactionItem';
import { LoadingSpinner } from '@/components/features/LoadingSpinner';
import { ErrorMessage } from '@/components/features/ErrorMessage';
import { Transaction } from '@/types';
import { useExchangeRates } from '@/hooks/useExchangeRates';
import { useCurrencyConverter } from '@/hooks/useCurrencyConverter';
import { formatCurrency, getCurrencySymbol } from '@/constants/currencies';
import { useUserSettings } from '@/contexts';

// ==========================================
// MOCK ДАНІ
// ==========================================

const mockBalance = 5005;

const mockRecentTransactions: Transaction[] = [
  {
    id: '1',
    amount: 250,
    type: 'expense' as const,
    category_id: 'cat-1',
    category_name: 'Їжа',
    category_icon: '🍕',
    category_color: '#FF6B6B',
    date: Math.floor(Date.now() / 1000) - 3600, // 1 година тому
    note: 'Обід у кафе',
    created_at: Math.floor(Date.now() / 1000),
  },
  {
    id: '2',
    amount: 3000,
    type: 'income' as const,
    category_id: 'cat-2',
    category_name: 'Зарплата',
    category_icon: '💰',
    category_color: '#4CAF50',
    date: Math.floor(Date.now() / 1000) - 86400, // 1 день тому
    created_at: Math.floor(Date.now() / 1000),
  },
  {
    id: '3',
    amount: 150,
    type: 'expense' as const,
    category_id: 'cat-3',
    category_name: 'Транспорт',
    category_icon: '🚗',
    category_color: '#2196F3',
    date: Math.floor(Date.now() / 1000) - 172800, // 2 дні тому
    note: 'Заправка авто',
    created_at: Math.floor(Date.now() / 1000),
  },
  {
    id: '4',
    amount: 89,
    type: 'expense' as const,
    category_id: 'cat-4',
    category_name: 'Розваги',
    category_icon: '🎬',
    category_color: '#FF9800',
    date: Math.floor(Date.now() / 1000) - 259200, // 3 дні тому
    note: 'Кіно',
    created_at: Math.floor(Date.now() / 1000),
  },
  {
    id: '5',
    amount: 320,
    type: 'expense' as const,
    category_id: 'cat-5',
    category_name: 'Комунальні',
    category_icon: '💡',
    category_color: '#9C27B0',
    date: Math.floor(Date.now() / 1000) - 432000, // 5 днів тому
    note: 'Електроенергія',
    created_at: Math.floor(Date.now() / 1000),
  },
];

export const HomeScreen = () => {
  const theme = useTheme();
  
  const { settings } = useUserSettings();
  const selectedCurrency = settings.currency;

  // Завантаження курсів валют з автоматичним fetch
  const { data: exchangeRates, loading, error, refresh } = useExchangeRates();
  const { convert } = useCurrencyConverter(exchangeRates);

  /**
   * Конвертує суму з UAH у вибрану валюту
   */
  const convertAmount = useCallback((amount: number): number => {
    return convert(amount, 'UAH', selectedCurrency);
  }, [convert, selectedCurrency]);

  /**
   * Форматує суму з валютою
   */
  const formatAmount = useCallback((amount: number): string => {
    const convertedAmount = convertAmount(amount);
    return formatCurrency(convertedAmount, selectedCurrency);
  }, [convertAmount, selectedCurrency]);

  const convertedBalance = useMemo(() => {
    return convertAmount(mockBalance);
  }, [convertAmount, mockBalance, selectedCurrency, exchangeRates]);

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    header: {
      padding: 16,
      paddingTop: 48,
      backgroundColor: theme.colors.primary,
    },
    headerTitle: {
      color: '#FFF',
    },
    currencyInfo: {
      color: '#FFF',
      opacity: 0.8,
      marginTop: 4,
    },
    balanceCard: {
      margin: 16,
      padding: 20,
      alignItems: 'center',
    },
    balanceLabel: {
      color: theme.colors.onSurfaceVariant,
      marginBottom: 8,
    },
    balanceAmount: {
      color: theme.colors.primary,
      fontWeight: 'bold',
    },
    originalAmount: {
      color: theme.colors.onSurfaceVariant,
      marginTop: 4,
    },
    warningCard: {
      marginHorizontal: 16,
      marginBottom: 16,
      padding: 12,
      backgroundColor: theme.colors.errorContainer,
    },
    warningText: {
      color: theme.colors.onErrorContainer,
    },
    section: {
      margin: 16,
    },
    sectionTitle: {
      marginBottom: 12,
      color: theme.colors.onSurface,
    },
    transactionMeta: {
      paddingHorizontal: 16,
      paddingBottom: 8,
    },
    originalTransactionAmount: {
      color: theme.colors.onSurfaceVariant,
    },
    divider: {
      height: 1,
      backgroundColor: theme.colors.surfaceVariant,
      marginVertical: 8,
    },
  });

  if (loading && !exchangeRates) {
    return <LoadingSpinner message="Завантаження курсів валют..." />;
  }

  if (error && !exchangeRates) {
    return (
      <ErrorMessage
        message={error.message || 'Не вдалося завантажити курси валют'}
        onRetry={refresh}
      />
    );
  }
  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={loading} onRefresh={refresh} />
      }
    >
      <View style={styles.header}>
        <AppText variant="headlineMedium" style={styles.headerTitle}>
          Головна
        </AppText>
        {selectedCurrency !== 'UAH' && (
          <AppText variant="bodySmall" style={styles.currencyInfo}>
            Валюта: {selectedCurrency} {getCurrencySymbol(selectedCurrency)}
          </AppText>
        )}
      </View>

      <AppCard style={styles.balanceCard}>
        <AppText variant="labelMedium" style={styles.balanceLabel}>
          Загальний баланс
        </AppText>
        <AppText variant="displaySmall" style={styles.balanceAmount}>
          {formatCurrency(convertedBalance, selectedCurrency)}
        </AppText>
        {selectedCurrency !== 'UAH' && exchangeRates && (
          <AppText variant="bodySmall" style={styles.originalAmount}>
            (₴{mockBalance.toLocaleString('uk-UA')})
          </AppText>
        )}
      </AppCard>

      {error && exchangeRates && (
        <AppCard style={styles.warningCard}>
          <AppText variant="bodySmall" style={styles.warningText}>
            ⚠️ Використовуються кешовані курси валют від{' '}
            {new Date(exchangeRates.date).toLocaleDateString('uk-UA')}
          </AppText>
        </AppCard>
      )}

      <View style={styles.section}>
        <AppText variant="titleMedium" style={styles.sectionTitle}>
          Останні транзакції
        </AppText>

        <AppCard>
          {mockRecentTransactions.map((transaction, index) => {
            const convertedTransaction: Transaction = {
              ...transaction,
              amount: convertAmount(transaction.amount),
            };

            return (
              <View key={transaction.id}>
                <TransactionItem 
                  transaction={convertedTransaction}
                  currencySymbol={getCurrencySymbol(selectedCurrency)}
                />
                <View style={styles.transactionMeta}>
                  {selectedCurrency !== 'UAH' && (
                    <AppText variant="labelSmall" style={styles.originalTransactionAmount}>
                      (₴{transaction.amount.toLocaleString('uk-UA')})
                    </AppText>
                  )}
                </View>
                {index < mockRecentTransactions.length - 1 && <View style={styles.divider} />}
              </View>
            );
          })}
        </AppCard>
      </View>
    </ScrollView>
  );
};
