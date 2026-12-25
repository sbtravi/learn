import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';

export const metadata = { title: 'About' };

export default function AboutPage() {
  return <>
    <Navbar active="/about" />
    <main className="page">
      <section className="page-section">
        <div className="container">
          <p className="eyebrow">About Northstar</p>
          <h1 className="display">Good work starts with shared direction.</h1>
          <p className="subheading">We build a calm, focused environment for teams to align on goals, exchange ideas and move work forward.</p>
        </div>
      </section>
      <section className="page-section" style={{background:'var(--surface)',borderTop:'1px solid var(--line)',borderBottom:'1px solid var(--line)'}}>
        <div className="container split-grid">
          <div><p className="eyebrow">Our approach</p><h2 className="heading">Useful, not noisy.</h2></div>
          <div className="card-grid" style={{gridTemplateColumns:'1fr'}}>
            <article className="card"><h3>Clarity over complexity</h3><p className="subheading" style={{fontSize:'16px'}}>We organize information around decisions and actions, not dashboards for their own sake.</p></article>
            <article className="card"><h3>People before process</h3><p className="subheading" style={{fontSize:'16px'}}>Tools should help people collaborate naturally and make context easy to share.</p></article>
          </div>
        </div>
      </section>
      <section className="page-section">
        <div className="container" style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:'24px',flexWrap:'wrap'}}>
          <div><p className="eyebrow">Join us</p><h2 className="heading">See what is possible.</h2></div>
          <Link className="button button-primary" href="/career">View open roles</Link>
        </div>
      </section>
    </main>
    <Footer />
  </>;
}