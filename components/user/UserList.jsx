'use client';
import { useEffect, useState } from 'react';

export default function UserList() {
    const [users, setUsers] = useState([]);
    const [error, setError] = useState('');
    useEffect(() => {
        let ignore = false;
        fetch('https://dummyjson.com/users')
            .then((response) => response.ok ? response.json() : Promise.reject(new Error(`Failed to load users: ${response.status}`)))
            .then((data) => {
                if (!ignore) setUsers(data.users);
            })
            .catch((error) => {
                if (!ignore) setError(error.message);
            });
        return () => { ignore = true; };
    }, []);
    return (
        <div>
            <div className="section-head" style={{marginBottom:'12px'}}><h3 style={{margin:0}}>People</h3><span style={{color:'var(--muted-foreground)',fontSize:'13px'}}>{users.length} members</span></div>
            {error && <p style={{color:'var(--danger)'}}>{error}</p>}
            <div style={{display:'grid',gap:'8px'}}>
                {users.map((user, index) => (
                    <div key={user.id} style={{display:'flex',alignItems:'center',gap:'12px',padding:'10px 0',borderBottom:'1px solid var(--line)'}}>
                        <span style={{width:'38px',height:'38px',borderRadius:'50%',display:'grid',placeItems:'center',background:index%2?'var(--brand-pale)':'var(--surface-soft)',fontWeight:'800',fontSize:'13px'}}>{user.firstName[0]}{user.lastName[0]}</span>
                        <div><strong style={{fontSize:'14px'}}>{user.firstName} {user.lastName}</strong><div style={{color:'var(--muted-foreground)',fontSize:'12px',marginTop:'3px'}}>{user.company?.title || 'Community member'}</div></div>
                    </div>
                ))}
            </div>
        </div>
    );
}