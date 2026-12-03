import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData } from '../data/portfolio';
import TiltCard from './ui/TiltCard';

const AchievementCard = ({ achievement, variants }) => {
  const imageList = achievement.images?.length
    ? achievement.images
    : achievement.image
      ? [achievement.image]
      : [];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [erroredIndices, setErroredIndices] = useState({});
  const [isPaused, setIsPaused] = useState(false);

  const currentImage = imageList[currentIndex];
  const hasValidImage = Boolean(currentImage && !erroredIndices[currentIndex]);
  const hasMultipleImages = imageList.length > 1;

  useEffect(() => {
    if (!hasMultipleImages || isPaused) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % imageList.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [hasMultipleImages, isPaused, imageList.length]);

  const handlePrev = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + imageList.length) % imageList.length);
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % imageList.length);
  };

  const handleImageError = () => {
    setErroredIndices((prev) => ({ ...prev, [currentIndex]: true }));
  };

  return (
    <TiltCard className="bg-bg-card border border-border-main rounded-lg flex flex-col hover:border-accent-cyan/50 hover:shadow-neon-cyan transition-all duration-300 relative z-10 hover:z-50 h-full group">
      <motion.div
        variants={variants}
        className="flex flex-col flex-grow relative h-full"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Card Header Image / Cyber Banner with Project-style Hover Zoom */}
        <div className="h-56 w-full flex-shrink-0 relative bg-bg-alt rounded-t-lg border-b border-border-main">
          {hasValidImage ? (
            <AnimatePresence mode="wait">
              <motion.img
                key={currentImage}
                src={currentImage}
                alt={`${achievement.title}${hasMultipleImages ? ` (${currentIndex + 1}/${imageList.length})` : ''}`}
                onError={handleImageError}
                className="w-full h-full object-cover object-[center_40%] rounded-t-lg shadow-lg"
                initial={{ opacity: 0.35 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0.35 }}
                whileHover={{ scale: 1.12 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
              />
            </AnimatePresence>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-accent-purple/10 via-bg-card to-accent-cyan/10 relative rounded-t-lg overflow-hidden">
              {/* Subtle cyber grid backdrop */}
              <div
                className="absolute inset-0 opacity-15 pointer-events-none"
                style={{
                  backgroundImage: 'radial-gradient(circle at 1px 1px, var(--accent-cyan) 1px, transparent 0)',
                  backgroundSize: '16px 16px',
                }}
              />
              <div className="w-14 h-14 rounded-full bg-accent-cyan/10 border border-accent-cyan/30 flex items-center justify-center text-accent-cyan shadow-neon-cyan/20 shadow-lg mb-2 group-hover:scale-110 transition-transform duration-300">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-7 h-7"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="8" r="6" />
                  <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
                </svg>
              </div>
              <span className="text-[10px] font-mono text-muted uppercase tracking-wider">
                {achievement.organizer || 'Recognition'}
              </span>
            </div>
          )}

          {/* Category Tag */}
          {achievement.category && (
            <div className="absolute top-3 left-3 z-10">
              <span className="text-[10px] font-mono uppercase font-bold tracking-widest bg-bg-main/85 text-accent-cyan border border-accent-cyan/30 px-2.5 py-0.5 rounded-full backdrop-blur-md">
                {achievement.category}
              </span>
            </div>
          )}

          {/* Medal / Star Badge */}
          <div className="absolute top-3 right-3 z-10 text-amber-400 bg-bg-main/85 p-1.5 rounded-full border border-amber-400/30 backdrop-blur-md opacity-85 group-hover:opacity-100 transition-opacity shadow-sm">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
            </svg>
          </div>

          {/* Multi-image Carousel Controls */}
          {hasMultipleImages && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous image"
                className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full bg-bg-main/80 text-accent-cyan border border-accent-cyan/30 backdrop-blur-md flex items-center justify-center opacity-90 sm:opacity-0 sm:group-hover:opacity-100 hover:bg-accent-cyan hover:text-black transition-all duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next image"
                className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full bg-bg-main/80 text-accent-cyan border border-accent-cyan/30 backdrop-blur-md flex items-center justify-center opacity-90 sm:opacity-0 sm:group-hover:opacity-100 hover:bg-accent-cyan hover:text-black transition-all duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>

              {/* Dot Indicators */}
              <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5 bg-bg-main/75 border border-border-main px-2.5 py-1 rounded-full backdrop-blur-md">
                {imageList.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setCurrentIndex(idx);
                    }}
                    aria-label={`View image ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-200 ${
                      idx === currentIndex
                        ? 'w-4 bg-accent-cyan shadow-[0_0_8px_rgba(0,229,255,0.6)]'
                        : 'w-1.5 bg-secondary/50 hover:bg-primary'
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Card Body */}
        <div className="flex flex-col flex-grow p-6">
          {achievement.organizer && (
            <span className="text-[10px] font-mono text-accent-purple uppercase tracking-widest font-bold mb-1">
              {achievement.organizer}
            </span>
          )}

          <h3 className="text-lg font-orbitron text-primary group-hover:text-accent-cyan transition-colors">
            {achievement.title}
          </h3>

          {achievement.event && (
            <p className="text-xs font-mono text-accent-cyan mt-1 font-medium">
              {achievement.event}
            </p>
          )}

          {/* Meta: Date & Location */}
          {(achievement.date || achievement.location) && (
            <div className="flex flex-wrap items-center gap-3 mt-3 text-[11px] font-mono text-muted">
              {achievement.date && (
                <span className="flex items-center gap-1.5">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-3.5 w-3.5 text-accent-cyan shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  {achievement.date}
                </span>
              )}
              {achievement.date && achievement.location && (
                <span className="text-border-main">•</span>
              )}
              {achievement.location && (
                <span className="flex items-center gap-1.5">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-3.5 w-3.5 text-accent-purple shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  {achievement.location}
                </span>
              )}
            </div>
          )}

          {achievement.description && (
            <p className="text-xs sm:text-sm text-secondary mt-4 font-mono leading-relaxed border-t border-border-main pt-4 flex-grow">
              {achievement.description}
            </p>
          )}
        </div>
      </motion.div>
    </TiltCard>
  );
};

const Achievements = () => {
  const { achievements } = portfolioData;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { scale: 0.9, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { type: 'spring', stiffness: 100 },
    },
  };

  return (
    <section id="achievements" className="bg-bg-main py-24 px-6 md:px-16 border-t border-border-main">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <p className="text-accent-cyan font-mono text-sm tracking-widest mb-2">// HONORS & COMPETITIONS</p>
          <h2 className="font-orbitron text-2xl md:text-3xl text-primary">
            <span className="text-accent-purple mr-4 opacity-70">//</span>
            ACHIEVEMENTS
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {achievements.map((achievement, index) => (
            <AchievementCard
              key={achievement.id || index}
              achievement={achievement}
              variants={itemVariants}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Achievements;
