import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import styles from './MovieModal.module.css';
import type { Movie } from '../../types/movie';

interface MovieModalProps {
  readonly movie: Movie;
  readonly onClose: () => void;
}

const IMAGE_BASE_ORIGINAL = 'https://image.tmdb.org/t/p/original';

export default function MovieModal({ movie, onClose }: MovieModalProps) {
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleEsc);
    };
  }, [onClose]);

  return createPortal(
    <dialog open>
      <button
        className={styles.backdrop}
        type="button"
        aria-label="Close modal"
        onClick={onClose}
      />
      <div className={styles.modal}>
        <button
          className={styles.closeButton}
          type="button"
          aria-label="Close modal"
          onClick={onClose}
        >
          &times;
        </button>
        <img
          src={`${IMAGE_BASE_ORIGINAL}${movie.backdrop_path}`}
          alt={movie.title}
          className={styles.image}
        />
        <div className={styles.content}>
          <h2 className={styles.content_h2}>{movie.title}</h2>
          <p className={styles.content_p}>{movie.overview}</p>
          <p className={styles.content_p}>
            <strong>Release Date:</strong> {movie.release_date}
          </p>
          <p className={styles.content_p}>
            <strong>Rating:</strong> {movie.vote_average}/10
          </p>
        </div>
      </div>
    </dialog>,
    document.getElementById('moviemodal') as HTMLElement
  );
}
