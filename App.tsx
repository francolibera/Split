import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider }  from 'react-native-safe-area-context';
import { RootNavigator } from './src/navigation/RootNavigator';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from './src/context/ThemeContext';
import { Provider } from 'react-redux';
import {store } from "./src/store/store";
import { FavoritesPersistence } from './src/store/FavoritesPersistence';

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Provider store = {store}>
        <FavoritesPersistence></FavoritesPersistence>
          <SafeAreaProvider>
            <ThemeProvider>
              <NavigationContainer>
                <RootNavigator />
              </NavigationContainer>
            </ThemeProvider>
          </SafeAreaProvider>
      </Provider>
    </QueryClientProvider>
  );
}

