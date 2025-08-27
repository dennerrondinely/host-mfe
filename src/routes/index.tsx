import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar, View } from 'react-native';
import { colors } from '../constants/colors';
import Tabs from './tabs';

export default function Routes() {
  const insets = useSafeAreaInsets();

  return (
    <>
      <StatusBar backgroundColor={colors.primary} barStyle="light-content" />
      <View
        style={{
          paddingBottom: insets.bottom,
          flex: 1,
          backgroundColor: colors.primary,
        }}
      >
        <Tabs />
      </View>
    </>
  );
}
