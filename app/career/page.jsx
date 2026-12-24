import React from 'react';
import Link from 'next/link';
const CareerPage = () => {
  return <div>
      <h1>Career Page</h1>
      <Link href="/career/view" style={{
      textDecoration: 'none',
      color: 'black',
      backgroundColor: "orange",
      padding: "10px",
      borderRadius: "5px"
    }}>Career View</Link>
    </div>;
};
export default CareerPage;