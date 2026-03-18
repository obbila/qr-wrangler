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

export default function QrGenerator() {
  const qrRef = useRef(null);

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

  // ✅ PNG download
  const downloadPNG = () => {
    const canvas = qrRef.current.querySelector('canvas');
    const url = canvas.toDataURL('image/png');

    const link = document.createElement('a');
    link.href = url;
    link.download = 'qr-code.png';
    link.click();
  };

  // ✅ SVG download
  const downloadSVG = () => {
    const svg = qrRef.current.querySelector('svg');
    const serializer = new XMLSerializer();
    const source = serializer.serializeToString(svg);

    const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download = 'qr-code.svg';
    link.click();
  };

  return (
    <div style={{ maxWidth: 600, margin: '0 auto' }}>
      {/* Preset Dropdown */}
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

      {/* UTM Fields (editable always) */}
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

      {/* QR Code */}
      <div ref={qrRef} style={{ marginTop: 20 }}>
        <QRCode value={finalUrl} size={256} renderAs="svg" />
      </div>

      {/* Download Buttons */}
      <div style={{ marginTop: 20, display: 'flex', gap: 10 }}>
        <button onClick={downloadPNG}>Download PNG</button>
        <button onClick={downloadSVG}>Download SVG</button>
      </div>
    </div>
  );
}
