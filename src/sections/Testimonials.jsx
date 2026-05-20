import { motion } from 'framer-motion';
import { TESTIMONIALS } from '../data/content';
import './Testimonials.css';

export default function Testimonials() {
  return (
    <section className="section section--alt" id="testimonials">
      <div className="container">
        <motion.div initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.5}} style={{textAlign:'center'}}>
          <div className="section-label" style={{justifyContent:'center'}}>Student Success Stories</div>
          <h2 className="section-title">Real Students, Real Results</h2>
          <p className="section-sub" style={{margin:'0 auto'}}>Hear directly from graduates who transformed their careers through CloudPath Academy.</p>
        </motion.div>
        <div className="testi-grid">
          {TESTIMONIALS.map((t,i) => (
            <motion.div key={t.name} className="testi-card"
              initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}}
              viewport={{once:true}} transition={{duration:.5,delay:i*0.07}}
              whileHover={{y:-5}}
            >
              <span className="testi-badge">{t.badge}</span>
              <div className="testi-quote">"</div>
              <p className="testi-text">{t.text}</p>
              <div className="testi-author">
                <div className="testi-avatar" style={{background:`linear-gradient(135deg,${t.color},${t.color}99)`}}>{t.initials}</div>
                <div>
                  <div className="testi-name">{t.name}</div>
                  <div className="testi-role">{t.role}</div>
                  <div className="testi-stars">★★★★★</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}