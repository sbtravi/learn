import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const NotFoundPage = () => {
  return <>
    <Navbar />
    <main className="not-found">
      <div className="container">
        <div className="not-found-code" aria-hidden="true">404</div>
        <h1 className="heading" style={{marginTop:'40px'}}>This page moved or does not exist.</h1>
        <p className="subheading" style={{margin:'16px auto 24px'}}>Return home and choose another destination.</p>
        <Link href="/" className="button button-primary">Go to home</Link>
      </div>
    </main>
    <Footer />
  </>;
};
export default NotFoundPage;