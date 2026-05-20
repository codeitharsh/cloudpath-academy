import { motion } from 'framer-motion';
import { PROJECTS } from '../data/content';
import './Projects.css';

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <motion.div initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.5}}>
          <div className="section-label">Hands-On Projects</div>
          <h2 className="section-title">Real-World Cloud Projects<br/>for Your Portfolio</h2>
          <p className="section-sub">Every project is production-grade and showcases the exact skills employers are actively hiring for.</p>
        </motion.div>
        <div className="projects-grid">
          {PROJECTS.map((p,i) => (
            <motion.div key={p.title} className="project-card"
              initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}}
              viewport={{once:true}} transition={{duration:.5,delay:i*0.08}}
              whileHover={{y:-6}}
            >
              <div className={`project-img ${p.bg}`}>
                <span style={{fontSize:52}}>{p.emoji}</span>
                <div className="project-num">0{i+1}</div>
              </div>
              <div className="project-info">
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <div className="project-tags">{p.tags.map(t=><span className="tag" key={t}>{t}</span>)}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}