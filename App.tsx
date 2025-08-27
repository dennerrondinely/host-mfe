import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ModulesProvider } from './src/context/modules/ModulesProvider';
import Routes from './src/routes';

function App() {
  return (
    <ModulesProvider>
      <SafeAreaProvider>
        <Routes />
      </SafeAreaProvider>
    </ModulesProvider>
  );
}

export default App;
