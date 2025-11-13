
import React from 'react';
import { ContentItem } from '../types';
import MovieCard from './MovieCard';

interface ContentCarouselProps {
  title: string;
  items: ContentItem[];
  onSelectContent: (item: ContentItem) => void;
  myList: number[];
  onToggleMyList: (id: number) => void;
}

const ContentCarousel: React.FC<ContentCarouselProps> = ({ title, items, onSelectContent, myList, onToggleMyList }) => {
  return (
    <div className="mb-8 md:mb-12">
      <h2 className="text-xl md:text-2xl font-bold mb-4 px-4 md:px-8">{title}</h2>
      <div className="relative">
        <div className="flex space-x-4 overflow-x-auto pb-4 px-4 md:px-8 scrollbar-hide">
          {items.map(item => (
            <div key={item.id} className="flex-shrink-0 w-40 md:w-52 lg:w-60">
              <MovieCard item={item} onSelect={onSelectContent} myList={myList} onToggleMyList={onToggleMyList} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Helper style to hide scrollbar (works on most browsers)
const style = document.createElement('style');
style.innerHTML = `
  .scrollbar-hide::-webkit-scrollbar {
    display: none;
  }
  .scrollbar-hide {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
`;
document.head.appendChild(style);


export default ContentCarousel;
