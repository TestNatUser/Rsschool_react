import React from 'react';
import type { ErrorBoundaryProps, ErrorBoundaryState } from '../types';

class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  render() {
    if (this.state.hasError || this.state.error !== null) {
      return (
        <>
          <div>Something went wrong.</div>
          <button type="button" onClick={() => window.location.reload()}>
            Try again
          </button>
        </>
      );
    }
    return this.props.children;
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error: error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }
}

export default ErrorBoundary;
