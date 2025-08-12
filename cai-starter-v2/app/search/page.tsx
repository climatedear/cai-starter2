import { all } from '../../lib/store';

export const dynamic = 'force-dynamic';

function includes(hay: string, needle: string) {
  return hay.toLowerCase().includes(needle.toLowerCase());
}

export default async function SearchPage({ searchParams }: { searchParams: { q?: string } }) {
  const q = searchParams.q || '';
  const entries = await all('entries');
  const filtered = entries.filter((r:any)=> includes([r.personName, r.role, r.org, r.country, r.summary].join(' '), q));
  return (
    <div>
      <h1 style={{fontSize:22}}>Search</h1>
      <form action="/search">
        <input name="q" defaultValue={q} placeholder="Search..." />
      </form>
      <div style={{marginTop:16, display:'grid', gap:12}}>
        {filtered.map((e:any)=>(
          <article key={e.id} className="card">
            <div style={{display:'flex', justifyContent:'space-between', fontSize:12, color:'#666'}}>
              <div>{e.country || 'Unknown'} • {new Date(e.eventDate).toLocaleDateString()}</div>
              <div className="badge">{e.status || 'Submitted'}</div>
            </div>
            <h3 style={{margin:'8px 0 4px 0'}}>{e.personName}</h3>
            <blockquote style={{marginTop:8, fontSize:16}}>{e.summary}</blockquote>
          </article>
        ))}
        {filtered.length === 0 && <p>No results.</p>}
      </div>
    </div>
  );
}
