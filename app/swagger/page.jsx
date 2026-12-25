import SwaggerClient from "./SwaggerClient";
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = { title: 'API reference' };

export default function SwaggerPage() {
  return <>
    <Navbar />
    <main className="page"><section className="page-section">
      <div className="container">
        <p className="eyebrow">Developer tools</p>
        <h1 className="heading">API reference</h1>
        <p className="subheading" style={{marginBottom:'28px',fontSize:'16px'}}>Explore available endpoints and response shapes.</p>
        <div className="swagger-wrap"><SwaggerClient url="/openapi.json" /></div>
      </div>
    </section></main>
    <Footer />
  </>;
}