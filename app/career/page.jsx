import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export const metadata = { title: 'Careers' };

const jobs = [
  {title:'Product Designer', team:'Design', location:'Remote', type:'Full-time'},
  {title:'Frontend Engineer', team:'Engineering', location:'New York / Remote', type:'Full-time'},
  {title:'Community Lead', team:'Operations', location:'Remote', type:'Contract'},
];

export default function CareerPage() {
  return <>
    <Navbar active="/career" />
    <main className="page">
      <section className="page-section">
        <div className="container">
          <p className="eyebrow">Careers</p>
          <h1 className="heading" style={{fontSize:'clamp(42px,6vw,64px)',maxWidth:'760px'}}>Do meaningful work with thoughtful people.</h1>
          <p className="subheading">Open roles for people who care about craft, clarity and useful outcomes.</p>
        </div>
      </section>
      <section className="page-section" style={{paddingTop:'20px'}}>
        <div className="container career-grid">
          <aside className="card filter-panel">
            <p className="eyebrow">Filter</p>
            <div className="field"><label htmlFor="role-search">Search</label><Input id="role-search" placeholder="Role or team" /></div>
            <div className="field"><label htmlFor="location">Location</label><select id="location" className="input"><option>Any location</option><option>Remote</option><option>New York</option></select></div>
          </aside>
          <div className="job-list">
            {jobs.map((job) => (
              <article className="card job-card" key={job.title}>
                <div><h3>{job.title}</h3><div className="job-meta"><Badge>{job.team}</Badge><Badge>{job.location}</Badge><Badge>{job.type}</Badge></div></div>
                <Button as={Link} variant="outline" href="/career/view">View role</Button>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </>;
}