import { motion } from 'framer-motion';
import { PRICING } from '../data/content';
import './Pricing.css';

export default function Pricing() {
  const scrollTo = () => document.querySelector('#contact')?.scrollIntoView({behavior:'smooth'});
  return (
    <section className="section" id="pricing">
      <div className="container">
        <motion.div initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.5}} style={{textAlign:'center'}}>
          <div className="section-label" style={{justifyContent:'center'}}>Pricing Plans</div>
          <h2 className="section-title">Simple, Transparent Pricing</h2>
          <p className="section-sub" style={{margin:'0 auto 56px'}}>No hidden fees. One investment that transforms your career. EMI options available.</p>
        </motion.div>
        <div className="pricing-grid">
          {PRICING.map((plan,i) => (
            <motion.div key={plan.name} className={`price-card ${plan.featured?'price-featured':''}`}
              initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}}
              viewport={{once:true}} transition={{duration:.5,delay:i*0.1}} whileHover={{y:-5}}
            >
              {plan.popular && <div className="popular-badge">{plan.popular}</div>}
              <div className="price-name">{plan.name}</div>
              <div className="price-desc">{plan.desc}</div>
              {plan.price ? (
                <>
                  <div className="price-amount">
                    <span className="price-cur">₹</span>
                    <span className="price-num gradient-text">{plan.price}</span>
                  </div>
                  <div className="price-orig">{plan.orig} — <span style={{color:'#50c864',textDecoration:'none'}}>{plan.discount}</span></div>
                </>
              ) : (
                <div className="price-custom gradient-text">{plan.customPrice}</div>
              )}
              <div className="price-divider" />
              <ul className="price-features">
                {plan.features.map(f => (
                  <li key={f.text} className="pf">
                    <span className={f.yes?'pf-yes':'pf-no'}>{f.yes?'✓':'✗'}</span>
                    <span style={{color:f.yes?'var(--text2)':'var(--text3)'}}>{f.text}</span>
                  </li>
                ))}
              </ul>
              <button className={`btn price-btn ${plan.featured?'btn-primary':'btn-outline'}`} onClick={scrollTo}>
                {plan.featured ? 'Enroll Now — Limited Seats' : plan.customPrice ? 'Talk to Sales' : 'Get Started'}
              </button>
            </motion.div>
          ))}
        </div>
        <motion.div className="urgency-bar" initial={{opacity:0}} whileInView={{opacity:1}} viewport={{once:true}} transition={{duration:.5,delay:.3}}>
          ⚡ <strong>Next batch starts June 15, 2026</strong> — Only 8 seats remaining. EMI from ₹3,333/month available.
        </motion.div>
      </div>
    </section>
  );
}