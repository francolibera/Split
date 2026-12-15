import { View, Text, Button, Alert, StyleSheet } from 'react-native';
import { useFavoritesStore } from '../store/useFavoritesStore';

export function SettingsScreen() {
  const favoriteIds = useFavoritesStore((state) => state.favoriteIds);
  const clearFavorites = useFavoritesStore((state) => state.clearFavorites);

  const handleConfirmClear = () => {
    Alert.alert(
      'Borrar favoritos',
      '¿Estás seguro de que querés quitar todos tus grupos favoritos?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Borrar',
          style: 'destructive',
          onPress: () => clearFavorites(),
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Datos guardados</Text>
        <Text style={styles.subtitle}>
          Tenés {favoriteIds.length} grupo(s) marcado(s) como favorito.
        </Text>
        <Button
          title="Borrar favoritos"
          color="#dc2626"
          disabled={favoriteIds.length === 0}
          onPress={handleConfirmClear}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f5f5f5' },
  card: { backgroundColor: '#fff', padding: 16, borderRadius: 10 },
  title: { fontSize: 18, fontWeight: '600', marginBottom: 6 },
  subtitle: { fontSize: 14, color: '#666', marginBottom: 14 },
});