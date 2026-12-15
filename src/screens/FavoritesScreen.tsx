import {
  View,
  Text,
  FlatList,
  Pressable,
  ActivityIndicator,
  Button,
  StyleSheet,
} from 'react-native';
import { useQuery } from '@tanstack/react-query';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { MainTabParamList, RootStackParamList } from '../types/navigation';
import { getGroups } from '../services/splitApi';
import { useFavoritesStore } from '../store/useFavoritesStore';

type FavoritesScreenProps = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Favorites'>,
  NativeStackScreenProps<RootStackParamList>
>;

export function FavoritesScreen({ navigation }: FavoritesScreenProps) {
  const favoriteIds = useFavoritesStore((state) => state.favoriteIds);
  const hasHydrated = useFavoritesStore((state) => state.hasHydrated);
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);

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

  if (isLoading || !hasHydrated) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#2563eb" />
        <Text style={styles.infoText}>Cargando favoritos...</Text>
      </View>
    );
  }

  if (isError) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>
          Ocurrió un error:{' '}
          {error instanceof Error ? error.message : 'Error al cargar datos'}
        </Text>
        <Button title="Reintentar" onPress={() => refetch()} />
      </View>
    );
  }

  const favoriteGroups = groups.filter((g) => favoriteIds.includes(g.id));

  return (
    <View style={styles.container}>
      <FlatList
        data={favoriteGroups}
        keyExtractor={(item) => item.id}
        refreshing={isRefetching}
        onRefresh={() => refetch()}
        renderItem={({ item }) => (
          <Pressable
            style={styles.card}
            onPress={() => navigation.navigate('Details', { groupId: item.id })}
          >
            <View style={styles.cardHeader}>
              <View>
                <Text style={styles.title}>{item.name}</Text>
                <Text style={styles.subtitle}>
                  {item.memberIds.length} participantes
                </Text>
              </View>

              <Pressable
                onPress={(e) => {
                  e.stopPropagation();
                  toggleFavorite(item.id);
                }}
                hitSlop={8}
              >
                <Text style={styles.star}>★</Text>
              </Pressable>
            </View>
          </Pressable>
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyTitle}>Todavía no tenés grupos favoritos</Text>
            <Text style={styles.infoText}>
              Tocá la estrella ☆ en Inicio o en el detalle de un grupo para tenerlo a mano acá.
            </Text>
          </View>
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
  emptyContainer: { marginTop: 40, alignItems: 'center', paddingHorizontal: 20 },
  emptyTitle: { fontSize: 17, fontWeight: '600', color: '#111', marginBottom: 6 },
  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 10,
    marginBottom: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: { fontSize: 18, fontWeight: '600' },
  subtitle: { fontSize: 14, color: '#666', marginTop: 4 },
  star: { fontSize: 24, color: '#eab308' },
  infoText: { fontSize: 15, color: '#666', marginTop: 6, textAlign: 'center' },
  errorText: { fontSize: 15, color: '#dc2626', marginBottom: 12, textAlign: 'center' },
});