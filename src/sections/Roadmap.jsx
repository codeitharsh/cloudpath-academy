import { motion } from 'framer-motion';
import { ROADMAP_PHASES } from '../data/content';
import './Roadmap.css';

export default function Roadmap() {
  return (
    <section className="section section--alt" id="roadmap">
      <div className="container">
        <motion.div initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.5}}>
          <div className="section-label">Learning Path</div>
          <h2 className="section-title">Complete AWS Cloud<br/>Engineer Roadmap</h2>
          <p className="section-sub">A battle-tested curriculum built by AWS architects with real hiring experience at top MNCs.</p>
        </motion.div>
        <div className="roadmap-phases">
          {ROADMAP_PHASES.map((phase,pi) => (
            <motion.div key={phase.label} className="phase-col"
              initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}}
              viewport={{once:true}} transition={{duration:.5,delay:pi*0.1}}
            >
              <div className="phase-header">
                <div className="phase-num">{phase.num}</div>
                <span>{phase.label}</span>
              </div>
              <div className="phase-items">
                {phase.items.map((item) => (
                  <motion.div key={item} className="phase-item" whileHover={{x:4}}>
                    <span className="pi-dot" />{item}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
        <motion.div className="roadmap-end"
          initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}}
          viewport={{once:true}} transition={{duration:.5,delay:.4}}
        >
          <span style={{fontSize:26}}>🎯</span>
          <span className="roadmap-badge">Job-Ready AWS Cloud Engineer</span>
          <span style={{fontSize:14,color:'var(--text2)'}}>Average completion: <strong style={{color:'var(--orange2)'}}>16 weeks</strong></span>
        </motion.div>
      </div>
    </section>
  );
}