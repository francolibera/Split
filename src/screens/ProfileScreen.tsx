import { useQuery } from "@tanstack/react-query";
import {
  View,
  Text,
  FlatList,
  Pressable,
  ActivityIndicator,
  Button,
  StyleSheet,
} from "react-native";
import type { CompositeScreenProps } from "@react-navigation/native";
import type { BottomTabScreenProps } from "@react-navigation/bottom-tabs";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { MainTabParamList, RootStackParamList } from "../types/navigation";
import { getUserProfileById } from "../services/splitApi";
import { useTheme } from "../context/ThemeContext";

type ProfileScreenProps = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, "Profile">,
  NativeStackScreenProps<RootStackParamList>
>;

export function ProfileScreen({ route, navigation }: ProfileScreenProps) {
  const userId = route.params?.userId ?? "u1";
  const { theme } = useTheme();

  //  const userId = useAppSelector(getUserId); // Redux
  // const userId = getUserId(store.getState())

  /*
  const getUserColor = ()=> {
    const foo = getUserColorFromID(userId)
  }
  
  const getUserColor = ()=> {
    const userId = getUserId(store.getState());
    const foo = getUserColorFromID(userId)
  }
    */

  const {
    data: profile,
    isLoading,
    isError,
    error,
    refetch,
    isRefetching,
  } = useQuery({
    queryKey: ["userProfile", userId],
    queryFn: () => getUserProfileById(userId),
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
          Cargando perfil...
        </Text>
      </View>
    );
  }

  if (isError || !profile) {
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
          {error instanceof Error ? error.message : "Perfil no disponible"}
        </Text>
        <Button
          title="Reintentar"
          color={theme.colors.primary}
          onPress={() => refetch()}
        />
      </View>
    );
  }

  const { user, userGroups, allUsers } = profile;

  const getMemberNames = (memberIds: string[]) =>
    memberIds
      .map((id) => allUsers.find((u) => u.id === id)?.name ?? id)
      .join(", ");

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.colors.background, padding: theme.spacing.md },
      ]}
    >
      <View
        style={[
          styles.profileCard,
          {
            backgroundColor: theme.colors.card,
            borderColor: theme.colors.border,
            padding: theme.spacing.lg,
          },
        ]}
      >
        <Text
          style={[
            styles.name,
            { color: theme.colors.text, fontSize: theme.fontSize.xl },
          ]}
        >
          {user.name}
        </Text>
        <Text
          style={[
            styles.email,
            { color: theme.colors.textSecondary, fontSize: theme.fontSize.sm },
          ]}
        >
          {user.email}
        </Text>
      </View>

      <Text
        style={[
          styles.sectionTitle,
          { color: theme.colors.text, fontSize: theme.fontSize.md },
        ]}
      >
        Mis grupos ({userGroups.length})
      </Text>

      <FlatList
        data={userGroups}
        keyExtractor={(item) => item.id}
        refreshing={isRefetching}
        onRefresh={() => refetch()}
        renderItem={({ item }) => (
          <Pressable
            style={[
              styles.card,
              {
                backgroundColor: theme.colors.card,
                borderColor: theme.colors.border,
                padding: theme.spacing.md,
              },
            ]}
            onPress={() =>
              navigation.navigate("Details", {
                groupId: item.id,
              })
            }
          >
            <Text
              style={[
                styles.cardTitle,
                { color: theme.colors.text, fontSize: theme.fontSize.md },
              ]}
            >
              {item.name}
            </Text>
            <Text
              style={[
                styles.cardSubtitle,
                {
                  color: theme.colors.textSecondary,
                  fontSize: theme.fontSize.sm,
                },
              ]}
            >
              Integrantes: {getMemberNames(item.memberIds)}
            </Text>
          </Pressable>
        )}
        ListEmptyComponent={
          <Text
            style={[styles.infoText, { color: theme.colors.textSecondary }]}
          >
            No pertenecés a ningún grupo.
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  centered: { flex: 1, justifyContent: "center", alignItems: "center" },
  profileCard: { borderRadius: 10, marginBottom: 20, borderWidth: 1 },
  name: { fontWeight: "700" },
  email: { marginTop: 4 },
  sectionTitle: { fontWeight: "600", marginBottom: 12 },
  card: { borderRadius: 10, marginBottom: 12, borderWidth: 1 },
  cardTitle: { fontWeight: "600" },
  cardSubtitle: { marginTop: 4 },
  infoText: { fontSize: 15, marginTop: 10, textAlign: "center" },
  errorText: { fontSize: 15, marginBottom: 12, textAlign: "center" },
});
