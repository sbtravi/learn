'use client';
import UserList from '@/components/user/UserList';
import { Suspense } from 'react';
import Loader from '@/shared/loader';
import { Card as CardSurface } from '@/components/ui/card';

export default function Card() {
  return (
    <CardSurface className="people-card" style={{maxHeight:'420px',overflowY:'auto',padding:'16px'}}>
      <Suspense fallback={<Loader />}>
        <UserList />
      </Suspense>
    </CardSurface>
  );
}