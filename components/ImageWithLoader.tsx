import React, { useState } from 'react';
import Spinner from './Spinner';

interface ImageWithLoaderProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  containerClassName?: string;
  spinnerClassName?: string;
}

const ImageWithLoader: React.FC<ImageWithLoaderProps> = ({ 
  src, 
  alt, 
  className, 
  containerClassName,
  spinnerClassName = "w-8 h-8",
  ...props 
}) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={`relative ${containerClassName || ''} bg-brand-gray overflow-hidden`}>
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-brand-gray">
          <Spinner className={spinnerClassName}/>
        </div>
      )}
      <img
        src={src}
        alt={alt}
        className={`transition-opacity duration-300 ${className || ''} ${loaded ? 'opacity-100' : 'opacity-0'}`}
        onLoad={() => setLoaded(true)}
        {...props}
      />
    </div>
  );
};

export default ImageWithLoader;
