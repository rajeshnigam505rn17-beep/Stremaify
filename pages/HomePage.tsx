
import React, { useState, useEffect } from 'react';
import ContentCarousel from '../components/ContentCarousel';
import { MOCK_CONTENT, FEATURED_CONTENT } from '../constants';
import { ContentItem } from '../types';
import PlayIcon from '../components/icons/PlayIcon';
import InfoIcon from '../components/icons/InfoIcon';
import Spinner from '../components/Spinner';
import ImageWithLoader from '../components/ImageWithLoader';
import PlusIcon from '../components/icons/PlusIcon';
import CheckIcon from '../components/icons/CheckIcon';

interface HomePageProps {
  onSelectContent: (item: ContentItem) => void;
  myList: number[];
  onToggleMyList: (id: number) => void;
}

const FeaturedSection: React.FC<{ item: ContentItem, onSelectContent: (item: ContentItem) => void, myList: number[], onToggleMyList: (id: number) => void }> = ({ item, onSelectContent, myList, onToggleMyList }) => {
  const isInMyList = myList.includes(item.id);
  return (
    <div className="relative h-[50vh] md:h-[80vh] w-full mb-8 md:mb-12">
      <ImageWithLoader 
        src={item.bannerUrl} 
        alt={item.title} 
        className="w-full h-full object-cover"
        containerClassName="w-full h-full"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent"></div>
      <div className="absolute bottom-0 left-0 p-4 md:p-8 lg:p-12 w-full md:w-2/3 lg:w-1/2">
        <h2 className="text-2xl md:text-4xl lg:text-5xl font-extrabold text-white mb-4">{item.title}</h2>
        <p className="hidden md:block text-gray-200 mb-6 line-clamp-3">{item.description}</p>
        <div className="flex items-center space-x-4">
          <button className="flex items-center bg-white text-black font-bold px-6 py-2 rounded hover:bg-gray-200 transition">
            <PlayIcon className="w-6 h-6 mr-2" />
            <span>Play</span>
          </button>
           <button onClick={() => onToggleMyList(item.id)} className="flex items-center bg-gray-500 bg-opacity-70 text-white font-bold px-6 py-2 rounded hover:bg-opacity-50 transition">
            {isInMyList ? <CheckIcon className="w-6 h-6 mr-2" /> : <PlusIcon className="w-6 h-6 mr-2" />}
            <span>My List</span>
          </button>
          <button onClick={() => onSelectContent(item)} className="flex items-center bg-gray-500 bg-opacity-70 text-white font-bold px-6 py-2 rounded hover:bg-opacity-50 transition">
            <InfoIcon className="w-6 h-6 mr-2" />
            <span>More Info</span>
          </button>
        </div>
      </div>
    </div>
  )
};

const HomePage: React.FC<HomePageProps> = ({ onSelectContent, myList, onToggleMyList }) => {
  const [loading, setLoading] = useState(true);
  const myListContent = MOCK_CONTENT.filter(item => myList.includes(item.id));

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500); // Simulate 1.5 second loading time
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Spinner className="w-16 h-16" />
      </div>
    );
  }

  return (
    <div className="pb-16 md:pb-0">
      <FeaturedSection item={FEATURED_CONTENT} onSelectContent={onSelectContent} myList={myList} onToggleMyList={onToggleMyList} />
      {myListContent.length > 0 && <ContentCarousel title="My List" items={myListContent} onSelectContent={onSelectContent} myList={myList} onToggleMyList={onToggleMyList} />}
      <ContentCarousel title="Trending Now" items={MOCK_CONTENT.slice(0, 10)} onSelectContent={onSelectContent} myList={myList} onToggleMyList={onToggleMyList} />
      <ContentCarousel title="New Releases" items={MOCK_CONTENT.slice(10, 20).reverse()} onSelectContent={onSelectContent} myList={myList} onToggleMyList={onToggleMyList} />
      <ContentCarousel title="Top 10 in India Today" items={MOCK_CONTENT.slice(5, 15)} onSelectContent={onSelectContent} myList={myList} onToggleMyList={onToggleMyList} />
      <ContentCarousel title="Continue Watching" items={MOCK_CONTENT.slice(2, 7)} onSelectContent={onSelectContent} myList={myList} onToggleMyList={onToggleMyList} />
      <ContentCarousel title="Action & Adventure" items={MOCK_CONTENT.filter(c => c.genre.includes('Action'))} onSelectContent={onSelectContent} myList={myList} onToggleMyList={onToggleMyList} />
    </div>
  );
};

export default HomePage;
