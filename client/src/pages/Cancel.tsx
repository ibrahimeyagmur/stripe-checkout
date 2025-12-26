import { Link } from 'react-router-dom';

export default function Cancel() {
  return (
    <div className="min-h-screen pt-14 flex items-center justify-center">
      <div className="max-w-sm w-full text-center px-6">
        <div className="w-12 h-12 rounded-full bg-warning/10 flex items-center justify-center mx-auto mb-5">
          <svg className="w-6 h-6 text-warning" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </div>
        
        <h1 className="text-xl font-semibold text-text-primary mb-2">Payment canceled</h1>
        <p className="text-text-muted text-sm mb-8">
          No charges have been made. You can try again when you're ready.
        </p>

        <Link 
          to="/" 
          className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-white text-sm font-medium py-2.5 px-5 rounded-lg transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span>Try again</span>
        </Link>
      </div>
    </div>
  );
}
