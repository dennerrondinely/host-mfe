import React from 'react';
import { Federated } from '@callstack/repack/client';
import { View, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../constants/colors';

// const MiniApp = React.lazy(() => import('MiniApp/MiniApp'));
const MiniApp = React.lazy(() =>
  Federated.importModule('MiniApp', './MiniApp'),
);

export default function MiniAppScreen() {
  const insets = useSafeAreaInsets()
  return (
    <View style={{ ...styles.container, paddingTop: insets.top }}>
      <React.Suspense>
        <MiniApp />
      </React.Suspense>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary
  }
})
