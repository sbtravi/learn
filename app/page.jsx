import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import Card from '@/shared/card';
import { Button } from '@/components/ui/button';

export default function Home() {
  return <>
    <Navbar active="/" />
    <main className="page">
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">A better way to work together</p>
            <h1 className="display">People, plans and progress in one place.</h1>
            <p className="subheading">Northstar helps teams share context, find opportunities and keep meaningful work moving.</p>
            <div className="hero-actions">
              <Button as={Link} href="/career">Explore opportunities</Button>
              <Button as={Link} href="/about" variant="outline">How it works</Button>
            </div>
          </div>
          <div className="hero-panel" aria-label="Workspace preview">
            <div className="hero-panel-inner">
              <div>
                <p className="eyebrow" style={{color:'var(--brand-pale)'}}>This week</p>
                <h2 style={{margin:'8px 0 0',fontSize:'30px'}}>Team direction</h2>
              </div>
              <div className="hero-orbit" aria-hidden="true"><div className="hero-orbit-core" /></div>
              <div className="hero-stat-row">
                <div className="hero-stat"><strong>18</strong><span>Active projects</span></div>
                <div className="hero-stat"><strong>92%</strong><span>On track</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="page-section">
        <div className="container">
          <div className="section-head">
            <div><p className="eyebrow">One connected workspace</p><h2 className="heading">Built around real work</h2></div>
          </div>
          <div className="card-grid">
            <article className="card feature-card"><span className="feature-index">01 / FOCUS</span><div><h3>Clear priorities</h3><p>Turn goals into visible, accountable next steps for every team.</p></div></article>
            <article className="card feature-card"><span className="feature-index">02 / PEOPLE</span><div><h3>Find the right people</h3><p>Browse your community and connect around skills and shared interests.</p></div></article>
            <article className="card feature-card"><span className="feature-index">03 / ACCESS</span><div><h3>Open information</h3><p>Keep decisions, documentation and opportunities easy to find.</p></div></article>
          </div>
        </div>
      </section>
      <section className="page-section" style={{background:'var(--surface)'}}>
        <div className="container split-grid">
          <div><p className="eyebrow">Community</p><h2 className="heading">Meet the people building with you.</h2><p className="subheading">Explore a live list of community members and their roles.</p></div>
          <Card />
        </div>
      </section>
    </main>
    <Footer />
  </>;
}