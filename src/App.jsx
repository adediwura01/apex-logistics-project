import Navbar from './components/Navbar';
import Hero from './components/Hero';
import QuoteCalculator from './components/QuoteCalculator';
import { ArrowRight, Eye, ShieldCheck, Zap } from 'lucide-react';
import AssetStream from './components/AssetStream';
import Footer from './components/Footer';

function App() {
  return (
    <div id="home">
      <Navbar />
      <Hero />

      {/* Floating SaaS Card Array - Layered directly matching your inspiration graphic */}
      <section className="dashboard-grid">
        
        <div className="saas-card">
          <div>
            <div className="badge-red"><Eye size={14} /> Telemetry Matrix</div>
            <h3 style={{ fontSize: '1.35rem', fontWeight: '700', margin: '20px 0 12px 0' }}>No Real-Time Visibility</h3>
            <p style={{ margin: 0, color: '#64748b', fontSize: '0.95rem' }}>
              We fix fragmentation gaps by dropping deep real-time vehicle positioning nodes across your active shipment lines.
            </p>
          </div>
          <a href="#tracker" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#d32f2f', fontWeight: '600', fontSize: '0.9rem', marginTop: '24px', textDecoration: 'none' }}>
            Initialize Tracker Panel <ArrowRight size={14} />
          </a>
        </div>

        <div className="saas-card">
          <div>
            <div className="badge-red"><Zap size={14} /> Direct Routing</div>
            <h3 style={{ fontSize: '1.35rem', fontWeight: '700', margin: '20px 0 12px 0' }}>Disconnected Logistics Data</h3>
            <p style={{ margin: 0, color: '#64748b', fontSize: '0.95rem' }}>
              Eliminate decoupled cargo communication silos. Compute shipping costs instantly using algorithmic operational parameters.
            </p>
          </div>
          <a href="#calculator" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#d32f2f', fontWeight: '600', fontSize: '0.9rem', marginTop: '24px', textDecoration: 'none' }}>
            Launch Rate Calculator <ArrowRight size={14} />
          </a>
        </div>

        <div className="saas-card">
          <div>
            <div className="badge-red"><ShieldCheck size={14} /> Risk Mitigation</div>
            <h3 style={{ fontSize: '1.35rem', fontWeight: '700', margin: '20px 0 12px 0' }}>Late Delivery Alerts</h3>
            <p style={{ margin: 0, color: '#64748b', fontSize: '0.95rem' }}>
              Automated exception workflows identify supply chain bottlenecks before they manifest inside customer fulfillment pipelines.
            </p>
          </div>
          <a href="#tracker" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#d32f2f', fontWeight: '600', fontSize: '0.9rem', marginTop: '24px', textDecoration: 'none' }}>
            Review Security Hub <ArrowRight size={14} />
          </a>
        </div>

      </section>

      <QuoteCalculator />

      <AssetStream/>

      <Footer />
    </div>
  );
}

export default App;
