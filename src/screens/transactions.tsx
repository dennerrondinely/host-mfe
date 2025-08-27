import React from 'react';
import SplashScreen from '../components/SplashScreen';
import ErrorBoundary from '../components/ErrorBoundary';
import { Federated } from '@callstack/repack/client';

const TransactionsScreen = React.lazy(() =>
  Federated.importModule('Transactions', './Transactions'),
);

export default function Transactions() {
  return (
    <ErrorBoundary name="Transactions">
      <React.Suspense fallback={<SplashScreen name="Transactions" />}>
        <TransactionsScreen />
      </React.Suspense>
    </ErrorBoundary>
  );
}
