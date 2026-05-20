import { motion } from 'framer-motion';
import { CERTIFICATIONS } from '../data/content';
import './Certifications.css';

export default function Certifications() {
  return (
    <section className="section" id="certifications">
      <div className="container">
        <motion.div initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.5}}>
          <div className="section-label">Certifications</div>
          <h2 className="section-title">AWS Certifications<br/>You'll Be Prepared For</h2>
          <p className="section-sub">Our curriculum aligns precisely with official AWS exam objectives, backed by a 100% first-attempt pass guarantee.</p>
        </motion.div>
        <div className="certs-grid">
          {CERTIFICATIONS.map((cert,i) => (
            <motion.div key={cert.title} className="cert-card"
              initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}}
              viewport={{once:true}} transition={{duration:.5,delay:i*0.1}}
              whileHover={{y:-8,boxShadow:'0 20px 48px rgba(255,107,26,.12)'}}
            >
              <div className={`cert-badge ${cert.badgeClass}`}>{cert.icon}</div>
              <h3>{cert.title}</h3>
              <div className={`cert-level ${cert.levelClass}`}>{cert.level}</div>
              <p>{cert.desc}</p>
              <div className="cert-guarantee">✅ Pass Guarantee Included</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}