import { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import CargoModel from './CargoModel';
import { Search, MapPin, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function AssetStream() {
  const [searchId, setSearchId] = useState('');
  const [activeAsset, setActiveAsset] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  const runMockSearch = (e) => {
    e.preventDefault();
    setErrorMsg('');

    const formattedQuery = searchId.trim().toUpperCase();

    if (formattedQuery === 'APEX-NGR-77') {
      setActiveAsset({
        id: 'APEX-NGR-77',
        origin: 'Apapa Port, Lagos',
        destination: 'Kano Hub Terminal',
        isDelayed: false,
        statusStr: 'In Transit - Passing Ibadan Corridor',
        progress: 45
      });
    } else if (formattedQuery === 'APEX-DELAY-99') {
      setActiveAsset({
        id: 'APEX-DELAY-99',
        origin: 'Ikeja Fulfillment Node',
        destination: 'Wuse II Office, Abuja',
        isDelayed: true,
        statusStr: 'Exception Triggered - Critical Traffic Stagnation',
        progress: 15
      });
    } else {
      setActiveAsset(null);
      setErrorMsg('Telemetry code unmapped. Try searching: APEX-NGR-77 or APEX-DELAY-99');
    }
  };

  return (
    <section id="tracker" style={{ padding: '120px 8%', background: '#ffffff', borderTop: '1px solid #f1f5f9' }}>
      <div style={{ maxWidth: '800px', marginBottom: '50px' }}>
        <span className="badge-red">Control Console Beta</span>
        <h2 style={{ fontSize: '2.6rem', fontWeight: '800', margin: '14px 0 16px 0', letterSpacing: '-0.75px' }}>
          Real-Time Asset Streams
        </h2>
        <p style={{ color: '#64748b', fontSize: '1.1rem', margin: 0 }}>
          Inject telemetry identifiers to verify physical shipment dimensions via active spatial coordinate models.
        </p>
      </div>

      <div style={{ display: 'flex', gap: '50px', flexWrap: 'wrap', alignItems: 'center' }}>
        
        {/* Left Side: Text Inputs and Timeline Tracking Progress */}
        <div style={{ flex: '1.2', minWidth: '320px' }}>
          <form onSubmit={runMockSearch} style={{ display: 'flex', gap: '12px', marginBottom: '30px' }}>
            <div style={{ position: 'relative', flex: 1 }}>
              <Search size={18} style={{ position: 'absolute', left: '16px', top: '16px', color: '#94a3b8' }} />
              <input
                type="text"
                placeholder="Enter Asset Node (e.g., APEX-NGR-77)"
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
                style={{ width: '100%', padding: '14px 16px 14px 48px', border: '1px solid #e2e8f0', borderRadius: '12px', fontSize: '0.95rem', outline: 'none' }}
              />
            </div>
            <button type="submit" className="btn-crimson" style={{ padding: '14px 24px', borderRadius: '12px' }}>
              Query Manifest
            </button>
          </form>

          {errorMsg && <p style={{ color: '#d32f2f', fontSize: '0.9rem', fontWeight: '600' }}>{errorMsg}</p>}

          {activeAsset ? (
            <div style={{ background: '#f8fafc', padding: '32px', borderRadius: '16px', border: '1px solid #f1f5f9' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                <div>
                  <span style={{ fontSize: '0.8rem', fontWeight: '700', color: '#64748b' }}>NODE IDENTIFIER</span>
                  <h4 style={{ margin: '2px 0 0 0', fontSize: '1.2rem', fontWeight: '800' }}>{activeAsset.id}</h4>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: activeAsset.isDelayed ? '#d32f2f' : '#16a34a', fontWeight: '700', fontSize: '0.85rem' }}>
                  {activeAsset.isDelayed ? <AlertCircle size={16} /> : <CheckCircle2 size={16} />}
                  {activeAsset.isDelayed ? 'CRITICAL DELAY' : 'OPERATIONAL'}
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '25px', fontSize: '0.9rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#334155' }}>
                  <MapPin size={15} style={{ color: '#64748b' }} /> <strong>Origin:</strong> {activeAsset.origin}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#334155' }}>
                  <MapPin size={15} style={{ color: '#d32f2f' }} /> <strong>Destination:</strong> {activeAsset.destination}
                </div>
              </div>

              {/* Progress Timeline Tracking Bar */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: '600', color: '#64748b', marginBottom: '8px' }}>
                  <span>{activeAsset.statusStr}</span>
                  <span>{activeAsset.progress}%</span>
                </div>
                <div style={{ width: '100%', height: '6px', background: '#e2e8f0', borderRadius: '10px', overflow: 'hidden' }}>
                  <div style={{ width: `${activeAsset.progress}%`, height: '100%', background: activeAsset.isDelayed ? '#d32f2f' : '#16a34a', transition: 'width 0.4s ease' }}></div>
                </div>
              </div>
            </div>
          ) : (
            <div style={{ background: '#f8fafc', padding: '40px', borderRadius: '16px', border: '1px dashed #e2e8f0', textAlign: 'center', color: '#64748b' }}>
              Input a secure platform telemetry string to map dynamic logistics profiles and launch the active visualizer asset vectors.
            </div>
          )}
        </div>

        {/* Right Side: Three.js Canvas Element Container */}
               {/* Right Side: Three.js Canvas Element Container */}
        <div style={{ flex: '1', minWidth: '320px' }}>
          
          {/* UPGRADED: Premium studio backdrop gradient (Ditched solid #0f172a) */}
         <div style={{ 
            width: '100%', 
            height: '420px', 
            position: 'relative',
            background: 'transparent' // Lets the 3D asset float freely over the white page
          }}>

            <span style={{ position: 'absolute', bottom: '24px', right: '24px', color: '#475569', fontSize: '0.7rem', fontWeight: '500', zIndex: 10 }}>
              DRAG TO ROTATE DATA MATRIX
            </span>

            {/* Pure Three.js Portal rendering engine */}
            <Canvas shadows camera={{ position: [3.2, 2.2, 4], fov: 42 }}>
              <CargoModel isDelayed={activeAsset ? activeAsset.isDelayed : false} />
            </Canvas>

          </div>

        </div>

      </div>
    </section>
  );
}
