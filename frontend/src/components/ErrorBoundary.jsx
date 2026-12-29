import { Component } from "react";

export default class ErrorBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div role="alert" style={{ padding: 40, textAlign: "center" }}>
        <h1>Something went wrong</h1>
        <button className="btn solid" onClick={() => window.location.assign("/")}>Reload the page</button>
      </div>
    );
  }
}
