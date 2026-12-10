import { View, Text, FlatList, StyleSheet } from 'react-native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { MainTabParamList } from '../types/navigation';

type SettingsScreenProps = BottomTabScreenProps<MainTabParamList, 'Settings'>;

interface SettingOption {
  id: string;
  label: string;
  value: string;
}

export function SettingsScreen({ route }: SettingsScreenProps) {
  const theme = route.params?.theme ?? 'light';

  const settingsOptions: SettingOption[] = [
    { id: 's1', label: 'Tema de la aplicación', value: theme === 'dark' ? 'Oscuro' : 'Claro' },
    { id: 's2', label: 'Moneda principal', value: 'ARS ($)' },
    { id: 's3', label: 'Notificaciones de gastos', value: 'Activadas' },
    { id: 's4', label: 'Versión de Split', value: '1.0.0 (Hito 2)' },
  ];

  return (
    <View style={styles.container}>
      <FlatList
        data={settingsOptions}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.label}>{item.label}</Text>
            <Text style={styles.value}>{item.value}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f5f5f5' },
  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 10,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: { fontSize: 16, fontWeight: '500', color: '#111' },
  value: { fontSize: 14, color: '#666', fontWeight: '600' },
});