import { useState } from 'react';
import { motion } from 'framer-motion';
import './Contact.css';

const EXP_OPTIONS = ['Complete Beginner (No IT)','IT Fresher (0–1 year)','Junior Developer (1–3 years)','Mid-level IT Professional (3–6 years)','Senior Professional (6+ years)'];

export default function Contact() {
  const [form, setForm] = useState({ firstName:'',lastName:'',email:'',phone:'',experience:'',message:'' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const onChange = e => setForm({...form,[e.target.name]:e.target.value});

  const onSubmit = e => {
    e.preventDefault(); setLoading(true);
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 1200);
  };

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="contact-inner">
          <motion.div className="contact-info" initial={{opacity:0,x:-30}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{duration:.55}}>
            <div className="section-label">Enroll Today</div>
            <h2 className="contact-title">Start Your Cloud<br/>Journey Now</h2>
            <p className="contact-sub">Fill out the form and our admissions team will reach out within 24 hours with a free counselling session.</p>
            <div className="contact-details">
              {[
                {icon:'📧',label:'Email',    value:'admissions@cloudpathacademy.in'},
                {icon:'📱',label:'WhatsApp', value:'+91 98765 43210'},
                {icon:'📍',label:'Location', value:'Bengaluru, Karnataka (Online)'},
                {icon:'⏰',label:'Response', value:'Within 24 hours on business days'},
              ].map(d=>(
                <div className="contact-detail" key={d.label}>
                  <div className="cd-icon">{d.icon}</div>
                  <div><div className="cd-label">{d.label}</div><div className="cd-value">{d.value}</div></div>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div className="form-card" initial={{opacity:0,x:30}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{duration:.55}}>
            {submitted ? (
              <div className="success-state">
                <div style={{fontSize:52}}>🎉</div>
                <h3>Application Received!</h3>
                <p>Our admissions team will contact you within 24 hours. Join our free WhatsApp community for daily AWS tips!</p>
                <button className="btn btn-primary" onClick={()=>setSubmitted(false)}>Submit Another</button>
              </div>
            ) : (
              <form onSubmit={onSubmit}>
                <div className="form-row">
                  <div className="form-group"><label>First Name</label><input name="firstName" placeholder="Priya" value={form.firstName} onChange={onChange} required /></div>
                  <div className="form-group"><label>Last Name</label><input name="lastName" placeholder="Sharma" value={form.lastName} onChange={onChange} required /></div>
                </div>
                <div className="form-group"><label>Email Address</label><input name="email" type="email" placeholder="priya@example.com" value={form.email} onChange={onChange} required /></div>
                <div className="form-group"><label>Phone Number</label><input name="phone" type="tel" placeholder="+91 98765 43210" value={form.phone} onChange={onChange} required /></div>
                <div className="form-group">
                  <label>Your Background</label>
                  <select name="experience" value={form.experience} onChange={onChange} required>
                    <option value="">Select experience level</option>
                    {EXP_OPTIONS.map(o=><option key={o}>{o}</option>)}
                  </select>
                </div>
                <div className="form-group"><label>Goals / Questions</label><textarea name="message" rows={4} placeholder="Tell us about your career goals…" value={form.message} onChange={onChange} /></div>
                <button type="submit" className="btn btn-primary form-submit" disabled={loading}>
                  {loading ? 'Submitting…' : '🚀 Request Free Counselling Session'}
                </button>
                <p className="form-note">No spam, ever. Unsubscribe anytime.</p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}