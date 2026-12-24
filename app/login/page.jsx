import React from 'react';
import Link from 'next/link';

const LoginPage = async () => {
  console.warn('Login page rendered');
  if (process.env.PAGES_BUILD === "1") {
    return (
      <>
        <h1>Login</h1>
        <p>OAuth login is unavailable on the static GitHub Pages deployment.</p>
      </>
    );
  }

  return  <>
      <h1>Login</h1>
      <Link href="/api/auth/signin/google">
        <button type="button">
          Login with Google
        </button>
      </Link>
    </>;
};
export default LoginPage;