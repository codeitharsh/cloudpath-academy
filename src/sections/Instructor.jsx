import { motion } from 'framer-motion';
import { INSTRUCTOR } from '../data/content';
import './Instructor.css';

export default function Instructor() {
  return (
    <section className="section section--alt" id="instructor">
      <div className="container" style={{textAlign:'center'}}>
        <motion.div initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.5}}>
          <div className="section-label" style={{justifyContent:'center'}}>Your Instructor</div>
          <h2 className="section-title">Learn from an Industry Expert</h2>
        </motion.div>
        <motion.div className="instructor-card"
          initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.55}}
        >
          <div className="inst-avatar">{INSTRUCTOR.initials}</div>
          <div className="inst-details">
            <h3 className="inst-name">{INSTRUCTOR.name}</h3>
            <p className="inst-role">{INSTRUCTOR.title}</p>
            <div className="inst-certs">
              {INSTRUCTOR.certs.map(c=><span className="inst-cert" key={c}>{c}</span>)}
            </div>
            <p className="inst-bio">{INSTRUCTOR.bio}</p>
            <div className="inst-stats">
              {INSTRUCTOR.stats.map(s=>(
                <div className="inst-stat" key={s.label}>
                  <div className="gradient-text" style={{fontFamily:'var(--font-head)',fontSize:22,fontWeight:800}}>{s.num}</div>
                  <div style={{fontSize:12,color:'var(--text3)',marginTop:4}}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}