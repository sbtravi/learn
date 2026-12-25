import Link from 'next/link';
import { Button } from '@/components/ui/button';

export const metadata = { title: 'Sign in' };

const LoginPage = async () => {
  if (process.env.PAGES_BUILD === "1") {
    return (
      <main className="form-shell">
        <aside className="form-aside"><Link className="brand" href="/"><span className="brand-mark">N</span>Northstar</Link><p>Welcome back. Your shared workspace is ready.</p></aside>
        <section className="form-main"><div className="form-card"><p className="eyebrow">Sign in</p><h1 className="heading">Account access</h1><p className="subheading" style={{fontSize:'16px'}}>OAuth sign-in is unavailable in this static deployment.</p>        <Button as={Link} variant="outline" style={{marginTop:'24px'}} href="/">Return home</Button></div></section>
      </main>
    );
  }

  return (
    <main className="form-shell">
      <aside className="form-aside"><Link className="brand" href="/"><span className="brand-mark">N</span>Northstar</Link><p>Welcome back. Your shared workspace is ready.</p></aside>
      <section className="form-main">
        <div className="form-card">
          <p className="eyebrow">Northstar account</p><h1 className="heading">Sign in</h1>
          <p className="subheading" style={{fontSize:'16px'}}>Continue to access your workspace and community.</p>
          <div className="divider" />
          <Button as={Link} href="/api/auth/signin/google" style={{width:'100%'}}>Continue with Google</Button>
          <Button as={Link} href="/" variant="outline" style={{width:'100%',marginTop:'10px'}}>Back to home</Button>
        </div>
      </section>
    </main>
  );
};
export default LoginPage;