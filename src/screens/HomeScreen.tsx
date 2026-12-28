import {
  View,
  Text,
  Pressable,
  FlatList,
  StyleSheet,
  Button,
  ActivityIndicator,
} from 'react-native';
import { useQuery } from '@tanstack/react-query';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { MainTabParamList, RootStackParamList } from '../types/navigation';
import { getGroups } from '../services/splitApi';
import { useTheme } from '../hooks/useTheme';
import {useAppSelector, useAppDispatch} from '../store/hooks'
import {toggleFavorite} from '../store/slices/favoriteSlice'
import { selectFavoriteIds } from '../store/selectors';

type HomeScreenProps = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Home'>,
  NativeStackScreenProps<RootStackParamList>
>;

export function HomeScreen({ navigation }: HomeScreenProps) {
  const { theme } = useTheme();
  const favoriteIds = useAppSelector(selectFavoriteIds);
  const dispatch = useAppDispatch();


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
      <View
        style={[
          styles.centered,
          { backgroundColor: theme.colors.background, padding: theme.spacing.md },
        ]}
      >
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text style={[styles.infoText, { color: theme.colors.textSecondary }]}>
          Cargando grupos...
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
          {error instanceof Error ? error.message : 'Error al cargar los grupos'}
        </Text>
        <Button title="Reintentar" color={theme.colors.primary} onPress={() => refetch()} />
      </View>
    );
  }

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.colors.background, padding: theme.spacing.md },
      ]}
    >
      <FlatList
        data={groups}
        keyExtractor={(item) => item.id}
        refreshing={isRefetching}
        onRefresh={() => refetch()}
        renderItem={({ item }) => {
          const isFav = favoriteIds.includes(item.id);

          return (
            <Pressable
              style={[
                styles.card,
                {
                  backgroundColor: theme.colors.card,
                  padding: theme.spacing.md,
                  borderColor: theme.colors.border,
                },
              ]}
              onPress={() =>
                navigation.navigate('Details', {
                  groupId: item.id,
                })
              }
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
                  <Text style={[styles.star, { color: theme.colors.star }]}>
                    {isFav ? '★' : '☆'}
                  </Text>
                </Pressable>
              </View>
            </Pressable>
          );
        }}
        ListEmptyComponent={
          <Text style={[styles.infoText, { color: theme.colors.textSecondary }]}>
            No hay grupos todavía.
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  card: { borderRadius: 10, marginBottom: 12, borderWidth: 1 },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: { fontWeight: '600' },
  subtitle: { marginTop: 4 },
  star: { fontSize: 24 },
  infoText: { fontSize: 15, marginTop: 10, textAlign: 'center' },
  errorText: { fontSize: 15, marginBottom: 12, textAlign: 'center' },
});