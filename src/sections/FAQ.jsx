import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FAQS } from '../data/content';
import './FAQ.css';

export default function FAQ() {
  const [open, setOpen] = useState(null);
  return (
    <section className="section section--alt" id="faq">
      <div className="container">
        <motion.div initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.5}} style={{textAlign:'center'}}>
          <div className="section-label" style={{justifyContent:'center'}}>FAQ</div>
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-sub" style={{margin:'0 auto 52px'}}>Can't find your answer? WhatsApp us directly and we'll respond within the hour.</p>
        </motion.div>
        <div className="faq-list">
          {FAQS.map((item,i) => (
            <motion.div key={item.q} className={`faq-item ${open===i?'faq-open':''}`}
              initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}}
              viewport={{once:true}} transition={{duration:.35,delay:i*0.05}}
            >
              <button className="faq-q" onClick={() => setOpen(open===i?null:i)}>
                <span>{item.q}</span>
                <motion.span className="faq-arrow" animate={{rotate:open===i?45:0}} transition={{duration:.22}}>+</motion.span>
              </button>
              <AnimatePresence initial={false}>
                {open===i && (
                  <motion.div key="ans" initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} transition={{duration:.3}} style={{overflow:'hidden'}}>
                    <div className="faq-a">{item.a}</div>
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