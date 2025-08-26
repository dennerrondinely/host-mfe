import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import MiniAppScreen from './src/screens/MiniAppScreen';
import { ModulesProvider } from './src/context/modules/ModulesProvider';
import { colors } from './src/constants/colors';

function App() {

  return (
    <ModulesProvider>
      <SafeAreaProvider>
        <StatusBar barStyle="light-content" backgroundColor={colors.primary}/>
        <MiniAppScreen />
      </SafeAreaProvider>
    </ModulesProvider>
  );
}

export default App;
