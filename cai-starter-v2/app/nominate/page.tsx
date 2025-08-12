'use client';
import React, { useState } from 'react';

export default function NominatePage() {
  const [form, setForm] = useState({
    personName:'', role:'', org:'', country:'',
    summary:'', eventDate:'', evidenceUrl:'',
    nomName:'', nomEmail:'', nomPhone:'', consent:false
  });
  const [errors, setErrors] = useState<any>({});
  const [ok, setOk] = useState<string>('');

  function validate() {
    const e:any = {};
    if (!form.personName.trim()) e.personName = 'Please enter the full name.';
    if (!form.summary.trim()) e.summary = 'Please summarise the claim or action.';
    if (!form.eventDate) e.eventDate = 'Please add the date of the claim or action.';
    if (!form.evidenceUrl.trim()) e.evidenceUrl = 'Please add at least one evidence link.';
    if (!form.nomName.trim()) e.nomName = 'Please add your full name.';
    if (!/^\S+@\S+\.\S+$/.test(form.nomEmail)) e.nomEmail = 'Please add a valid email.';
    if (!form.consent) e.consent = 'You must consent to contact and data storage.';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function submit(ev: React.FormEvent) {
    ev.preventDefault();
    if (!validate()) return;
    const res = await fetch('/api/nominate', {
      method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify(form)
    });
    const data = await res.json();
    if (res.ok) {
      setOk('Submission accepted. We sent a notice to the subject with a fourteen day reply window.');
    } else {
      setOk('Submission failed. ' + data.error);
    }
  }

  function Row({name, label, children}:{name:string,label:string,children:any}){
    return (<div className="form-row">
      <label>{label}</label>
      {children}
      {errors[name] && <div style={{color:'#b00020', fontSize:13}}>{errors[name]}</div>}
    </div>)
  }

  return (
    <div style={{maxWidth:680}}>
      <h1 style={{fontSize:24}}>Submit a nomination</h1>
      <p>Please provide a clear summary and at least one piece of primary evidence.</p>
      <form onSubmit={submit}>
        <Row name="personName" label="Full name of the person">
          <input value={form.personName} onChange={e=>setForm({...form, personName:e.target.value})} />
        </Row>
        <Row name="role" label="Role and organisation">
          <input value={form.role} onChange={e=>setForm({...form, role:e.target.value})} />
        </Row>
        <Row name="country" label="Country or region">
          <input value={form.country} onChange={e=>setForm({...form, country:e.target.value})} />
        </Row>
        <Row name="summary" label="Summary of the claim or action">
          <textarea rows={4} value={form.summary} onChange={e=>setForm({...form, summary:e.target.value})} />
        </Row>
        <Row name="eventDate" label="Date of the claim or action">
          <input type="date" value={form.eventDate} onChange={e=>setForm({...form, eventDate:e.target.value})} />
        </Row>
        <Row name="evidenceUrl" label="Evidence link">
          <input placeholder="Link to video, transcript, filing, or authenticated post" value={form.evidenceUrl} onChange={e=>setForm({...form, evidenceUrl:e.target.value})} />
        </Row>
        <hr />
        <h3>Your details</h3>
        <Row name="nomName" label="Your full name">
          <input value={form.nomName} onChange={e=>setForm({...form, nomName:e.target.value})} />
        </Row>
        <Row name="nomEmail" label="Your email address">
          <input value={form.nomEmail} onChange={e=>setForm({...form, nomEmail:e.target.value})} />
        </Row>
        <Row name="nomPhone" label="Your phone number (optional)">
          <input value={form.nomPhone} onChange={e=>setForm({...form, nomPhone:e.target.value})} />
        </Row>
        <div style={{display:'flex', gap:8, alignItems:'center'}}>
          <input id="consent" type="checkbox" checked={form.consent} onChange={e=>setForm({...form, consent:e.target.checked})} />
          <label htmlFor="consent" style={{fontWeight:400}}>I consent to being contacted and to storage of my data under the Privacy Policy.</label>
        </div>
        {errors.consent && <div style={{color:'#b00020', fontSize:13}}>{errors.consent}</div>}
        <div className="form-row"><button className="btn">Submit nomination</button></div>
        {ok && <div className="card">{ok}</div>}
      </form>
    </div>
  );
}
