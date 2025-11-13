import React from 'react';
import { ContentItem } from '../types';
import PlayIcon from './icons/PlayIcon';
import PlusIcon from './icons/PlusIcon';
import LikeIcon from './icons/LikeIcon';
import InfoIcon from './icons/InfoIcon';
import ImageWithLoader from './ImageWithLoader';
import CheckIcon from './icons/CheckIcon';

interface MovieCardProps {
  item: ContentItem;
  onSelect: (item: ContentItem) => void;
  myList: number[];
  onToggleMyList: (id: number) => void;
}

const MovieCard: React.FC<MovieCardProps> = ({ item, onSelect, myList, onToggleMyList }) => {
  const isInMyList = myList.includes(item.id);

  return (
    <div className="group relative aspect-[2/3] w-full bg-brand-gray rounded-lg overflow-hidden cursor-pointer transform transition-all duration-300 hover:scale-105 hover:z-10 shadow-lg hover:shadow-2xl hover:shadow-black/50">
      <ImageWithLoader
        src={item.thumbnailUrl}
        alt={item.title}
        containerClassName="w-full h-full"
        className="w-full h-full object-cover"
        spinnerClassName="w-6 h-6"
      />
      
      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-70 transition-all duration-300 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100">
        <h3 className="text-white text-lg font-bold mb-2 truncate">{item.title}</h3>
        <div className="flex items-center justify-between text-xs text-gray-300 mb-4">
          <span>{item.releaseYear}</span>
          <span>{item.duration}</span>
          <span className="border border-gray-400 px-1 rounded">{item.rating}</span>
        </div>
        <div className="flex items-center justify-between">
          <button className="bg-white text-black rounded-full p-2 hover:bg-gray-200 transition">
            <PlayIcon className="w-5 h-5" />
          </button>
          <div className="flex items-center space-x-2">
            <button onClick={(e) => { e.stopPropagation(); onToggleMyList(item.id); }} className="border-2 border-gray-400 rounded-full p-2 hover:border-white transition">
              {isInMyList ? <CheckIcon className="w-4 h-4" /> : <PlusIcon className="w-4 h-4" />}
            </button>
            <button className="border-2 border-gray-400 rounded-full p-2 hover:border-white transition">
              <LikeIcon className="w-4 h-4" />
            </button>
             <button onClick={() => onSelect(item)} className="border-2 border-gray-400 rounded-full p-2 hover:border-white transition">
              <InfoIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;