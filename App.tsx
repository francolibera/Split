import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider }  from 'react-native-safe-area-context';
import { RootNavigator } from './src/navigation/RootNavigator';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Provider } from 'react-redux';
import {store } from "./src/store/store";
import { StorePersistence } from './src/store/StorePersistence';
import { ThemedStatusBar } from './src/components/ThemedStatusBar';

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Provider store={store}>
        <StorePersistence>
          <SafeAreaProvider>
            <ThemedStatusBar />
            <NavigationContainer>
              <RootNavigator />
            </NavigationContainer>
          </SafeAreaProvider>
        </StorePersistence>
      </Provider>
    </QueryClientProvider>
  );
}

