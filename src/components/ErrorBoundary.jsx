import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('MindCare ErrorBoundary caught:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-mindcare-bg px-6 text-center">
          <div className="text-7xl mb-8">🌿</div>
          <h1 className="font-heading text-3xl font-bold text-mindcare-textPrimary mb-4">
            Terjadi kesalahan
          </h1>
          <p className="text-mindcare-textSecondary text-lg mb-10 max-w-[320px] leading-relaxed">
            Jangan khawatir — data kamu tetap aman. Silakan muat ulang halaman untuk melanjutkan.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="bg-mindcare-lavender text-white font-bold px-10 py-4 rounded-full text-lg shadow-md hover:opacity-90 transition-opacity"
          >
            Muat Ulang Aplikasi
          </button>
          {import.meta.env.DEV && (
            <details className="mt-10 text-left w-full max-w-sm">
              <summary className="text-xs font-bold text-mindcare-textSecondary cursor-pointer uppercase tracking-widest">
                Detail kesalahan (dev only)
              </summary>
              <pre className="text-[10px] text-red-400 mt-3 overflow-auto bg-white p-4 rounded-2xl max-h-40 shadow-inner">
                {this.state.error?.toString()}
              </pre>
            </details>
          )}
        </div>
      );
    }


    return this.props.children;
  }
}
