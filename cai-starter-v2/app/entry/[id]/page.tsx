import { all } from '../../../lib/store';

export const dynamic = 'force-dynamic';

async function getEntry(id: string) {
  const entries = await all('entries');
  return entries.find((e:any)=> e.id === id) || null;
}

export default async function EntryPage({ params }: { params: { id: string } }) {
  const entry = await getEntry(params.id);
  if (!entry) return <p>Entry not found.</p>;
  return (
    <div>
      <div style={{display:'flex', justifyContent:'space-between', fontSize:12, color:'#666'}}>
        <div>{entry.country || 'Unknown'} • {new Date(entry.eventDate).toLocaleDateString()}</div>
        <div className="badge">{entry.status || 'Submitted'}</div>
      </div>
      <h1 style={{margin:'8px 0 4px 0'}}>{entry.personName}</h1>
      <div style={{fontSize:14, color:'#444'}}>{entry.role}{entry.org ? `, ${entry.org}`:''}</div>
      <blockquote style={{marginTop:8, fontSize:18}}>{entry.summary}</blockquote>
      <p style={{marginTop:12}}>Evidence: <a href={entry.evidenceUrl} target="_blank">{entry.evidenceUrl}</a></p>
      {entry.notice && (
        <div className="card" style={{marginTop:16}}>
          <strong>Right of reply</strong>
          <p>Invitation sent on {new Date(entry.notice.sentAt).toLocaleString()}. Reply due by {new Date(entry.notice.dueAt).toLocaleString()}.</p>
          <p>Status: {entry.notice.status}</p>
        </div>
      )}
    </div>
  );
}
