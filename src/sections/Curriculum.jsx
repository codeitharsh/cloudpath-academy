import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CURRICULUM } from '../data/content';
import './Curriculum.css';

export default function Curriculum() {
  const [openIdx, setOpen] = useState(0);

  return (
    <section className="section section--alt" id="curriculum">
      <div className="container">
        <motion.div initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.5}}>
          <div className="section-label">Course Curriculum</div>
          <h2 className="section-title">Complete Course Syllabus</h2>
          <p className="section-sub">180+ hours across 8 modules, updated quarterly to match industry demands.</p>
        </motion.div>
        <div className="curr-stats">
          {[{num:'180+',label:'Hours'},{num:'8',label:'Modules'},{num:'100+',label:'Lessons'},{num:'10+',label:'Projects'}].map(s => (
            <div className="curr-stat" key={s.label}>
              <div className="curr-stat-num gradient-text">{s.num}</div>
              <div className="curr-stat-label">{s.label}</div>
            </div>
          ))}
        </div>
        <div className="accordion">
          {CURRICULUM.map((mod,i) => (
            <motion.div key={mod.num} className={`acc-item ${openIdx===i?'acc-open':''}`}
              initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}}
              viewport={{once:true}} transition={{duration:.4,delay:i*0.05}}
            >
              <button className="acc-header" onClick={() => setOpen(openIdx===i?null:i)}>
                <div className="acc-left">
                  <div className="acc-num">{mod.num}</div>
                  <div>
                    <div className="acc-title">{mod.title}</div>
                    <div className="acc-meta">{mod.lessons} Lessons <span className="acc-dot">•</span> {mod.hours} hrs</div>
                  </div>
                </div>
                <motion.span className="acc-arrow" animate={{rotate:openIdx===i?180:0}} transition={{duration:.25}}>▾</motion.span>
              </button>
              <AnimatePresence initial={false}>
                {openIdx===i && (
                  <motion.div key="body" initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} transition={{duration:.32}} style={{overflow:'hidden'}}>
                    <div className="acc-body">
                      <div className="acc-topics">
                        {mod.topics.map(t => (
                          <div className="acc-topic" key={t}><span className="topic-arrow">▸</span>{t}</div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}