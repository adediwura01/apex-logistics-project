import { useState } from 'react';
import { Bike, Truck, Shield, ArrowRight, Layers, Navigation } from 'lucide-react';

export default function QuoteCalculator() {
  const [selectedAsset, setSelectedAsset] = useState('bike');
  const [weight, setWeight] = useState(5);
  const [distance, setDistance] = useState(25);
  const [secureFreight, setSecureFreight] = useState(false);

  const assets = {
    bike: { label: 'Bike Dispatch', icon: <Bike size={22} />, desc: 'Intra-city rapid delivery lines', basePrice: 6500, perKm: 150, weightCap: 25 },
    van: { label: 'Intra-City Van', icon: <Layers size={22} />, desc: 'Bulk and multi-stop freight', basePrice: 17000, perKm: 320, weightCap: 500 },
    haulage: { label: 'Heavy Truck', icon: <Truck size={22} />, desc: 'Inter-state corridor distribution', basePrice: 65000, perKm: 650, weightCap: 15000 }
  };

  const currentAsset = assets[selectedAsset];
  const distanceCost = distance * currentAsset.perKm;
  const weightSurcharge = Math.max(0, weight - 5) * (selectedAsset === 'haulage' ? 80 : 120);
  const insurancePremium = secureFreight ? currentAsset.basePrice * 0.3 : 0;
  const totalQuote = currentAsset.basePrice + distanceCost + weightSurcharge + insurancePremium;

  return (
    <section id="calculator" style={{ padding: '120px 8%', background: '#f8fafc', borderTop: '1px solid #f1f5f9' }}>
      <div style={{ maxWidth: '800px', marginBottom: '50px' }}>
        <span className="badge-red">Proprietary Matrix</span>
        <h2 style={{ fontSize: '2.6rem', fontWeight: '800', margin: '14px 0 16px 0', letterSpacing: '-0.75px', color: '#0f172a' }}>
          Algorithmic Pricing Matrix
        </h2>
        <p style={{ color: '#64748b', fontSize: '1.1rem', margin: 0, fontWeight: '400' }}>
          Evaluate structural transit overhead expenses instantly across our multimodal shipping infrastructure profiles.
        </p>
      </div>

      <div style={{ display: 'flex', gap: '50px', flexWrap: 'wrap', alignItems: 'flex-start' }}>
        
        {/* Left Form Settings Panel */}
        <div style={{ flex: '1.4', minWidth: '320px' }}>
          
          {/* Custom Select Logistics Mode Cards */}
          <div style={{ marginBottom: '40px' }}>
            <label style={{ fontWeight: '700', fontSize: '0.95rem', color: '#0f172a', display: 'block', marginBottom: '16px' }}>
              Logistics Fleet Configuration
            </label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {Object.keys(assets).map((key) => {
                const isSelected = selectedAsset === key;
                return (
                  <div
                    key={key}
                    onClick={() => {
                      setSelectedAsset(key);
                      setWeight(Math.min(weight, assets[key].weightCap));
                    }}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '20px', padding: '24px',
                      background: '#ffffff', borderRadius: '16px', cursor: 'pointer',
                      border: isSelected ? '2px solid #d32f2f' : '2px solid transparent',
                      boxShadow: isSelected ? '0 10px 25px -5px rgba(211, 47, 47, 0.08)' : '0 4px 12px rgba(15, 23, 42, 0.02)',
                      transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)'
                    }}
                  >
                    <div style={{
                      display: 'flex', padding: '14px', borderRadius: '12px',
                      background: isSelected ? 'rgba(211, 47, 47, 0.08)' : '#f8fafc',
                      color: isSelected ? '#d32f2f' : '#64748b',
                      transition: 'all 0.25s ease'
                    }}>
                      {assets[key].icon}
                    </div>
                    <div>
                      <h4 style={{ margin: 0, fontSize: '1.05rem', fontWeight: '700', color: '#0f172a' }}>{assets[key].label}</h4>
                      <p style={{ margin: '4px 0 0 0', fontSize: '0.85rem', color: '#64748b' }}>{assets[key].desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Polished Weight Range Selector */}
          <div style={{ marginBottom: '40px', background: '#ffffff', padding: '28px', borderRadius: '16px', boxShadow: '0 4px 12px rgba(15, 23, 42, 0.01)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontWeight: '700', fontSize: '0.95rem', color: '#0f172a' }}>Consignment Payload Cap</span>
              <span style={{ fontSize: '1.05rem', fontWeight: '800', color: '#d32f2f', background: 'rgba(211, 47, 47, 0.05)', padding: '4px 12px', borderRadius: '8px' }}>
                {weight.toLocaleString()} KG
              </span>
            </div>
            <input
              type="range" min="1" max={currentAsset.weightCap} value={weight}
              onChange={(e) => setWeight(Number(e.target.value))} className="range-slider"
            />
          </div>

          {/* Polished Distance Range Selector */}
          <div style={{ marginBottom: '40px', background: '#ffffff', padding: '28px', borderRadius: '16px', boxShadow: '0 4px 12px rgba(15, 23, 42, 0.01)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontWeight: '700', fontSize: '0.95rem', color: '#0f172a' }}>Estimated Transit Boundary</span>
              <span style={{ fontSize: '1.05rem', fontWeight: '800', color: '#d32f2f', background: 'rgba(211, 47, 47, 0.05)', padding: '4px 12px', borderRadius: '8px' }}>
                {distance.toLocaleString()} KM
              </span>
            </div>
            <input
              type="range" min="5" max="800" value={distance}
              onChange={(e) => setDistance(Number(e.target.value))} className="range-slider"
            />
          </div>

          {/* Secure Liability Toggle Block */}
          <div 
            onClick={() => setSecureFreight(!secureFreight)}
            style={{
              display: 'flex', alignItems: 'center', gap: '16px', background: '#ffffff',
              padding: '24px', borderRadius: '16px', cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(15, 23, 42, 0.01)', border: '1px solid #f1f5f9',
              transition: 'all 0.2s ease'
            }}
          >
            <input type="checkbox" checked={secureFreight} readOnly style={{ accentColor: '#d32f2f', width: '20px', height: '20px', cursor: 'pointer' }} />
            <div>
              <div style={{ fontWeight: '700', fontSize: '0.95rem', color: '#0f172a', display: 'flex', alignItems: 'center', gap: '6px' }}>
                Premium Freight Liability Endorsement <Shield size={15} style={{ color: '#d32f2f' }} />
              </div>
              <p style={{ margin: '4px 0 0 0', fontSize: '0.85rem', color: '#64748b' }}>Guarantees physical clearing protection protocols across dangerous transport avenues.</p>
            </div>
          </div>

        </div>

        {/* Right Consolidated Data Ledger Block */}
        <div style={{
          flex: '1', minWidth: '320px', background: '#ffffff', borderRadius: '20px',
          padding: '40px 32px', boxShadow: '0 20px 40px -15px rgba(15, 23, 42, 0.05)',
          position: 'sticky', top: '120px', border: '1px solid #f1f5f9'
        }}>
          <h3 style={{ margin: '0 0 24px 0', fontSize: '1.25rem', fontWeight: '800', color: '#0f172a' }}>Operational Summary</h3>
          
          <div className="ledger-row" style={{ display: 'flex', justifyContent: 'space-between', padding: '16px 0', borderBottom: '1px dashed #e2e8f0', color: '#64748b', fontSize: '0.9rem' }}>
            <span>Base Manifest Token</span>
            <span style={{ color: '#0f172a', fontWeight: '600' }}>₦{currentAsset.basePrice.toLocaleString()}</span>
          </div>

          <div className="ledger-row" style={{ display: 'flex', justifyContent: 'space-between', padding: '16px 0', borderBottom: '1px dashed #e2e8f0', color: '#64748b', fontSize: '0.9rem' }}>
            <span>Route Traversal ({distance} KM)</span>
            <span style={{ color: '#0f172a', fontWeight: '600' }}>₦{distanceCost.toLocaleString()}</span>
          </div>

          <div className="ledger-row" style={{ display: 'flex', justifyContent: 'space-between', padding: '16px 0', borderBottom: '1px dashed #e2e8f0', color: '#64748b', fontSize: '0.9rem' }}>
            <span>Payload Mass Surcharge</span>
            <span style={{ color: '#0f172a', fontWeight: '600' }}>₦{weightSurcharge.toLocaleString()}</span>
          </div>

          <div className="ledger-row" style={{ display: 'flex', justifyContent: 'space-between', padding: '16px 0', borderBottom: '2px solid #f1f5f9', color: '#64748b', fontSize: '0.9rem', marginBottom: '30px' }}>
            <span>Liability Risk Cover</span>
            <span style={{ color: '#0f172a', fontWeight: '600' }}>₦{insurancePremium.toLocaleString()}</span>
          </div>

          <div>
            <span style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: '#64748b', letterSpacing: '0.5px' }}>TOTAL BUDGET BOUND</span>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '6px' }}>
              <span style={{ fontSize: '2.4rem', fontWeight: '800', color: '#d32f2f', letterSpacing: '-1.5px' }}>
                ₦{totalQuote.toLocaleString()}
              </span>
              <button 
                onClick={() => alert(`Operational Manifest Generated!\nBudget Allocation: ₦${totalQuote.toLocaleString()}`)}
                className="btn-crimson" style={{ padding: '14px 24px', fontSize: '0.9rem' }}
              >
                Deploy Engine <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
        </div>

    </section>
  );
}