import { useState } from 'react';
// Changed 'Github' to 'Globe' to avoid absolute brand logo path updates across version nodes
import { MapPin, ArrowRight, Globe, ExternalLink } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [selectedHub, setSelectedHub] = useState('los');

  const hubMetrics = {
    los: { name: 'Ikeja Hub, Lagos', capacity: '94% Operational', volume: '1,420 shipments/day' },
    abv: { name: 'Wuse II Node, Abuja', capacity: '88% Operational', volume: '850 shipments/day' },
    phc: { name: 'Trans-Amadi, Port Harcourt', capacity: '91% Operational', volume: '620 shipments/day' }
  };

  return (
    <footer style={{
      backgroundColor: '#d32f2f',
      color: '#ffffff',
      padding: '80px 8% 40px 8%',
      position: 'relative',
      zIndex: 10
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        flexWrap: 'wrap',
        gap: '50px',
        paddingBottom: '50px',
        borderBottom: '1px solid rgba(255, 255, 255, 0.15)'
      }}>
        
        {/* Brand Context Block */}
        <div style={{ flex: '1', minWidth: '280px' }}>
          <h3 style={{ fontSize: '1.4rem', fontWeight: '800', margin: '0 0 12px 0', letterSpacing: '-0.5px' }}>
            ApexLogistics
          </h3>
          <p style={{ margin: 0, fontSize: '0.9rem', maxWidth: '320px', lineHeight: '1.6', color: '#ffebee' }}>
            An independent portfolio project demonstrating modern component state logic, custom 3D WebGL asset integration, and real-time frontend calculation matrices.
          </p>
          
          {/* Swapped out the brand logo tag for the stable Globe icon marker component */}
          <div style={{ marginTop: '24px', display: 'flex', gap: '16px' }}>
            <a href="https://github.com/adediwura01" target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#ffffff', fontSize: '0.85rem', fontWeight: '600', textDecoration: 'none', background: 'rgba(0,0,0,0.2)', padding: '8px 16px', borderRadius: '8px' }}>
              <Globe size={14} /> Open Repository Source
            </a>
          </div>
        </div>

        {/* Active Transit Nodes Diagnostics */}
        <div style={{ flex: '1.2', minWidth: '320px', background: 'rgba(0, 0, 0, 0.15)', padding: '24px', borderRadius: '16px' }}>
          <h4 style={{ margin: '0 0 16px 0', fontSize: '0.8rem', fontWeight: '700', letterSpacing: '1px', textTransform: 'uppercase', color: '#ffca28' }}>
            Transit Center Node Diagnostics
          </h4>
          
          <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
            {Object.keys(hubMetrics).map((key) => (
              <button
                key={key}
                onClick={() => setSelectedHub(key)}
                style={{
                  background: selectedHub === key ? '#ffffff' : 'rgba(255,255,255,0.1)',
                  color: selectedHub === key ? '#d32f2f' : '#ffffff',
                  border: 'none', padding: '6px 14px', borderRadius: '8px',
                  fontSize: '0.8rem', fontWeight: '700', cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              >
                {key.toUpperCase()} Node
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.85rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <MapPin size={14} /> <strong>Facility:</strong> {hubMetrics[selectedHub].name}
            </div>
            <div style={{ color: '#ffebee' }}><strong>Hub Utilization:</strong> {hubMetrics[selectedHub].capacity}</div>
            <div style={{ color: '#ffebee' }}><strong>Fulfillment Velocity:</strong> {hubMetrics[selectedHub].volume}</div>
          </div>
        </div>

      </div>

      {/* Footer Bottom copyright Row */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '20px',
        paddingTop: '30px',
        fontSize: '0.85rem',
        color: '#ffcdd2'
      }}>
        <span>&copy; {currentYear} Apex Logistics. Designed and developed independently.</span>
        <span style={{ fontSize: '0.8rem', opacity: 0.8, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
          Adeniregun Emmanuel <ExternalLink size={12} />
        </span>
      </div>
    </footer>
  );
}
