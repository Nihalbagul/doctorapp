import { Component, type ErrorInfo, type ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { logger } from '@/shared/logging/logger';

const log = logger.child('errorBoundary');

interface Props {
  children: ReactNode;
  /** Distinguishes which boundary tripped in logs — e.g. "root", "shop-tab" */
  scope: string;
  fallback?: (reset: () => void) => ReactNode;
}

interface State {
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    log.error(`Caught render error in "${this.props.scope}"`, {
      message: error.message,
      componentStack: info.componentStack,
    });
  }

  reset = (): void => this.setState({ error: null });

  render(): ReactNode {
    if (this.state.error) {
      if (this.props.fallback) return this.props.fallback(this.reset);
      return <DefaultFallback scope={this.props.scope} onReset={this.reset} />;
    }
    return this.props.children;
  }
}

function DefaultFallback({ scope, onReset }: { scope: string; onReset: () => void }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Something went wrong</Text>
      <Text style={styles.body}>
        This section ({scope}) hit an unexpected error. Try again, and if it keeps happening the
        rest of the app should still work.
      </Text>
      <Text accessibilityRole="button" onPress={onReset} style={styles.retry}>
        Tap to retry
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 12 },
  title: { fontSize: 18, fontWeight: '700' },
  body: { textAlign: 'center', color: '#666' },
  retry: { fontSize: 15, fontWeight: '600', color: '#2F6D3B', marginTop: 8 },
});
