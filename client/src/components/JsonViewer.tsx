import { useState } from 'react';

interface JsonViewerProps {
  data: unknown;
}

export default function JsonViewer({ data }: JsonViewerProps) {
  const [copied, setCopied] = useState(false);

  const jsonString = JSON.stringify(data, null, 2);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(jsonString);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const highlightJson = (json: string): string => {
    return json
      .replace(/"([^"]+)":/g, '<span class="text-accent">"$1"</span>:')
      .replace(/: "([^"]*)"([,\n])/g, ': <span class="text-emerald-400">"$1"</span>$2')
      .replace(/: (\d+)([,\n])/g, ': <span class="text-sky-400">$1</span>$2')
      .replace(/: (true|false)([,\n])/g, ': <span class="text-amber-400">$1</span>$2')
      .replace(/: (null)([,\n])/g, ': <span class="text-text-muted">$1</span>$2');
  };

  return (
    <div className="relative">
      <button
        onClick={handleCopy}
        className="absolute top-2 right-2 flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md 
                   bg-surface-tertiary hover:bg-border text-text-muted hover:text-text-secondary transition-colors"
      >
        {copied ? (
          <>
            <svg className="w-3.5 h-3.5 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span>Copied</span>
          </>
        ) : (
          <>
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
            <span>Copy</span>
          </>
        )}
      </button>
      <pre 
        className="text-[13px] font-mono leading-relaxed text-text-secondary bg-surface-secondary rounded-lg p-4 pr-20 overflow-auto"
        dangerouslySetInnerHTML={{ __html: highlightJson(jsonString) }}
      />
    </div>
  );
}
