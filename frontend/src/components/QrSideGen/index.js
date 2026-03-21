import React, { useState, useRef } from 'react';
import QRCode from 'qrcode.react';

const PRESETS = {
  'Saturday Market': {
    source: 'saturday-market',
    medium: 'in-person',
    campaign: 'spring-2026',
    content: 'stall-qr',
  },
  'Farm Shop': {
    source: 'farm-shop',
    medium: 'retail',
    campaign: 'evergreen',
    content: 'shelf-label',
  },
  Poster: {
    source: 'poster',
    medium: 'print',
    campaign: 'default',
    content: 'qr',
  },
};

// 🎨 Brand-inspired colors (adjust if needed)
const STYLES = [
  {
    name: 'Classic Black',
    fgColor: '#000000',
    bgColor: '#ffffff',
  },
  {
    name: 'Moss Green',
    fgColor: '#2f5d3a',
    bgColor: '#ffffff',
  },
  {
    name: 'Earth Brown',
    fgColor: '#5a3e2b',
    bgColor: '#ffffff',
  },
  {
    name: 'Inverted Dark',
    fgColor: '#ffffff',
    bgColor: '#2f5d3a',
  },
];

export default function QrGenerator() {
  const qrRefs = useRef([]);

  const [baseUrl, setBaseUrl] = useState('https://mossybottommushrooms.com/');

  const [utm, setUtm] = useState({
    source: 'poster',
    medium: 'print',
    campaign: 'default',
    content: 'qr',
  });

  const [preset, setPreset] = useState('Poster');

  const handlePresetChange = (value) => {
    setPreset(value);
    if (PRESETS[value]) {
      setUtm(PRESETS[value]);
    }
  };

  const handleChange = (field, value) => {
    setUtm((prev) => ({ ...prev, [field]: value }));
  };

  const buildUrl = () => {
    const params = new URLSearchParams({
      utm_source: utm.source,
      utm_medium: utm.medium,
      utm_campaign: utm.campaign,
      utm_content: utm.content,
    });

    return `${baseUrl}?${params.toString()}`;
  };

  const finalUrl = buildUrl();

  // ✅ Download helper
  const downloadSVG = (index) => {
    const svg = qrRefs.current[index].querySelector('svg');
    const serializer = new XMLSerializer();
    const source = serializer.serializeToString(svg);

    const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download = `qr-${STYLES[index].name}.svg`;
    link.click();
  };

  return (
    <div style={{ maxWidth: 900, margin: '0 auto' }}>
      {/* Preset */}
      <label>Preset</label>
      <select
        value={preset}
        onChange={(e) => handlePresetChange(e.target.value)}
        style={{ width: '100%', marginBottom: 10 }}
      >
        {Object.keys(PRESETS).map((key) => (
          <option key={key}>{key}</option>
        ))}
      </select>

      {/* Base URL */}
      <label>Base URL</label>
      <input
        type="text"
        value={baseUrl}
        onChange={(e) => setBaseUrl(e.target.value)}
        style={{ width: '100%', marginBottom: 10 }}
      />

      {/* UTM fields */}
      <label>utm_source</label>
      <input
        value={utm.source}
        onChange={(e) => handleChange('source', e.target.value)}
      />

      <label>utm_medium</label>
      <input
        value={utm.medium}
        onChange={(e) => handleChange('medium', e.target.value)}
      />

      <label>utm_campaign</label>
      <input
        value={utm.campaign}
        onChange={(e) => handleChange('campaign', e.target.value)}
      />

      <label>utm_content</label>
      <input
        value={utm.content}
        onChange={(e) => handleChange('content', e.target.value)}
      />

      {/* Final URL */}
      <div style={{ marginTop: 20 }}>
        <strong>Final URL:</strong>
        <p style={{ wordBreak: 'break-all' }}>{finalUrl}</p>
      </div>

      {/* 🎯 QR VARIANTS */}
      <div style={{ marginTop: 30 }}>
        <h3>QR Style Variants</h3>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: 20,
          }}
        >
          {STYLES.map((style, index) => (
            <div
              key={style.name}
              style={{
                border: '1px solid #ddd',
                padding: 10,
                textAlign: 'center',
                borderRadius: 8,
              }}
              ref={(el) => (qrRefs.current[index] = el)}
            >
              <p style={{ fontSize: 12 }}>{style.name}</p>

              <QRCode
                value={finalUrl}
                size={160}
                fgColor={style.fgColor}
                bgColor={style.bgColor}
                renderAs="svg"
              />

              <button
                style={{ marginTop: 10, fontSize: 12 }}
                onClick={() => downloadSVG(index)}
              >
                Download SVG
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
