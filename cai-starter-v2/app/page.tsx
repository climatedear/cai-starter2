import Link from 'next/link';
import { all } from '../lib/store';

export const dynamic = 'force-dynamic';

async function getEntries() {
  const entries = await all('entries');
  return entries.reverse().slice(0, 20);
}

export default async function HomePage() {
  const entries = await getEntries();
  return (
    <div>
      <h1 style={{fontSize:28, marginBottom:8}}>A public record of notable climate related claims and actions</h1>
      <p style={{color:'#555'}}>Every entry cites evidence, shows verification status, and offers a right of reply.</p>

      <div className="card" style={{marginTop:16}}>
        <form action="/search">
          <input name="q" placeholder="Search people, organisations, quotes, or dates" />
        </form>
      </div>

      <section style={{marginTop:24, display:'grid', gap:12}}>
        {entries.map((e:any)=>(
          <article key={e.id} className="card">
            <div style={{display:'flex', justifyContent:'space-between', fontSize:12, color:'#666'}}>
              <div>{e.country || 'Unknown'} • {new Date(e.eventDate).toLocaleDateString()}</div>
              <div className="badge">{e.status || 'Submitted'}</div>
            </div>
            <h3 style={{margin:'8px 0 4px 0'}}>{e.personName}</h3>
            <div style={{fontSize:14, color:'#444'}}>{e.role}{e.org ? `, ${e.org}`:''}</div>
            <blockquote style={{marginTop:8, fontSize:16}}>{e.summary}</blockquote>
            <Link href={`/entry/${e.id}`} style={{marginTop:8, display:'inline-block', fontSize:14}}>Open entry</Link>
          </article>
        ))}
        {entries.length === 0 && <p>No entries yet. Be the first to <Link href="/nominate">nominate</Link>.</p>}
      </section>
    </div>
  );
}
