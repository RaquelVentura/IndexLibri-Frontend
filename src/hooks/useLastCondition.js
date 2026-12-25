import { useEffect, useState } from 'react';
import http from '../api/http';

const EMPTY = { condition: '', condition_notes: '' };

// Propone el estado en que volvió el libro la última vez
export default function useLastCondition(bookId) {
  const [review, setReview] = useState(EMPTY);

  useEffect(() => {
    let isCurrent = true;
    setReview(EMPTY);
    if (!bookId) return undefined;

    http
      .get(`/books/${bookId}/ultimo-estado`)
      .then(({ data }) => {
        if (!isCurrent || !data.condition) return;
        // Respeta lo que ya se haya escrito mientras cargaba
        setReview((current) => (
          current === EMPTY ? { condition: data.condition, condition_notes: data.condition_notes ?? '' } : current
        ));
      })
      .catch(() => {});

    return () => {
      isCurrent = false;
    };
  }, [bookId]);

  return [review, setReview];
}
