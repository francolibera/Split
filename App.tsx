import { StatusBar } from "expo-status-bar";
// Fijate que hay un settings de eslint que cuando guardas te limpia los errores simples
import { StyleSheet, Text, View } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { RootNavigator } from "./src/navigation/RootNavigator";
import { ThemeProvider } from "./src/context/ThemeContext";

const queryClient = new QueryClient();
/* 
useCallback o useMemo

const lol = 5;

const func = useCallback(async () => {
  // closure.
  console.log("Hola", lol);
}, [lol]);

lol ++;

func();
*/

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <SafeAreaProvider>
        <ThemeProvider>
          <NavigationContainer>
            <RootNavigator />
          </NavigationContainer>
          <StatusBar style="auto" />
        </ThemeProvider>
      </SafeAreaProvider>
    </QueryClientProvider>
  );
}

const styles = {
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
};
