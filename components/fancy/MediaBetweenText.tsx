import React, { useState } from 'react';
import useScreenSize from '../../hooks/useScreenSize';

interface MediaBetweenTextProps {
  firstText: string;
  secondText: string;
  mediaUrl: string;
  className?: string;
  mediaContainerClassName?: string;
  mediaWidths?: { mobile: string; desktop: string };
}

const MediaBetweenText: React.FC<MediaBetweenTextProps> = ({
  firstText,
  secondText,
  mediaUrl,
  className = "",
  mediaContainerClassName = "w-full h-[30px] sm:h-[100px] overflow-hidden mx-1 sm:mx-2",
  mediaWidths = { mobile: '40px', desktop: '120px' }
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const screenSize = useScreenSize();

  const isMobile = screenSize.lessThan('sm');
  const mediaWidth = isMobile ? mediaWidths.mobile : mediaWidths.desktop;

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`flex flex-row items-center justify-center ${className}`}
    >
      <span>{firstText}</span>
      <div
        className={`relative inline-block transition-all duration-500 ease-in-out ${mediaContainerClassName}`}
        style={{ width: isHovered ? mediaWidth : '0px' }}
      >
        <img
          src={mediaUrl}
          alt="Architectural detail"
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>
      <span>{secondText}</span>
    </div>
  );
};

export default MediaBetweenText;
