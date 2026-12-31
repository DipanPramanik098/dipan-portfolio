import { Component } from "react";

export default class ErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div role="alert" className="mx-auto max-w-xl px-6 py-16 text-center">
        <h2 className="font-heading text-2xl font-bold text-heading">
          {this.props.label ?? "The portfolio"} couldn’t load
        </h2>
        <p className="mt-3 text-body">Check your connection, then reload this page.</p>
        <button className="mt-5 min-h-11 rounded-xl bg-primary px-5 font-semibold text-background"
          onClick={() => window.location.reload()} type="button">Reload page</button>
      </div>
    );
  }
}
