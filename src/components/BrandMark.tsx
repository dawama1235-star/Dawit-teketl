import React, { Component, useState, type ReactNode } from 'react';
import { Download, WifiOff, X } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { usePWAInstall } from '../hooks/usePWAInstall';

export function BrandMark({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="64" height="64" rx="12" fill="#0A0A0A" stroke="#262626" strokeWidth="2" />
      <path
        d="M15 17H31C40.3888 17 48 24.6112 48 34C48 43.3888 40.3888 51 31 51H15V17Z"
        stroke="#FAFAFA"
        strokeWidth="4.5"
        strokeLinejoin="miter"
      />
      <path
        d="M25 43V25L39 43V25"
        stroke="#FF5A00"
        strokeWidth="4.5"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <rect x="15" y="11" width="10" height="2.5" fill="#FF5A00" />
    </svg>
  );
}

export function PWAInstallButton({ label }: { label: string }) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) return null;

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={() => void install()}
        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#262626] bg-[#141414] px-4 py-2 text-sm font-medium text-[#FAFAFA] transition-colors hover:border-[#FF5A00] hover:text-[#FF5A00] whitespace-nowrap shrink-0"
      >
        <Download className="h-4 w-4" />
        {label}
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#262626] bg-[#141414] px-4 py-2 text-sm font-medium text-[#FAFAFA] transition-colors hover:border-[#FF5A00] whitespace-nowrap shrink-0"
        >
          <Download className="h-4 w-4" />
          {label}
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
            <div className="w-full max-w-sm rounded-2xl border border-[#262626] bg-[#141414] p-6">
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-lg font-semibold text-white">Install on iPhone / iPad</h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#A3A3A3] hover:bg-[#1C1C1C] hover:text-white"
                  aria-label="Close"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#A3A3A3]">
                1. Tap the Share button in Safari.
                <br />
                2. Scroll down and choose Add to Home Screen.
              </p>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-5 min-h-[44px] w-full rounded-xl bg-[#FF5A00] text-sm font-semibold text-white hover:bg-[#FF7024]"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}

export function OfflineBanner({ message }: { message: string }) {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-20 left-4 right-4 z-50 flex items-center gap-2.5 rounded-xl border border-[#FF5A00]/40 bg-[#141414] px-4 py-3 text-xs font-medium text-[#FAFAFA] shadow-lg lg:bottom-6 lg:left-auto lg:right-6 lg:max-w-sm"
    >
      <WifiOff className="h-4 w-4 shrink-0 text-[#FF5A00]" />
      <span>{message}</span>
    </div>
  );
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, message: error.message || 'Unexpected error' };
  }

  componentDidCatch(error: Error) {
    console.error('Application Error:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#0A0A0A] px-6 text-center text-[#FAFAFA]">
          <BrandMark size={48} />
          <h1 className="mt-6 text-2xl font-bold">Something went wrong</h1>
          <p className="mt-2 max-w-md text-sm text-[#A3A3A3]">{this.state.message}</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 min-h-[44px] rounded-xl bg-[#FF5A00] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#FF7024]"
          >
            Reload App
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
