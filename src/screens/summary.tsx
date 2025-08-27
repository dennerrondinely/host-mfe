import React from 'react';
import SplashScreen from '../components/SplashScreen';
import ErrorBoundary from '../components/ErrorBoundary';
import { Federated } from '@callstack/repack/client';

const SummaryScreen = React.lazy(() =>
  Federated.importModule('Summary', './Summary'),
);

export default function Summary() {
  return (
    <ErrorBoundary name="Summary">
      <React.Suspense fallback={<SplashScreen name="Summary" />}>
        <SummaryScreen />
      </React.Suspense>
    </ErrorBoundary>
  );
}
