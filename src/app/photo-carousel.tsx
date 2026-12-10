'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  Children,
  isValidElement,
  useId,
  useRef,
  useState,
  type ReactNode,
} from 'react';

export default function PhotoCarousel({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  const track = useRef<HTMLDivElement>(null);
  const trackId = useId();
  const [activeIndex, setActiveIndex] = useState(0);
  const slides = Children.toArray(children);

  function goTo(index: number) {
    const element = track.current;
    if (element && index >= 0 && index < slides.length) {
      element.scrollTo({ left: element.clientWidth * index });
    }
  }

  return (
    <div className="photo-carousel" role="group" aria-label={label + ' photos'}>
      <div
        className="photo-track"
        id={trackId}
        ref={track}
        tabIndex={0}
        aria-label="Slides"
        onScroll={({ currentTarget }) => {
          const index = Math.round(
            currentTarget.scrollLeft / currentTarget.clientWidth,
          );
          setActiveIndex(index);
        }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault();
            goTo(activeIndex + (event.key === 'ArrowRight' ? 1 : -1));
          }
        }}
      >
        {slides.map((slide) => (
          <div
            className="photo-slide"
            key={isValidElement(slide) ? slide.key : String(slide)}
          >
            {slide}
          </div>
        ))}
      </div>
      <div className="photo-controls">
        <button
          type="button"
          aria-label={label + ': previous photo'}
          aria-controls={trackId}
          disabled={activeIndex === 0}
          onClick={() => goTo(activeIndex - 1)}
        >
          <ChevronLeft size={18} strokeWidth={1.5} aria-hidden />
        </button>
        <span role="status" aria-atomic="true">
          {activeIndex + 1} / {slides.length}
        </span>
        <button
          type="button"
          aria-label={label + ': next photo'}
          aria-controls={trackId}
          disabled={activeIndex === slides.length - 1}
          onClick={() => goTo(activeIndex + 1)}
        >
          <ChevronRight size={18} strokeWidth={1.5} aria-hidden />
        </button>
      </div>
    </div>
  );
}
