import type { RootStackParamList } from '../types/navigation';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { View, Text, Pressable, FlatList, StyleSheet, Button } from 'react-native';
import {calculateGroupBalances, simplifyDebts} from '../domain/debtCalculator'
import { useState, useCallback, useEffect } from 'react';
import { GroupDetailResponse, getGroupsDetailById } from '../services/splitApi';
import { Group, User, Expense } from '../types/domain';

type DetailsScreenProps = NativeStackScreenProps<RootStackParamList, 'Details'>;

export function DetailsScreen({ route, navigation }: DetailsScreenProps) {
  const { groupId } = route.params;

  const [detail, setDetail] = useState<GroupDetailResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const loadDetail = useCallback(
    async (refreshing = false) => {
      try {
        if (refreshing) setIsRefreshing(true);
        else setIsLoading(true);
        setError(null);

        const data = await getGroupsDetailById(groupId);
        setDetail(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error al cargar los detalles del grupo');
      } finally {
        setIsLoading(false);
        setIsRefreshing(false);
      }
    },
    [groupId]
  );

  useEffect(() => {
    loadDetail();
  }, [loadDetail]);

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <Text style={styles.infoText}>Cargando detalles del grupo...</Text>
      </View>
    );
  }

  if (error || !detail) { 
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>Ocurrió un error: {error ?? 'Detalles del grupo no disponibles'}</Text>
      <Button title="Reintentar" onPress={() => loadDetail()} />
      </View>
    );
  }

  const { group, expenses, users } = detail;

  const getUserName = (userId: string) => {
    const user = users.find((u) => u.id === userId);
    return user ? user.name : 'Desconocido';
  }

  const balances = group 
    ? calculateGroupBalances(group.memberIds, expenses) 
    : [];
  const transfers = simplifyDebts(balances);


  return (
    <View style={styles.container}>
      <FlatList
        data={expenses}
        keyExtractor={(item) => item.id}
        refreshing={isRefreshing}
        onRefresh={() => loadDetail(true)}
        ListHeaderComponent={
          <View>
            <Text style={styles.headerTitle}>{group?.name}</Text>

            <Text style={styles.sectionTitle}>Saldos del grupo</Text>
            <View style={styles.card}>
              {balances.map((b) => (
                <View key={b.userId} style={styles.row}>
                  <Text style={styles.memberName}>{getUserName(b.userId)}</Text>
                  <Text 
                    style={[
                      styles.balanceText,
                      b.netBalance > 0
                       ? styles.positive 
                       : b.netBalance < 0 
                       ? styles.negative 
                       : styles.neutral,
                    ]}
                  >
                    {b.netBalance > 0
                      ? `+$${b.netBalance.toFixed(2)}`
                      : b.netBalance < 0
                      ? `-$${Math.abs(b.netBalance).toFixed(2)}`
                      : '$0.00'}
                  </Text>
                </View>
              ))}
            </View>

            <Text style={styles.sectionTitle}>Cómo saldar cuentas</Text>
            <View style={styles.card}>
              {transfers.length === 0 ? (
                <Text style={styles.subtitle}>¡Están todos al día!</Text>
              ) : (
                transfers.map((t, index) => (
                  <View key={index} style={styles.row}>
                    <Text style={styles.transferText}>
                      <Text style={styles.bold}>{getUserName(t.fromUserId)}</Text>
                      {' le paga a '}
                      <Text style={styles.bold}>{getUserName(t.toUserId)}</Text>
                    </Text>
                    <Text style={styles.transferAmount}>
                      ${t.amount.toFixed(2)}
                    </Text>
                  </View>
                ))
              )}
            </View>
            <Text style={styles.sectionTitle}>
              Gastos ({expenses.length})
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.row}>
              <Text style={styles.expenseTitle}>{item.description}</Text>
              <Text style={styles.expenseAmount}>${item.amount.toFixed(2)}</Text>
            </View>
            <Text style={styles.subtitle}>
              Pagó {getUserName(item.paidById)} · Dividido entre{' '}
              {item.splitBetweenIds.length} personas
            </Text>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.subtitle}>No hay gastos registrados.</Text>
        }
      />
    </View>
  );
}


const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f5f5f5' },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#f5f5f5',
  },
  headerTitle: { fontSize: 24, fontWeight: '700', marginBottom: 16, color: '#111' },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 8,
    marginBottom: 8,
    color: '#333',
  },
  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 10,
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 4,
  },
  memberName: { fontSize: 16, color: '#111' },
  balanceText: { fontSize: 16, fontWeight: '700' },
  positive: { color: '#16a34a' },
  negative: { color: '#dc2626' },
  neutral: { color: '#6b7280' },
  transferText: { fontSize: 15, color: '#111' },
  bold: { fontWeight: '700' },
  transferAmount: { fontSize: 15, fontWeight: '700', color: '#2563eb' },
  expenseTitle: { fontSize: 16, fontWeight: '600', color: '#111' },
  expenseAmount: { fontSize: 16, fontWeight: '700', color: '#111' },
  subtitle: { fontSize: 13, color: '#666', marginTop: 4 },
  infoText: { fontSize: 15, color: '#666', marginTop: 10, textAlign: 'center' },
  errorText: { fontSize: 15, color: '#dc2626', marginBottom: 12, textAlign: 'center' },
});