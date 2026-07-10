import { useState, useEffect } from 'react';
import { ArrowRight, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Monitor scrolling activity to adjust outer ambient dropshadow weights
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#home', label: 'Platform Home' },
    { href: '#calculator', label: 'Rate Calculator' },
    { href: '#tracker', label: 'Asset Streams' },
  ];

  // Framer Motion variant mappings for the pure SVG line transformation mechanics
  const variantLineTop = {
    closed: { rotate: 0, y: 0 },
    opened: { rotate: 45, y: 6 }
  };
  const variantLineMiddle = {
    closed: { opacity: 1 },
    opened: { opacity: 0 }
  };
  const variantLineBottom = {
    closed: { rotate: 0, y: 0 },
    opened: { rotate: -45, y: -6 }
  };

  return (
    <div style={{
      position: 'fixed',
      top: '20px',
      left: '0',
      width: '100%',
      padding: '0 5%',
      zIndex: 1000,
      boxSizing: 'border-box'
    }}>
      <header style={{
        backgroundColor: isScrolled ? 'rgba(255, 255, 255, 0.85)' : 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        border: '1px solid rgba(226, 232, 240, 0.8)',
        borderRadius: '16px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '14px 24px',
        boxShadow: isScrolled ? '0 10px 30px -10px rgba(15, 23, 42, 0.08)' : '0 4px 20px -5px rgba(15, 23, 42, 0.03)',
        transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
      }}>
        
        {/* Brand Brand Logo Section */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ display: 'flex', padding: '6px', background: 'rgba(211, 47, 47, 0.08)', borderRadius: '6px', color: '#d32f2f' }}>
            <Activity size={16} />
          </div>
          <div style={{ fontSize: '1.15rem', fontWeight: '800', letterSpacing: '-0.5px', color: '#0f172a' }}>
            Apex<span style={{ color: '#d32f2f' }}>Logistics</span>
          </div>
        </div>

        {/* DESKTOP ONLY: Core Navigation Menu Links */}
        <nav className="desktop-nav">
          <ul style={{ listStyle: 'none', display: 'flex', gap: '32px', margin: 0, padding: 0 }}>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} style={{ color: '#64748b', fontWeight: '600', fontSize: '0.9rem', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => e.target.style.color = '#d32f2f'} onMouseLeave={(e) => e.target.style.color = '#64748b'}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* DESKTOP ONLY: Action Call button */}
        <div className="desktop-nav">
          <a href="#tracker" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', backgroundColor: '#0f172a', color: '#ffffff', padding: '10px 18px', borderRadius: '10px', fontSize: '0.85rem', fontWeight: '600', textDecoration: 'none' }} onMouseEnter={(e) => e.target.style.backgroundColor = '#d32f2f'} onMouseLeave={(e) => e.target.style.backgroundColor = '#0f172a'}>
            Access Terminal <ArrowRight size={14} />
          </a>
        </div>

        {/* MOBILE ONLY: Custom SVG Animated Morphing Burger Button */}
        <button 
          className="mobile-toggle-btn"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          style={{
            background: 'none', border: 'none', cursor: 'pointer', display: 'none',
            color: '#0f172a', padding: '6px', outline: 'none'
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" style={{ display: 'block' }}>
            {/* Top Line */}
            <motion.line 
              x1="4" y1="6" x2="20" y2="6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
              variants={variantLineTop} animate={isMobileMenuOpen ? "opened" : "closed"} transition={{ duration: 0.2 }}
            />
            {/* Middle Line */}
            <motion.line 
              x1="4" y1="12" x2="20" y2="12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
              variants={variantLineMiddle} animate={isMobileMenuOpen ? "opened" : "closed"} transition={{ duration: 0.2 }}
            />
            {/* Bottom Line */}
            <motion.line 
              x1="4" y1="18" x2="20" y2="18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
              variants={variantLineBottom} animate={isMobileMenuOpen ? "opened" : "closed"} transition={{ duration: 0.2 }}
            />
          </svg>
        </button>

      </header>

            {/* 4. MOBILE DRAWER PANEL: Premium frosted white glass layout */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            style={{
              position: 'absolute', top: '75px', left: '0', width: '100%',
              padding: '0 20px', boxSizing: 'border-box'
            }}
          >
            <div style={{
              // Frosted white glass styling matching the top header layout
              backgroundColor: 'rgba(255, 255, 255, 0.92)', 
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              border: '1px solid rgba(226, 232, 240, 0.8)',
              borderRadius: '20px', 
              padding: '28px 24px',
              boxShadow: '0 20px 40px -15px rgba(15, 23, 42, 0.08)', 
              display: 'flex',
              flexDirection: 'column', 
              gap: '18px'
            }}>
              {navLinks.map((link) => (
                <a
                  key={link.href} href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)} 
                  style={{ 
                    color: '#0f172a', // High contrast dark charcoal links
                    fontSize: '0.95rem', 
                    fontWeight: '600', 
                    textDecoration: 'none', 
                    padding: '8px 0', 
                    borderBottom: '1px solid #f1f5f9' // Soft light grey split line
                  }}
                >
                  {link.label}
                </a>
              ))}
              
              <a
                href="#tracker" onClick={() => setIsMobileMenuOpen(false)}
                style={{ 
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px', 
                  backgroundColor: '#0f172a', color: '#ffffff', padding: '14px', borderRadius: '12px', 
                  fontSize: '0.9rem', fontWeight: '700', textDecoration: 'none', marginTop: '10px',
                  boxShadow: '0 4px 12px rgba(15, 23, 42, 0.1)'
                }}
              >
                Access Terminal <ArrowRight size={16} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
