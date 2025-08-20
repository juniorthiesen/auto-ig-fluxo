
import React, { useState } from 'react';
import { Page, Campaign, Template, StoriesAutomation, InstagramAccount, ScheduledPost, InstagramPost } from './types';
import { MOCK_CAMPAIGNS, MOCK_TEMPLATES, MOCK_STORIES_AUTOMATION, MOCK_ANALYTICS, MOCK_SCHEDULED_POSTS, MOCK_POSTS } from './constants';
import { CampaignIcon, DashboardIcon, StoryIcon, TemplateIcon, SettingsIcon, CalendarIcon } from './components/icons';
import DashboardPage from './pages/DashboardPage';
import CampaignsPage from './pages/CampaignsPage';
import StoriesAutomationPage from './pages/StoriesAutomationPage';
import TemplatesPage from './pages/TemplatesPage';
import SettingsPage from './pages/SettingsPage';
import SchedulerPage from './pages/SchedulerPage';

const NavItem: React.FC<{
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  onClick: () => void;
}> = ({ icon, label, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`flex items-center w-full px-4 py-3 rounded-lg transition-colors duration-200 ${
      isActive
        ? 'bg-blue-600 text-white shadow-lg'
        : 'text-gray-400 hover:bg-gray-700 hover:text-white'
    }`}
  >
    {icon}
    <span className="ml-4 font-medium">{label}</span>
  </button>
);

export default function App() {
  const [activePage, setActivePage] = useState<Page>('dashboard');
  const [campaigns, setCampaigns] = useState<Campaign[]>(MOCK_CAMPAIGNS);
  const [templates, setTemplates] = useState<Template[]>(MOCK_TEMPLATES);
  const [storiesAutomation, setStoriesAutomation] = useState<StoriesAutomation>(MOCK_STORIES_AUTOMATION);
  const [instagramAccount, setInstagramAccount] = useState<InstagramAccount | null>(null);
  const [scheduledPosts, setScheduledPosts] = useState<ScheduledPost[]>(MOCK_SCHEDULED_POSTS);


  const navigation: { id: Page; label: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <DashboardIcon /> },
    { id: 'campaigns', label: 'Campanhas', icon: <CampaignIcon /> },
    { id: 'scheduler', label: 'Agendador', icon: <CalendarIcon /> },
    { id: 'stories', label: 'Automação de Stories', icon: <StoryIcon /> },
    { id: 'templates', label: 'Templates', icon: <TemplateIcon /> },
    { id: 'settings', label: 'Configurações', icon: <SettingsIcon /> },
  ];

  const renderContent = () => {
    switch (activePage) {
      case 'dashboard':
        return <DashboardPage analyticsData={MOCK_ANALYTICS} campaigns={campaigns} />;
      case 'campaigns':
        return <CampaignsPage campaigns={campaigns} setCampaigns={setCampaigns} templates={templates} />;
      case 'scheduler':
        return <SchedulerPage scheduledPosts={scheduledPosts} setScheduledPosts={setScheduledPosts} existingPosts={MOCK_POSTS} />;
      case 'stories':
        return <StoriesAutomationPage storiesAutomation={storiesAutomation} setStoriesAutomation={setStoriesAutomation} />;
      case 'templates':
        return <TemplatesPage templates={templates} setTemplates={setTemplates} />;
      case 'settings':
        return <SettingsPage instagramAccount={instagramAccount} setInstagramAccount={setInstagramAccount} />;
      default:
        return <DashboardPage analyticsData={MOCK_ANALYTICS} campaigns={campaigns} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-800">
      <aside className="w-64 bg-gray-900 text-white p-4 flex flex-col fixed h-full">
        <div className="flex items-center mb-8">
          <div className="bg-gradient-to-tr from-purple-600 to-blue-500 p-2 rounded-lg">
            <CampaignIcon />
          </div>
          <h1 className="text-xl font-bold ml-3">Automação IG</h1>
        </div>
        <nav className="flex flex-col space-y-2">
          {navigation.map((item) => (
            <NavItem
              key={item.id}
              icon={item.icon}
              label={item.label}
              isActive={activePage === item.id}
              onClick={() => setActivePage(item.id)}
            />
          ))}
        </nav>
        <div className="mt-auto p-4 bg-gray-800 rounded-lg text-center">
          <p className="text-sm text-gray-400">Versão 2.0</p>
          <p className="text-xs text-gray-500 mt-1">Otimização de Engajamento</p>
        </div>
      </aside>
      <main className="flex-1 ml-64 p-8 bg-gray-800 text-white">
        {renderContent()}
      </main>
    </div>
  );
}
