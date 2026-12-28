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
import { useTheme } from '../hooks/useTheme';
import {useAppSelector, useAppDispatch} from '../store/hooks'
import {toggleFavorite} from '../store/slices/favoriteSlice'
import { selectFavoriteIds, selectFavoritesHydrated } from '../store/selectors';

type FavoritesScreenProps = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Favorites'>,
  NativeStackScreenProps<RootStackParamList>
>;

export function FavoritesScreen({ navigation }: FavoritesScreenProps) {
  const { theme } = useTheme();
  const favoriteIds = useAppSelector(selectFavoriteIds);
  const dispatch = useAppDispatch();
  const hasHydrated = useAppSelector(selectFavoritesHydrated);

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
      <View
        style={[
          styles.centered,
          { backgroundColor: theme.colors.background, padding: theme.spacing.md },
        ]}
      >
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text style={[styles.infoText, { color: theme.colors.textSecondary }]}>
          Cargando favoritos...
        </Text>
      </View>
    );
  }

  if (isError) {
    return (
      <View
        style={[
          styles.centered,
          { backgroundColor: theme.colors.background, padding: theme.spacing.md },
        ]}
      >
        <Text style={[styles.errorText, { color: theme.colors.danger }]}>
          Ocurrió un error:{' '}
          {error instanceof Error ? error.message : 'Error al cargar datos'}
        </Text>
        <Button title="Reintentar" color={theme.colors.primary} onPress={() => refetch()} />
      </View>
    );
  }

  const favoriteGroups = groups.filter((g) => favoriteIds.includes(g.id));

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.colors.background, padding: theme.spacing.md },
      ]}
    >
      <FlatList
        data={favoriteGroups}
        keyExtractor={(item) => item.id}
        refreshing={isRefetching}
        onRefresh={() => refetch()}
        renderItem={({ item }) => (
          <Pressable
            style={[
              styles.card,
              {
                backgroundColor: theme.colors.card,
                padding: theme.spacing.md,
                borderColor: theme.colors.border,
              },
            ]}
            onPress={() => navigation.navigate('Details', { groupId: item.id })}
          >
            <View style={styles.cardHeader}>
              <View>
                <Text
                  style={[
                    styles.title,
                    { color: theme.colors.text, fontSize: theme.fontSize.lg },
                  ]}
                >
                  {item.name}
                </Text>
                <Text
                  style={[
                    styles.subtitle,
                    { color: theme.colors.textSecondary, fontSize: theme.fontSize.sm },
                  ]}
                >
                  {item.memberIds.length} participantes
                </Text>
              </View>

              <Pressable
                onPress={(e) => {
                  e.stopPropagation();
                  dispatch(toggleFavorite(item.id));
                }}
                hitSlop={8}
              >
                <Text style={[styles.star, { color: theme.colors.star }]}>★</Text>
              </Pressable>
            </View>
          </Pressable>
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text
              style={[
                styles.emptyTitle,
                { color: theme.colors.text, fontSize: theme.fontSize.md },
              ]}
            >
              Todavía no tenés grupos favoritos
            </Text>
            <Text style={[styles.infoText, { color: theme.colors.textSecondary }]}>
              Tocá la estrella ☆ en Inicio o en el detalle de un grupo para tenerlo a mano acá.
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyContainer: { marginTop: 40, alignItems: 'center', paddingHorizontal: 20 },
  emptyTitle: { fontWeight: '600', marginBottom: 6 },
  card: { borderRadius: 10, marginBottom: 12, borderWidth: 1 },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: { fontWeight: '600' },
  subtitle: { marginTop: 4 },
  star: { fontSize: 24 },
  infoText: { fontSize: 15, marginTop: 6, textAlign: 'center' },
  errorText: { fontSize: 15, marginBottom: 12, textAlign: 'center' },
});