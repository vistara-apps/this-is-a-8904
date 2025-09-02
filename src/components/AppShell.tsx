import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Home, Search, Plus, MessageCircle, User } from 'lucide-react';

interface AppShellProps {
  children: React.ReactNode;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export const AppShell: React.FC<AppShellProps> = ({ 
  children, 
  activeTab, 
  onTabChange 
}) => {
  const tabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'search', label: 'Browse', icon: Search },
    { id: 'post', label: 'Post Gig', icon: Plus },
    { id: 'messages', label: 'Messages', icon: MessageCircle },
    { id: 'profile', label: 'Profile', icon: User },
  ];
  
  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="heading text-primary">LocalConnect</h1>
              <p className="caption text-text-secondary">Your neighborhood hub</p>
            </div>
            <ConnectButton />
          </div>
        </div>
      </header>
      
      {/* Main Content */}
      <main className="max-w-xl mx-auto px-4 py-4 pb-20">
        {children}
      </main>
      
      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-surface border-t border-gray-200">
        <div className="max-w-xl mx-auto px-4">
          <div className="flex justify-around py-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              
              return (
                <button
                  key={tab.id}
                  onClick={() => onTabChange(tab.id)}
                  className={`flex flex-col items-center py-2 px-3 transition-colors ${
                    isActive 
                      ? 'text-primary' 
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  <Icon className="w-5 h-5 mb-1" />
                  <span className="text-xs">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>
    </div>
  );
};