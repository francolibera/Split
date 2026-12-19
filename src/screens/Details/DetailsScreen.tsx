import type { RootStackParamList } from "../../types/navigation";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import {
  View,
  Text,
  Pressable,
  FlatList,
  StyleSheet,
  Button,
  ActivityIndicator,
} from "react-native";
import {
  calculateGroupBalances,
  simplifyDebts,
} from "../../domain/debtCalculator";
import { useQuery } from "@tanstack/react-query";
import { getGroupsDetailById } from "../../services/splitApi";
import { useFavoritesStore } from "../../store/useFavoritesStore";
import { useTheme } from "../../context/ThemeContext";

type DetailsScreenProps = NativeStackScreenProps<RootStackParamList, "Details">;

export function DetailsScreen({ route }: DetailsScreenProps) {
  const { groupId } = route.params;
  const favoriteIds = useFavoritesStore((state) => state.favoriteIds);
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);
  const isFav = favoriteIds.includes(groupId);
  const { theme } = useTheme();

  const {
    data: detail,
    isLoading,
    isError,
    error,
    refetch,
    isRefetching,
  } = useQuery({
    queryKey: ["groupDetail", groupId],
    queryFn: () => getGroupsDetailById(groupId),
  });

  if (isLoading) {
    return (
      <View
        style={[
          styles.centered,
          {
            backgroundColor: theme.colors.background,
            padding: theme.spacing.md,
          },
        ]}
      >
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text style={[styles.infoText, { color: theme.colors.textSecondary }]}>
          Cargando detalles del grupo...
        </Text>
      </View>
    );
  }

  if (isError || !detail) {
    return (
      <View
        style={[
          styles.centered,
          {
            backgroundColor: theme.colors.background,
            padding: theme.spacing.md,
          },
        ]}
      >
        <Text style={[styles.errorText, { color: theme.colors.danger }]}>
          Ocurrió un error:{" "}
          {error instanceof Error ? error.message : "Grupo no encontrado"}
        </Text>
        <Button
          title="Reintentar"
          color={theme.colors.primary}
          onPress={() => refetch()}
        />
      </View>
    );
  }

  const { group, expenses, users } = detail;

  const getUserName = (userId: string) => {
    const user = users.find((u) => u.id === userId);
    return user ? user.name : "Desconocido";
  };

  const balances = group
    ? calculateGroupBalances(group.memberIds, expenses)
    : [];
  const transfers = simplifyDebts(balances);

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.colors.background, padding: theme.spacing.md },
      ]}
    >
      <FlatList
        data={expenses}
        keyExtractor={(item) => item.id}
        refreshing={isRefetching}
        onRefresh={() => refetch()}
        ListHeaderComponent={
          <View>
            <View style={styles.titleRow}>
              <Text
                style={[
                  styles.headerTitle,
                  { color: theme.colors.text, fontSize: theme.fontSize.xl },
                ]}
              >
                {group?.name}
              </Text>
              <Pressable onPress={() => toggleFavorite(group.id)} hitSlop={8}>
                <Text style={[styles.star, { color: theme.colors.star }]}>
                  {isFav ? "★" : "☆"}
                </Text>
              </Pressable>
            </View>

            <Text
              style={[
                styles.sectionTitle,
                { color: theme.colors.text, fontSize: theme.fontSize.lg },
              ]}
            >
              Saldos del grupo
            </Text>
            <View
              style={[
                styles.card,
                {
                  backgroundColor: theme.colors.card,
                  borderColor: theme.colors.border,
                  padding: theme.spacing.md,
                },
              ]}
            >
              {balances.map((b) => {
                const balanceColor =
                  b.netBalance > 0
                    ? theme.colors.positive
                    : b.netBalance < 0
                      ? theme.colors.negative
                      : theme.colors.neutral;

                return (
                  <View key={b.userId} style={styles.row}>
                    <Text
                      style={[
                        styles.memberName,
                        {
                          color: theme.colors.text,
                          fontSize: theme.fontSize.md,
                        },
                      ]}
                    >
                      {getUserName(b.userId)}
                    </Text>
                    <Text style={[styles.balanceText, { color: balanceColor }]}>
                      {b.netBalance > 0
                        ? `+$${b.netBalance.toFixed(2)}`
                        : b.netBalance < 0
                          ? `-$${Math.abs(b.netBalance).toFixed(2)}`
                          : "$0.00"}
                    </Text>
                  </View>
                );
              })}
            </View>

            <Text
              style={[
                styles.sectionTitle,
                { color: theme.colors.text, fontSize: theme.fontSize.lg },
              ]}
            >
              Cómo saldar cuentas
            </Text>
            <View
              style={[
                styles.card,
                {
                  backgroundColor: theme.colors.card,
                  borderColor: theme.colors.border,
                  padding: theme.spacing.md,
                },
              ]}
            >
              {transfers.length === 0 ? (
                <Text style={{ color: theme.colors.textSecondary }}>
                  ¡Están todos al día!
                </Text>
              ) : (
                transfers.map((t, index) => (
                  <View key={index} style={styles.row}>
                    <Text style={{ color: theme.colors.text }}>
                      <Text style={styles.memberName}>
                        {getUserName(t.fromUserId)}
                      </Text>
                      {" le paga a "}
                      <Text style={styles.memberName}>
                        {getUserName(t.toUserId)}
                      </Text>
                    </Text>
                    <Text
                      style={{ color: theme.colors.primary, fontWeight: "700" }}
                    >
                      ${t.amount.toFixed(2)}
                    </Text>
                  </View>
                ))
              )}
            </View>

            <Text
              style={[
                styles.sectionTitle,
                { color: theme.colors.text, fontSize: theme.fontSize.lg },
              ]}
            >
              Gastos ({expenses.length})
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <View
            style={[
              styles.card,
              {
                backgroundColor: theme.colors.card,
                borderColor: theme.colors.border,
                padding: theme.spacing.md,
              },
            ]}
          >
            <View style={styles.row}>
              <Text
                style={[
                  styles.expenseTitle,
                  { color: theme.colors.text, fontSize: theme.fontSize.md },
                ]}
              >
                {item.description}
              </Text>
              <Text style={{ color: theme.colors.text, fontWeight: "700" }}>
                ${item.amount.toFixed(2)}
              </Text>
            </View>
            <Text
              style={{
                color: theme.colors.textSecondary,
                fontSize: theme.fontSize.sm,
              }}
            >
              Pagó {getUserName(item.paidById)} · Dividido entre{" "}
              {item.splitBetweenIds.length} personas
            </Text>
          </View>
        )}
        ListEmptyComponent={
          <Text
            style={[styles.infoText, { color: theme.colors.textSecondary }]}
          >
            No hay gastos registrados.
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  centered: { flex: 1, justifyContent: "center", alignItems: "center" },
  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  headerTitle: { fontWeight: "700" },
  star: { fontSize: 28 },
  sectionTitle: { fontWeight: "600", marginBottom: 8, marginTop: 8 },
  card: { borderRadius: 10, marginBottom: 12, borderWidth: 1 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 4,
  },
  memberName: { fontWeight: "600" },
  balanceText: { fontWeight: "700" },
  expenseTitle: { fontWeight: "600" },
  infoText: { fontSize: 15, marginTop: 10, textAlign: "center" },
  errorText: { fontSize: 15, marginBottom: 12, textAlign: "center" },
});
