import { motion } from 'framer-motion';
import { HERO, TRUST_ITEMS } from '../data/content';
import './Hero.css';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.65, delay, ease: [0.22,1,0.36,1] },
});

export default function Hero() {
  const scrollTo = (id) => document.querySelector(id)?.scrollIntoView({ behavior:'smooth' });

  return (
    <>
      <section className="hero section" id="hero">
        <div className="hero-bg">
          <div className="hero-grid" />
          <div className="hero-orb orb1" />
          <div className="hero-orb orb2" />
        </div>
        <div className="container hero-inner">
          {/* Copy */}
          <div className="hero-copy">
            <motion.div className="hero-badge" {...fadeUp(0)}>
              <span className="badge-dot" />{HERO.badge}
            </motion.div>
            <motion.h1 className="hero-title" {...fadeUp(0.1)}>
              {HERO.title[0]}<span className="gradient-text">{HERO.title[1]}</span>{HERO.title[2]}
            </motion.h1>
            <motion.p className="hero-sub" {...fadeUp(0.2)}>{HERO.subtitle}</motion.p>
            <motion.div className="hero-btns" {...fadeUp(0.3)}>
              <button className="btn btn-primary" onClick={() => scrollTo('#contact')}>🚀 Enroll Now</button>
              <button className="btn btn-outline" onClick={() => scrollTo('#curriculum')}>📄 View Curriculum</button>
            </motion.div>
            <motion.div className="hero-stats" {...fadeUp(0.4)}>
              {HERO.stats.map((s) => (
                <div className="hero-stat" key={s.label}>
                  <div className="stat-num gradient-text">{s.num}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
          {/* Visual */}
          <motion.div className="hero-visual"
            initial={{ opacity:0, scale:.92 }}
            animate={{ opacity:1, scale:1 }}
            transition={{ duration:.8, delay:.2 }}
          >
            <div className="cloud-diagram">
              <div className="orbit orbit-1" />
              <div className="orbit orbit-2" />
              <motion.div className="cd-center"
                animate={{ y:[0,-10,0] }}
                transition={{ duration:3.5, repeat:Infinity, ease:'easeInOut' }}
              >
                <span style={{fontSize:34}}>☁</span>
                <span>AWS Cloud</span>
              </motion.div>
              {[
                { label:'EC2',    icon:'⚙️', cls:'cd-s1', color:'rgba(255,107,26,.4)' },
                { label:'S3',     icon:'🗄️', cls:'cd-s2', color:'rgba(100,160,255,.4)' },
                { label:'IAM',    icon:'🔒', cls:'cd-s3', color:'rgba(80,200,100,.4)' },
                { label:'VPC',    icon:'🌐', cls:'cd-s4', color:'rgba(255,200,50,.4)' },
                { label:'Docker', icon:'🐳', cls:'cd-s5', color:'rgba(160,100,255,.4)' },
                { label:'K8s',    icon:'☸️', cls:'cd-s6', color:'rgba(50,220,200,.4)' },
              ].map((n) => (
                <motion.div key={n.label} className={`cd-small ${n.cls}`}
                  style={{ borderColor: n.color }}
                  whileHover={{ scale:1.08 }}
                  transition={{ type:'spring', stiffness:300 }}
                >
                  <span>{n.icon}</span>
                  <span className="cd-label">{n.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <div className="trust-bar">
        <div className="container trust-inner">
          {TRUST_ITEMS.map((t) => (
            <div className="trust-item" key={t.text}>
              <span>{t.icon}</span><span>{t.text}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}