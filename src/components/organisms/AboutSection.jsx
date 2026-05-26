import React from 'react';
import { aboutMePolaroids } from '../../data/mockData';
import { PhotoCard } from '../molecules/PhotoCard';
import './AboutSection.css';

export const AboutSection = () => {
  return (
    <section className="about-section">
      <div className="about-container">
        <div className="section-header about-header">
          <h2 className="font-handlee section-title">About Me</h2>
          <img 
            src="/arrow.svg" 
            alt="" 
            style={{
              position: 'absolute',
              width: '50px',
              height: 'auto',
              top: '60%',
              right: '-70px',
              transform: 'rotate(-20deg) scaleX(-1)',
              pointerEvents: 'none',
              zIndex: 5
            }} 
          />
        </div>
        
        <div className="polaroids-container">
          {aboutMePolaroids.map(polaroid => (
            <PhotoCard 
              key={polaroid.id}
              text={polaroid.text}
              rotation={polaroid.rotation}
              zIndex={polaroid.zIndex}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
