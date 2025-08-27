import React from 'react';
import SplashScreen from '../components/SplashScreen';
import ErrorBoundary from '../components/ErrorBoundary';
import { Federated } from '@callstack/repack/client';

const AddTransactionsScreen = React.lazy(() =>
  Federated.importModule('AddTransactions', './AddTransactions'),
);

export default function Transactions() {
  return (
    <ErrorBoundary name="Add Transactions">
      <React.Suspense fallback={<SplashScreen name="Add Transactions" />}>
        <AddTransactionsScreen />
      </React.Suspense>
    </ErrorBoundary>
  );
}
