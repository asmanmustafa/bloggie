import { Component } from "react";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error("The Daily Notebook failed to render:", error, info);
  }

  render() {
    if (!this.state.error) return this.props.children;

    return (
      <main className="fatal" role="alert">
        <p className="mono-label">Something went wrong</p>
        <h1>This page could not be rendered.</h1>
        <p>
          The notebook hit an unexpected error. Reload the page to try again.
        </p>
        <button type="button" onClick={() => window.location.reload()}>
          Reload the notebook
        </button>
      </main>
    );
  }
}

export default ErrorBoundary;
