import type { RootStackParamList } from '../types/navigation';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { View, Text, Pressable, FlatList, StyleSheet } from 'react-native';
import { MOCK_EXPENSES } from '../data/mockData';

type DetailsScreenProps = NativeStackScreenProps<RootStackParamList, 'Details'>;

export function DetailsScreen({ route, navigation }: DetailsScreenProps) {
  const { groupId, groupName } = route.params;

  return (
    <View style={styles.container}>
      <FlatList 
        data={MOCK_EXPENSES.filter((e) => e.groupId === groupId)}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable style={styles.card}>
            <Text>{item.description}</Text>
            <Text>${item.amount.toFixed(2)}</Text>
          </Pressable>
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
  },
  title: { fontSize: 18, fontWeight: '600' },
  subtitle: { fontSize: 14, color: '#666', marginTop: 4 },
});