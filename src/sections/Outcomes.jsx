import { motion } from 'framer-motion';
import { SALARY_ROLES, CAREER_ROLES } from '../data/content';
import './Outcomes.css';

export default function Outcomes() {
  return (
    <section className="section" id="outcomes">
      <div className="container">
        <motion.div initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.5}}>
          <div className="section-label">Career Outcomes</div>
          <h2 className="section-title">Your Career After<br/>CloudPath Academy</h2>
          <p className="section-sub">Our graduates work at India's top tech companies and global MNCs with competitive cloud salaries.</p>
        </motion.div>
        <div className="outcomes-grid">
          <motion.div className="salary-box" initial={{opacity:0,x:-30}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{duration:.55}}>
            <h3>💰 Average Salary Ranges</h3>
            {SALARY_ROLES.map(r => (
              <div className="salary-row" key={r.role}>
                <div className="salary-left">
                  <div className="role-name">{r.role}</div>
                  <div className="salary-bar">
                    <motion.div className="salary-fill" initial={{width:0}} whileInView={{width:`${r.bar}%`}} viewport={{once:true}} transition={{duration:.8,delay:.2}} />
                  </div>
                </div>
                <div className="salary-range">{r.range}</div>
              </div>
            ))}
          </motion.div>
          <div className="roles-col">
            {CAREER_ROLES.map((role,i) => (
              <motion.div key={role.title} className="role-card"
                initial={{opacity:0,x:30}} whileInView={{opacity:1,x:0}}
                viewport={{once:true}} transition={{duration:.45,delay:i*0.08}}
                whileHover={{x:6}}
              >
                <div className="role-icon">{role.icon}</div>
                <div>
                  <h4>{role.title}</h4>
                  <p>{role.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}