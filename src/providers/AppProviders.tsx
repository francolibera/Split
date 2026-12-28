import type { ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Provider } from 'react-redux';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { store } from '../store/store';
import { StorePersistence } from '../store/StorePersistence';
import { ThemedStatusBar } from '../components/ThemedStatusBar';

const queryClient = new QueryClient();

interface AppProvidersProps {
  children: ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <QueryClientProvider client={queryClient}>
      <Provider store={store}>
        <StorePersistence>
          <SafeAreaProvider>
            <ThemedStatusBar />
            {children}
          </SafeAreaProvider>
        </StorePersistence>
      </Provider>
    </QueryClientProvider>
  );
}