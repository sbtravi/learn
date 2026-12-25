import { auth } from "@/auth";
import { redirect } from "next/navigation";
import Navbar from '@/components/Navbar';
import { Badge } from '@/components/ui/badge';

export const metadata = { title: 'Admin' };

const AdminPage = async () => {
  if (process.env.PAGES_BUILD === "1") {
    return <><Navbar /><main className="page"><section className="page-section"><div className="container"><p className="eyebrow">Admin</p><h1 className="heading">Workspace overview</h1><p className="subheading" style={{fontSize:'16px'}}>Admin authentication is unavailable in the static deployment.</p></div></section></main></>;
  }
  const session = await auth();
  if (!session?.user) redirect("/login");
  return <>
    <Navbar />
    <main className="page"><section className="page-section"><div className="container">
      <p className="eyebrow">Admin workspace</p><h1 className="heading">Workspace overview</h1>
      <div className="card-grid" style={{marginTop:'28px'}}><article className="card"><span className="eyebrow">Members</span><strong style={{fontSize:'32px'}}>248</strong></article><article className="card"><span className="eyebrow">Open roles</span><strong style={{fontSize:'32px'}}>12</strong></article><article className="card"><span className="eyebrow">Projects</span><strong style={{fontSize:'32px'}}>18</strong></article></div>
      <div className="table-card" style={{marginTop:'24px'}}><table className="data-table"><thead><tr><th>Workspace</th><th>Owner</th><th>Status</th></tr></thead><tbody><tr><td>Product</td><td>Operations team</td><td><Badge variant="success"><span className="status-dot"/>Active</Badge></td></tr><tr><td>Engineering</td><td>Platform team</td><td><Badge variant="success"><span className="status-dot"/>Active</Badge></td></tr></tbody></table></div>
    </div></section></main>
  </>;
};
export default AdminPage;