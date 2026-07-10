import { motion } from 'framer-motion';
import { ArrowRight, Terminal } from 'lucide-react';
import shipmentBg from '../assets/shipment.jpg';

export default function Hero() {
  return (
    <section style={{
      position: 'relative', minHeight: '85vh', display: 'flex', alignItems: 'center',
      backgroundImage: `url(${shipmentBg})`, backgroundSize: 'cover', backgroundPosition: 'center',
      padding: '140px 8% 180px 8%', marginTop: '65px'
    }}>
      {/* Dark premium backdrop overlay gradient */}
      <div style={{
        position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
        background: 'linear-gradient(90deg, rgba(15, 23, 42, 0.95) 0%, rgba(15, 23, 42, 0.6) 100%)', zIndex: 1
      }}></div>

      <div style={{ position: 'relative', zIndex: 5, maxWidth: '750px', color: '#ffffff' }}>
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          
          <h1 style={{ fontSize: '3.8rem', fontWeight: '800', lineHeight: '1.15', letterSpacing: '-1.5px', margin: '0 0 24px 0' }}>
            The Real Problems in Modern Logistics.
          </h1>
          
          <p style={{ fontSize: '1.25rem', color: '#94a3b8', fontWeight: '400', margin: '0 0 40px 0', maxWidth: '640px' }}>
            Most logistics delays and failures don't happen randomly. They grow silently when visibility and assets are completely missing.
          </p>
          
          <a href="#calculator" className="btn-crimson">
            Deploy Control System <ArrowRight size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
