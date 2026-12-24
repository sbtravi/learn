import React from 'react';
import Link from 'next/link';
const NotFoundPage = () => {
  return <>
    <div>NotFoundPage</div>
      <h1>404 - Page Not Found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link href="/" style={{
      textDecoration: 'none',
      color: 'black',
      backgroundColor: "orange",
      padding: "10px",
      borderRadius: "5px"
    }}>Go to Home</Link>
    </>;
};
export default NotFoundPage;