
import React, { useState, useCallback } from 'react';
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import HomePage from './pages/HomePage';
import DetailPage from './pages/DetailPage';
import PlayerPage from './pages/PlayerPage';
import ProfilePage from './pages/ProfilePage';
import { Page, ContentItem } from './types';
import { MOCK_CONTENT } from './constants';
import LoggedInHeader from './components/LoggedInHeader';
import BottomNav from './components/BottomNav';
import SearchPage from './pages/SearchPage';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [selectedContent, setSelectedContent] = useState<ContentItem | null>(null);
  const [historyStack, setHistoryStack] = useState<Page[]>(['landing']);
  const [myList, setMyList] = useState<number[]>([2, 5, 8]); // Pre-populate My List

  const navigateTo = useCallback((page: Page) => {
    // Avoid pushing the same page consecutively
    if (page === currentPage) return;
    setHistoryStack(prev => [...prev, page]);
    setCurrentPage(page);
  }, [currentPage]);

  const goBack = useCallback(() => {
    setHistoryStack(prev => {
      if (prev.length <= 1) return prev;
      const newStack = [...prev];
      newStack.pop();
      setCurrentPage(newStack[newStack.length - 1]);
      return newStack;
    });
  }, []);

  const handleLogin = () => {
    setIsLoggedIn(true);
    navigateTo('home');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentPage('landing');
    setHistoryStack(['landing']);
  };

  const handleSelectContent = useCallback((content: ContentItem) => {
    // Set to null to show loading spinner on detail page
    setSelectedContent(null);
    navigateTo('detail');

    // Simulate network request to fetch content details
    setTimeout(() => {
      setSelectedContent(content);
    }, 1000);
  }, [navigateTo]);

  const handleToggleMyList = useCallback((contentId: number) => {
    setMyList(prevList => {
      if (prevList.includes(contentId)) {
        return prevList.filter(id => id !== contentId);
      } else {
        return [...prevList, contentId];
      }
    });
  }, []);

  const renderPage = () => {
    if (!isLoggedIn) {
      switch (currentPage) {
        case 'login':
          return <AuthPage onLogin={handleLogin} onNavigateToLanding={() => navigateTo('landing')} />;
        case 'landing':
        default:
          return <LandingPage onNavigateToLogin={() => navigateTo('login')} />;
      }
    }

    const commonPageProps = {
      onSelectContent: handleSelectContent,
      myList: myList,
      onToggleMyList: handleToggleMyList,
    };

    switch (currentPage) {
      case 'home':
        return <HomePage {...commonPageProps} />;
      case 'detail':
        // DetailPage will now handle its own loading state when content is null
        return <DetailPage content={selectedContent} onPlay={() => navigateTo('player')} onBack={goBack} {...commonPageProps} />;
      case 'player':
        return selectedContent ? <PlayerPage content={selectedContent} onBack={goBack} /> : <HomePage {...commonPageProps} />;
      case 'profile':
        return <ProfilePage onLogout={handleLogout} />;
      case 'search':
        return <SearchPage {...commonPageProps} />;
      case 'downloads':
         return <HomePage {...commonPageProps} />; // Simplified downloads view
      default:
        return <HomePage {...commonPageProps} />;
    }
  };
  
  return (
    <div className="bg-brand-black min-h-screen">
      {isLoggedIn && <LoggedInHeader onNavigate={navigateTo} onLogout={handleLogout} />}
      <main className={isLoggedIn ? "pt-16 md:pt-20" : ""}>
        {renderPage()}
      </main>
      {isLoggedIn && <BottomNav onNavigate={navigateTo} currentPage={currentPage}/>}
    </div>
  );
};

export default App;
