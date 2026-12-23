import { Component } from 'react';

// Menangkap error render di mana pun di pohon UI supaya aplikasi tidak
// berakhir sebagai layar putih kosong.
export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error('[LearnHub] Unhandled UI error:', error, info);
  }

  render() {
    if (this.state.error) {
      return (
        <div className="error-boundary" role="alert">
          <div className="error-boundary-card">
            <h1>Ups, ada yang error</h1>
            <p>Aplikasi mengalami kesalahan tak terduga. Coba muat ulang halaman.</p>
            <button type="button" className="btn btn-primary btn-md" onClick={() => window.location.reload()}>
              Muat Ulang
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
