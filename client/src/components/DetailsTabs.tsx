import { useState } from 'react';
import { SessionDetails } from '../types';
import JsonViewer from './JsonViewer';

interface DetailsTabsProps {
  data: SessionDetails;
}

type TabKey = 'session' | 'payment' | 'customer' | 'charge' | 'method' | 'raw';

export default function DetailsTabs({ data }: DetailsTabsProps) {
  const [activeTab, setActiveTab] = useState<TabKey>('session');

  const tabs: { key: TabKey; label: string }[] = [
    { key: 'session', label: 'Session' },
    { key: 'payment', label: 'Payment' },
    { key: 'customer', label: 'Customer' },
    { key: 'charge', label: 'Charge' },
    { key: 'method', label: 'Method' },
    { key: 'raw', label: 'Raw' },
  ];

  const getTabContent = () => {
    switch (activeTab) {
      case 'session':
        return <JsonViewer data={sanitizeForDisplay(data.session)} />;
      case 'payment':
        return data.paymentIntent ? (
          <JsonViewer data={sanitizeForDisplay(data.paymentIntent)} />
        ) : (
          <EmptyState message="No payment intent data" />
        );
      case 'customer':
        return data.customer ? (
          <JsonViewer data={sanitizeForDisplay(data.customer)} />
        ) : (
          <EmptyState message="No customer data" />
        );
      case 'charge':
        return data.charge ? (
          <JsonViewer data={sanitizeForDisplay(data.charge)} />
        ) : (
          <EmptyState message="No charge data" />
        );
      case 'method':
        return data.paymentMethod ? (
          <JsonViewer data={sanitizeForDisplay(data.paymentMethod)} />
        ) : (
          <EmptyState message="No payment method data" />
        );
      case 'raw':
        return <JsonViewer data={sanitizeForDisplay(data)} />;
      default:
        return null;
    }
  };

  return (
    <div className="bg-surface border border-border rounded-xl overflow-hidden">
      <div className="border-b border-border">
        <div className="flex">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-3 text-sm font-medium transition-colors relative
                ${activeTab === tab.key 
                  ? 'text-text-primary' 
                  : 'text-text-muted hover:text-text-secondary'}`}
            >
              {tab.label}
              {activeTab === tab.key && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent" />
              )}
            </button>
          ))}
        </div>
      </div>
      
      <div className="p-4 min-h-[400px] max-h-[600px] overflow-auto">
        {getTabContent()}
      </div>
    </div>
  );
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="flex items-center justify-center h-[300px] text-text-muted text-sm">
      {message}
    </div>
  );
}

function sanitizeForDisplay(obj: unknown): unknown {
  if (obj === null || obj === undefined) return null;
  if (typeof obj !== 'object') return obj;
  if (Array.isArray(obj)) return obj.map(sanitizeForDisplay);

  const sanitized: Record<string, unknown> = {};
  const sensitiveKeys = ['client_secret', 'secret'];
  
  for (const [key, value] of Object.entries(obj as Record<string, unknown>)) {
    if (sensitiveKeys.includes(key)) {
      sanitized[key] = '[REDACTED]';
    } else if (typeof value === 'object' && value !== null) {
      sanitized[key] = sanitizeForDisplay(value);
    } else {
      sanitized[key] = value;
    }
  }
  
  return sanitized;
}
