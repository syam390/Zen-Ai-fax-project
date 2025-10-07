'use client';

import { useState, useEffect } from 'react';
import {
  onSnapshot,
  Query,
  DocumentData,
  collection,
  query,
} from 'firebase/firestore';
import { db } from '@/firebase';

export function useCollection<T>(pathOrQuery: string | Query) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let q: Query;
    if (typeof pathOrQuery === 'string') {
      q = query(collection(db, pathOrQuery));
    } else {
      q = pathOrQuery;
    }

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const docs = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as T[];
        setData(docs);
        setLoading(false);
      },
      (err) => {
        console.error(err);
        setError(err);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [pathOrQuery]);

  return { data, loading, error };
}
