import React, { useState, useRef } from 'react';
import QRCode from 'qrcode.react';

const PRESETS = {
  'Business Card Fulshear': {
    source: 'qr',
    medium: 'print',
    campaign: 'fulshear-15',
    content: 'business-card',
  },
  'Business Card BISH': {
    source: 'qr',
    medium: 'print',
    campaign: 'bish-15',
    content: 'business-card',
  },
  'Fulshear Poster': {
    source: 'qr',
    medium: 'print',
    campaign: 'fulshear-15',
    content: 'poster-15',
  },
  'BISH Poster': {
    source: 'qr',
    medium: 'print',
    campaign: 'bish-15',
    content: 'poster-15',
  },
  'Momentum Poster': {
    source: 'qr',
    medium: 'print',
    campaign: 'climb-15',
    content: 'poster-15',
  },
  Poster: {
    source: 'qr',
    medium: 'print',
    campaign: 'default',
    content: 'qr',
  },
};

export default function QrGenerator() {
  const singleQrRef = useRef(null);

  const [baseUrl, setBaseUrl] = useState('https://mossybottommushrooms.com/');

  const [utm, setUtm] = useState(PRESETS['Poster']);
  const [preset, setPreset] = useState('Poster');

  const [batchInput, setBatchInput] = useState('');
  const [batchItems, setBatchItems] = useState([]);

  const handlePresetChange = (value) => {
    setPreset(value);
    if (PRESETS[value]) {
      setUtm(PRESETS[value]);
    }
  };

  const handleChange = (field, value) => {
    setUtm((prev) => ({ ...prev, [field]: value }));
  };

  const buildUrl = (contentOverride = null) => {
    const params = new URLSearchParams({
      utm_source: utm.source,
      utm_medium: utm.medium,
      utm_campaign: utm.campaign,
      utm_content: contentOverride || utm.content,
    });

    return `${baseUrl}?${params.toString()}`;
  };

  const finalUrl = buildUrl();

  // ✅ Batch generator
  const generateBatch = () => {
    const items = batchInput
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    setBatchItems(items);
  };

  // ✅ SVG download helper
  const downloadSVG = (ref, filename) => {
    const svg = ref.querySelector('svg');
    const serializer = new XMLSerializer();
    const source = serializer.serializeToString(svg);

    const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download = `${filename}.svg`;
    link.click();
  };

  return (
    <div style={{ maxWidth: 700, margin: '0 auto' }}>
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
        value={baseUrl}
        onChange={(e) => setBaseUrl(e.target.value)}
        style={{ width: '100%', marginBottom: 10 }}
      />

      {/* UTM Fields */}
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

      <label>utm_content (default)</label>
      <input
        value={utm.content}
        onChange={(e) => handleChange('content', e.target.value)}
      />

      {/* Single QR */}
      <div style={{ marginTop: 25 }}>
        <strong>Single QR</strong>
        <p style={{ wordBreak: 'break-all' }}>{finalUrl}</p>

        <div ref={singleQrRef}>
          <QRCode value={finalUrl} size={220} renderAs="svg" />
        </div>

        <button
          style={{ marginTop: 10 }}
          onClick={() => downloadSVG(singleQrRef.current, 'qr-single')}
        >
          Download SVG
        </button>
      </div>

      {/* Batch Section */}
      <div style={{ marginTop: 40 }}>
        <strong>Batch Generator</strong>
        <p>One per line → becomes utm_content</p>

        <textarea
          rows={6}
          value={batchInput}
          onChange={(e) => setBatchInput(e.target.value)}
          style={{ width: '100%', marginBottom: 10 }}
          placeholder={`lion-mane
shiitake
oyster`}
        />

        <button onClick={generateBatch}>Generate Batch QR Codes</button>
      </div>

      {/* Batch Output */}
      {batchItems.length > 0 && (
        <div style={{ marginTop: 30 }}>
          {batchItems.map((item, i) => {
            const ref = React.createRef();
            const url = buildUrl(item);

            return (
              <div key={i} style={{ marginBottom: 30 }}>
                <strong>{item}</strong>
                <p style={{ wordBreak: 'break-all' }}>{url}</p>

                <div ref={ref}>
                  <QRCode value={url} size={180} renderAs="svg" />
                </div>

                <button
                  style={{ marginTop: 8 }}
                  onClick={() => downloadSVG(ref.current, `qr-${item}`)}
                >
                  Download SVG
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
