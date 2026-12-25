import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export const metadata = { title: 'Frontend Engineer' };

export default function CareerViewPage() {
  return <>
    <Navbar active="/career" />
    <main className="page">
      <section className="page-section">
        <div className="container" style={{maxWidth:'880px'}}>
          <Link href="/career" className="eyebrow">← Back to all roles</Link>
          <h1 className="heading" style={{fontSize:'clamp(42px,6vw,64px)',marginTop:'18px'}}>Frontend Engineer</h1>
          <div className="job-meta" style={{marginBottom:'32px'}}><span>Engineering</span><span>New York / Remote</span><span>Full-time</span></div>
          <article className="card" style={{padding:'32px'}}>
            <h2>About the role</h2>
            <p className="subheading" style={{fontSize:'16px'}}>Build clear, accessible product experiences alongside designers and engineers. You will help shape the systems that make everyday work easier for our community.</p>
            <h2 style={{marginTop:'32px'}}>What you will do</h2>
            <ul style={{color:'var(--muted-foreground)',lineHeight:'1.9'}}><li>Create responsive, accessible interfaces.</li><li>Improve shared components and frontend patterns.</li><li>Collaborate on product decisions with design and engineering.</li></ul>
            <Button style={{marginTop:'24px'}}>Apply for this role</Button>
          </article>
        </div>
      </section>
    </main>
    <Footer />
  </>;
}