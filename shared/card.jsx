'use client'
import React from 'react'
import UserList from '@/components/user/UserList'
import { Suspense } from 'react'
import Loader from '@/shared/loader'
const Card = () => {
  return (
    <div style={{ backgroundColor: 'lightgray', padding: '20px', borderRadius: '10px', width: '300px', height: '300px', overflowY: 'scroll' }}>
       <Suspense fallback={<Loader />}>
        <UserList />
       </Suspense>
    </div>
  )
}

export default Card