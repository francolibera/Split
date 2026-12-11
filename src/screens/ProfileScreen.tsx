import { useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  Pressable,
  ActivityIndicator,
  Button,
  StyleSheet,
} from 'react-native';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { MainTabParamList, RootStackParamList } from '../types/navigation';
import {
  getUserProfileById,
  type UserProfileResponse,
} from '../services/splitApi';

type ProfileScreenProps = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Profile'>,
  NativeStackScreenProps<RootStackParamList>
>;

export function ProfileScreen({ route, navigation }: ProfileScreenProps) {
  const userId = route.params?.userId ?? 'u1';

  const [profile, setProfile] = useState<UserProfileResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const loadProfile = useCallback(
    async (refreshing = false) => {
      try {
        if (refreshing) setIsRefreshing(true);
        else setIsLoading(true);
        setError(null);

        const data = await getUserProfileById(userId);
        setProfile(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : 'Error al cargar el perfil'
        );
      } finally {
        setIsLoading(false);
        setIsRefreshing(false);
      }
    },
    [userId]
  );

  useEffect(() => {
    loadProfile();
  }, [loadProfile]);

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#2563eb" />
        <Text style={styles.infoText}>Cargando perfil...</Text>
      </View>
    );
  }

  if (error || !profile) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>
          Ocurrió un error: {error ?? 'Usuario no encontrado'}
        </Text>
        <Button title="Reintentar" onPress={() => loadProfile()} />
      </View>
    );
  }

  const { user, userGroups, allUsers } = profile;

  const getMemberNames = (memberIds: string[]) =>
    memberIds
      .map((id) => allUsers.find((u) => u.id === id)?.name ?? id)
      .join(', ');

  return (
    <View style={styles.container}>
      <View style={styles.profileCard}>
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.email}>{user.email}</Text>
      </View>

      <Text style={styles.sectionTitle}>Mis grupos ({userGroups.length})</Text>

      <FlatList
        data={userGroups}
        keyExtractor={(item) => item.id}
        refreshing={isRefreshing}
        onRefresh={() => loadProfile(true)}
        renderItem={({ item }) => (
          <Pressable
            style={styles.card}
            onPress={() =>
              navigation.navigate('Details', {
                groupId: item.id,
              })
            }
          >
            <Text style={styles.cardTitle}>{item.name}</Text>
            <Text style={styles.cardSubtitle}>
              Integrantes: {getMemberNames(item.memberIds)}
            </Text>
          </Pressable>
        )}
        ListEmptyComponent={
          <Text style={styles.infoText}>No pertenecés a ningún grupo.</Text>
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
  profileCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
  },
  name: { fontSize: 22, fontWeight: '700', color: '#111' },
  email: { fontSize: 14, color: '#666', marginTop: 4 },
  sectionTitle: { fontSize: 16, fontWeight: '600', marginBottom: 12, color: '#333' },
  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 10,
    marginBottom: 12,
  },
  cardTitle: { fontSize: 16, fontWeight: '600' },
  cardSubtitle: { fontSize: 13, color: '#666', marginTop: 4 },
  infoText: { fontSize: 15, color: '#666', marginTop: 10, textAlign: 'center' },
  errorText: { fontSize: 15, color: '#dc2626', marginBottom: 12, textAlign: 'center' },
});