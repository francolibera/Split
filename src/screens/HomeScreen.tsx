import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {MainTabParamList, RootStackParamList, } from '../types/navigation';
import {BottomTabScreenProps} from '@react-navigation/bottom-tabs';
import {CompositeScreenProps} from '@react-navigation/native';
import {View, Text, Pressable, FlatList, StyleSheet, Button, ActivityIndicator } from 'react-native';
import { Group, User, Expense } from '../types/domain';
import { useQuery } from '@tanstack/react-query';
import { getGroups } from '../services/splitApi';

type HomeScreenProps = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Home'>,
  NativeStackScreenProps<RootStackParamList>
>;

export function HomeScreen({ navigation }: HomeScreenProps) {
  const {
    data: groups = [],
    isLoading,
    isError,
    error,
    refetch,
    isRefetching,
  } = useQuery({
    queryKey: ['groups'],
    queryFn: getGroups,
  });


  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#2563eb" />
        <Text style={styles.infoText}>Cargando grupos...</Text>
      </View>
    );
  }

  // 3. Estado de error con botón Reintentar
  if (isError) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>Ocurrió un error: {' '}
          {error instanceof Error ? error.message : 'Error al cargar los grupos'}
        </Text>
        <Button title="Reintentar" onPress={() => refetch()} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={groups}
        keyExtractor={(item) => item.id}
        refreshing={isRefetching}
        onRefresh={() => refetch()}
        renderItem={({ item }) => (
          <Pressable
            style={styles.card}
            onPress={() =>
              navigation.navigate('Details', {
                groupId: item.id
              })
            }
          >
            <Text style={styles.title}>{item.name}</Text>
            <Text style={styles.subtitle}>{item.memberIds.length} participantes</Text>

          </Pressable>
        )}
        ListEmptyComponent={<Text style={styles.infoText}>No hay grupos todavía.</Text>}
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
  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 10,
    marginBottom: 12,
  },
  title: { fontSize: 18, fontWeight: '600' },
  subtitle: { fontSize: 14, color: '#666', marginTop: 4 },
  infoText: { fontSize: 15, color: '#666', marginTop: 10, textAlign: 'center' },
  errorText: { fontSize: 15, color: '#dc2626', marginBottom: 12, textAlign: 'center' },
});