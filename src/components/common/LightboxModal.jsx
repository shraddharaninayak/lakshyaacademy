import React, { useEffect } from 'react';

export default function LightboxModal({
  isOpen,
  imageSrc,
  caption,
  counterText,
  onClose,
  onPrev,
  onNext,
  imageId = 'lightboxImg',
  captionId = 'lightboxCaption',
  counterId = 'lightboxCounter'
}) {
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight' && onNext) onNext();
      else if (e.key === 'ArrowLeft' && onPrev) onPrev();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose, onNext, onPrev]);

  return (
    <div
      className={`lightbox-modal${isOpen ? ' active' : ''}`}
      id={imageId === 'storyLightboxImg' ? 'storyLightboxModal' : 'galleryLightbox'}
      role="dialog"
      aria-modal="true"
      aria-label="Image Preview"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="lightbox-content">
        <button
          type="button"
          className="lightbox-close"
          id={imageId === 'storyLightboxImg' ? 'storyLightboxClose' : 'lightboxClose'}
          aria-label="Close Preview"
          onClick={onClose}
        >
          &times;
        </button>

        {onPrev && (
          <button
            type="button"
            className="lightbox-nav lightbox-prev"
            id={imageId === 'storyLightboxImg' ? 'storyLightboxPrev' : 'lightboxPrev'}
            aria-label="Previous Image"
            onClick={(e) => {
              e.stopPropagation();
              onPrev();
            }}
          >
            &#10094;
          </button>
        )}

        {imageSrc && (
          <img
            src={imageSrc}
            alt={caption || 'Lakshya Career Academy Image Preview'}
            className="lightbox-img"
            id={imageId}
            decoding="async"
          />
        )}

        {onNext && (
          <button
            type="button"
            className="lightbox-nav lightbox-next"
            id={imageId === 'storyLightboxImg' ? 'storyLightboxNext' : 'lightboxNext'}
            aria-label="Next Image"
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
          >
            &#10095;
          </button>
        )}

        <div className="lightbox-caption" id={captionId}>
          {caption}
        </div>
        <div
          className="lightbox-counter"
          id={counterId}
          style={{ color: '#E2E8F0', fontSize: '0.85rem', marginTop: '0.35rem', letterSpacing: '0.05em' }}
        >
          {counterText}
        </div>
      </div>
    </div>
  );
}
