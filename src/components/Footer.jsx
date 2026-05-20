import { FOOTER_LINKS } from '../data/content';
import './Footer.css';

export default function Footer() {
  const scrollTo = (href) => document.querySelector(href)?.scrollIntoView({behavior:'smooth'});

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="gradient-text" style={{fontSize:26}}>☁</span>
              <span style={{fontFamily:'var(--font-head)',fontSize:20,fontWeight:800}}>
                <span className="gradient-text">CloudPath</span> Academy
              </span>
            </div>
            <p>India's most trusted AWS Cloud training program. Transforming careers with real skills, real projects, and real placements since 2018.</p>
            <div className="social-links">
              {['in','YT','TW','TG'].map(s=><button key={s} className="social-btn">{s}</button>)}
            </div>
          </div>
          {[
            { heading:'Quick Links', items: FOOTER_LINKS.quickLinks, isScroll:true },
            { heading:'Courses',     items: FOOTER_LINKS.courses,    isScroll:false },
            { heading:'Contact',     items: FOOTER_LINKS.contact,    isScroll:false },
          ].map(col => (
            <div className="footer-col" key={col.heading}>
              <h4>{col.heading}</h4>
              <ul>
                {col.items.map(l => (
                  <li key={l.label}>
                    {col.isScroll
                      ? <button onClick={()=>scrollTo(l.href)}>{l.label}</button>
                      : <a href={l.href}>{l.label}</a>
                    }
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <p>© 2026 CloudPath Academy. All rights reserved. Built with ☁ in Bengaluru.</p>
          <p>AWS is a registered trademark of Amazon Web Services, Inc.</p>
        </div>
      </div>
    </footer>
  );
}