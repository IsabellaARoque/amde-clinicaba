import 'react-native-gesture-handler';
import React from 'react';
import { StatusBar } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from './src/contexts/AuthContext';
import AppNavigator from './src/navigation/AppNavigator';
import { AppErrorBoundary } from './src/components/AppErrorBoundary';

const globalObj = globalThis as any;
if (globalObj.ErrorUtils) {
  const defaultHandler = globalObj.ErrorUtils.getGlobalHandler?.();
  globalObj.ErrorUtils.setGlobalHandler((error: any, isFatal?: boolean) => {
    console.error('=== [GlobalErrorHandler] ===', { isFatal, message: error?.message, stack: error?.stack });
    if (defaultHandler) {
      defaultHandler(error, isFatal);
    }
  });
}

const App = () => (
  <GestureHandlerRootView style={{ flex: 1 }}>
    <SafeAreaProvider>
      <AppErrorBoundary>
        <AuthProvider>
          <StatusBar barStyle="dark-content" />
          <AppNavigator />
        </AuthProvider>
      </AppErrorBoundary>
    </SafeAreaProvider>
  </GestureHandlerRootView>
);
export default App;
