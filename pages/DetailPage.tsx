
import React, { useState } from 'react';
import { ContentItem } from '../types';
import PlayIcon from '../components/icons/PlayIcon';
import PlusIcon from '../components/icons/PlusIcon';
import LikeIcon from '../components/icons/LikeIcon';
import ContentCarousel from '../components/ContentCarousel';
import { MOCK_CONTENT } from '../constants';
import ImageWithLoader from '../components/ImageWithLoader';
import CheckIcon from '../components/icons/CheckIcon';
import Spinner from '../components/Spinner';

interface DetailPageProps {
  content: ContentItem | null;
  onPlay: () => void;
  onBack: () => void;
  onSelectContent: (item: ContentItem) => void;
  myList: number[];
  onToggleMyList: (id: number) => void;
}

const DetailPage: React.FC<DetailPageProps> = ({ content, onPlay, onBack, onSelectContent, myList, onToggleMyList }) => {
  if (!content) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Spinner className="w-16 h-16" />
      </div>
    );
  }

  const [activeTab, setActiveTab] = useState(content.seasons ? content.seasons[0].season : 0);
  const isInMyList = myList.includes(content.id);

  return (
    <div className="pb-16 md:pb-0">
      <div className="relative h-[40vh] md:h-[60vh]">
        <ImageWithLoader
            src={content.bannerUrl}
            alt={content.title}
            className="w-full h-full object-cover"
            containerClassName="w-full h-full"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black"></div>
        <button onClick={onBack} className="absolute top-4 left-4 md:top-6 md:left-8 bg-black bg-opacity-50 rounded-full p-2 hover:bg-opacity-80 transition z-10">
           <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
           </svg>
        </button>
      </div>

      <div className="container mx-auto px-4 md:px-8 -mt-24 relative z-10">
        <h1 className="text-3xl md:text-5xl font-extrabold mb-4">{content.title}</h1>
        <div className="flex items-center space-x-4 mb-4 text-gray-300">
          <span>{content.releaseYear}</span>
          <span className="border border-gray-400 px-2 rounded text-sm">{content.rating}</span>
          <span>{content.duration}</span>
        </div>
        <div className="flex items-center space-x-4 mb-8">
          <button onClick={onPlay} className="flex items-center bg-white text-black font-bold px-6 py-2 rounded hover:bg-gray-200 transition text-lg">
            <PlayIcon className="w-6 h-6 mr-2" />
            Play
          </button>
          <button onClick={() => onToggleMyList(content.id)} className="border-2 border-gray-400 rounded-full p-3 hover:border-white transition">
            {isInMyList ? <CheckIcon className="w-5 h-5" /> : <PlusIcon className="w-5 h-5" />}
          </button>
          <button className="border-2 border-gray-400 rounded-full p-3 hover:border-white transition">
            <LikeIcon className="w-5 h-5" />
          </button>
        </div>
        
        <p className="max-w-3xl text-gray-200 mb-8">{content.description}</p>
        
        <div className="text-sm text-gray-400 mb-12">
            <p><span className="font-semibold text-gray-100">Cast:</span> {content.cast.join(', ')}</p>
            <p><span className="font-semibold text-gray-100">Genres:</span> {content.genre.join(', ')}</p>
        </div>

        {content.type === 'series' && content.seasons && (
          <div className="mb-12">
            <div className="flex border-b border-brand-gray mb-4">
              {content.seasons.map(season => (
                <button 
                  key={season.season} 
                  onClick={() => setActiveTab(season.season)}
                  className={`px-4 py-2 text-lg font-semibold transition ${activeTab === season.season ? 'text-white border-b-2 border-brand-red' : 'text-gray-400'}`}
                >
                  Season {season.season}
                </button>
              ))}
            </div>
            <div>
              {content.seasons.find(s => s.season === activeTab)?.episodes.map(ep => (
                <div key={ep.episode} className="flex items-center p-4 rounded-lg hover:bg-brand-gray transition cursor-pointer mb-2">
                  <div className="w-1/4 md:w-1/6 relative">
                    <ImageWithLoader
                        src={ep.thumbnailUrl}
                        alt={ep.title}
                        className="w-full aspect-video object-cover rounded"
                        containerClassName="w-full aspect-video rounded"
                        spinnerClassName="w-6 h-6"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 hover:opacity-100 transition">
                      <PlayIcon className="w-8 h-8"/>
                    </div>
                     <div className="absolute bottom-0 left-0 h-1 bg-brand-red" style={{width: `${ep.progress}%`}}></div>
                  </div>
                  <div className="flex-grow px-4">
                    <h4 className="font-bold">{ep.episode}. {ep.title}</h4>
                  </div>
                  <span className="text-sm text-gray-400">{ep.duration}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <ContentCarousel title="More Like This" items={MOCK_CONTENT.slice(3,13)} onSelectContent={onSelectContent} myList={myList} onToggleMyList={onToggleMyList} />
      </div>
    </div>
  );
};

export default DetailPage;
