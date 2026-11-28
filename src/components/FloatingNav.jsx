import React from 'react';
import { Home, ScanLine, HeartPulse, Clock, User } from 'lucide-react';

export function FloatingNav({ activeTab, onNavigate, t }) {
  const items = [
    { id: 'home', label: t.navHome, icon: Home },
    { id: 'barcode', label: t.navScan, icon: ScanLine },
    { id: 'advisor', label: t.navAdvisor, icon: HeartPulse },
    { id: 'history', label: t.navHistory, icon: Clock },
    { id: 'profile', label: t.navProfile, icon: User },
  ];

  return (
    <nav
      aria-label="Main navigation"
      className="pointer-events-auto mx-auto flex h-[72px] w-[calc(100%-24px)] max-w-[342px] items-center justify-between rounded-[36px] bg-[var(--ag-ink)] px-2.5 shadow-xl ag-dark-surface"
    >
      {items.map((item) => {
        const Icon = item.icon;
        const isActive = activeTab === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
            aria-label={item.label}
            aria-current={isActive ? 'page' : undefined}
            className={`ag-focus-ring flex min-h-[52px] min-w-[48px] items-center justify-center gap-1.5 rounded-full transition-all duration-200 ${
              isActive
                ? 'bg-[var(--ag-gold)] px-3.5 text-[var(--ag-ink)] font-semibold shadow-sm ag-accent-btn'
                : 'text-white/85 hover:bg-white/10 hover:text-white'
            }`}
          >
            <Icon className="h-5 w-5 shrink-0" strokeWidth={isActive ? 2.4 : 2} />
            {isActive && (
              <span className="text-[14px] font-semibold leading-none whitespace-nowrap">
                {item.label}
              </span>
            )}
          </button>
        );
      })}
    </nav>
  );
}
