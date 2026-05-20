import { motion } from 'framer-motion';
import { WHY_US } from '../data/content';
import './WhyUs.css';

export default function WhyUs() {
  return (
    <section className="section" id="why-us">
      <div className="container">
        <motion.div initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.5}}>
          <div className="section-label">Why CloudPath Academy</div>
          <h2 className="section-title">Everything You Need to<br/>Land Your Dream Cloud Job</h2>
          <p className="section-sub">We transform beginners into job-ready AWS professionals with hands-on training and dedicated support every step of the way.</p>
        </motion.div>
        <div className="why-grid">
          {WHY_US.map((item,i) => (
            <motion.div key={item.title} className="why-card"
              initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}}
              viewport={{once:true}} transition={{duration:.5,delay:i*0.07}}
              whileHover={{y:-6}}
            >
              <div className="why-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}