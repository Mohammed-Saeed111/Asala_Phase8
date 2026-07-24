import React from "react";
import GenericError from "../pages/system/GenericError.jsx";
export default class ErrorBoundary extends React.Component {
  constructor(p) { super(p); this.state = { hasError: false }; }
  static getDerivedStateFromError() { return { hasError: true }; }
  componentDidCatch(e, i) { console.error("UI Error:", e, i); }
  render() { return this.state.hasError ? <GenericError message="واجهت الواجهة خطأً غير متوقّع. أعد التحميل للمتابعة." onRetry={() => window.location.reload()} /> : this.props.children; }
}
