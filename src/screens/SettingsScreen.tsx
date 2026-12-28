import { View, Text, Pressable, Button, Alert, StyleSheet } from 'react-native';
import { useTheme } from '../hooks/useTheme';
import type { ThemeMode } from '../theme/themes';
import {useAppSelector, useAppDispatch} from '../store/hooks'
import {clearFavorites} from '../store/slices/favoriteSlice'
import { selectFavoriteIds } from '../store/selectors';

const THEME_OPTIONS: { label: string; value: ThemeMode }[] = [
  { label: 'Sistema', value: 'system' },
  { label: 'Claro', value: 'light' },
  { label: 'Oscuro', value: 'dark' },
];

export function SettingsScreen() {
  const { theme, mode, setMode } = useTheme();
  const favoriteIds = useAppSelector(selectFavoriteIds);
  const dispatch = useAppDispatch();

  const handleConfirmClear = () => {
    Alert.alert(
      'Borrar favoritos',
      '¿Estás seguro de que querés quitar todos tus grupos favoritos?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Borrar',
          style: 'destructive',
          onPress: () => dispatch(clearFavorites()),
        },
      ]
    );
  };

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.colors.background, padding: theme.spacing.md },
      ]}
    >
      <View
        style={[
          styles.card,
          {
            backgroundColor: theme.colors.card,
            padding: theme.spacing.md,
            marginBottom: theme.spacing.md,
          },
        ]}
      >
        <Text
          style={[
            styles.title,
            { color: theme.colors.text, fontSize: theme.fontSize.lg },
          ]}
        >
          Apariencia
        </Text>
        <Text
          style={[
            styles.subtitle,
            {
              color: theme.colors.textSecondary,
              fontSize: theme.fontSize.sm,
              marginBottom: theme.spacing.sm,
            },
          ]}
        >
          Elegí el tema de la aplicación:
        </Text>

        <View style={styles.optionsRow}>
          {THEME_OPTIONS.map((option) => {
            const isSelected = mode === option.value;
            return (
              <Pressable
                key={option.value}
                onPress={() => setMode(option.value)}
                style={[
                  styles.optionButton,
                  {
                    borderColor: isSelected
                      ? theme.colors.primary
                      : theme.colors.border,
                    backgroundColor: isSelected
                      ? theme.colors.primary
                      : 'transparent',
                  },
                ]}
              >
                <Text
                  style={{
                    color: isSelected ? theme.colors.card : theme.colors.text,
                    fontWeight: isSelected ? '700' : '500',
                    fontSize: theme.fontSize.sm,
                  }}
                >
                  {option.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <View
        style={[
          styles.card,
          { backgroundColor: theme.colors.card, padding: theme.spacing.md },
        ]}
      >
        <Text
          style={[
            styles.title,
            { color: theme.colors.text, fontSize: theme.fontSize.lg },
          ]}
        >
          Datos guardados
        </Text>
        <Text
          style={[
            styles.subtitle,
            {
              color: theme.colors.textSecondary,
              fontSize: theme.fontSize.sm,
              marginBottom: theme.spacing.md,
            },
          ]}
        >
          Tenés {favoriteIds.length} grupo(s) marcado(s) como favorito.
        </Text>
        <Button
          title="Borrar favoritos"
          color={theme.colors.danger}
          disabled={favoriteIds.length === 0}
          onPress={handleConfirmClear}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  card: { borderRadius: 10 },
  title: { fontWeight: '600', marginBottom: 6 },
  subtitle: {},
  optionsRow: { flexDirection: 'row', gap: 8 },
  optionButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
  },
});