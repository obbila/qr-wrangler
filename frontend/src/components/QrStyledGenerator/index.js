import React, { useEffect, useRef, useState } from 'react';
import QRCodeStyling from 'qr-code-styling';

const DEFAULT_LOGO = '/img/logo-brown-512.png';

export default function QrStyledGenerator() {
  const qrRef = useRef(null);
  const qrCode = useRef(null);

  const [baseUrl, setBaseUrl] = useState('https://mossybottommushrooms.com/');

  const [utm, setUtm] = useState({
    source: 'poster',
    medium: 'print',
    campaign: 'default',
    content: 'qr',
  });

  const [logoMode, setLogoMode] = useState('default'); // default | upload
  const [uploadedLogo, setUploadedLogo] = useState(null);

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

  // ✅ Init QR once
  useEffect(() => {
    qrCode.current = new QRCodeStyling({
      width: 300,
      height: 300,
      data: finalUrl,
      image: DEFAULT_LOGO,
      dotsOptions: {
        color: '#2e2e2e',
        type: 'rounded',
      },
      backgroundOptions: {
        color: '#ffffff',
      },
      imageOptions: {
        crossOrigin: 'anonymous',
        margin: 5,
      },
    });

    qrCode.current.append(qrRef.current);
  }, []);

  // ✅ Update QR when URL or logo changes
  useEffect(() => {
    if (!qrCode.current) return;

    const image =
      logoMode === 'upload' && uploadedLogo ? uploadedLogo : DEFAULT_LOGO;

    qrCode.current.update({
      data: finalUrl,
      image,
    });
  }, [finalUrl, logoMode, uploadedLogo]);

  const handleChange = (field, value) => {
    setUtm((prev) => ({ ...prev, [field]: value }));
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setUploadedLogo(reader.result);
      setLogoMode('upload');
    };
    reader.readAsDataURL(file);
  };

  const downloadSVG = () => {
    qrCode.current.download({
      name: 'styled-qr',
      extension: 'svg',
    });
  };

  return (
    <div style={{ maxWidth: 700, margin: '0 auto' }}>
      {/* URL */}
      <label>Base URL</label>
      <input
        value={baseUrl}
        onChange={(e) => setBaseUrl(e.target.value)}
        style={{ width: '100%', marginBottom: 10 }}
      />

      {/* UTM */}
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

      {/* Logo controls */}
      <div style={{ marginTop: 20 }}>
        <strong>Logo</strong>

        <div>
          <label>
            <input
              type="radio"
              checked={logoMode === 'default'}
              onChange={() => setLogoMode('default')}
            />
            Use default logo
          </label>
        </div>

        <div>
          <label>
            <input
              type="radio"
              checked={logoMode === 'upload'}
              onChange={() => setLogoMode('upload')}
            />
            Upload logo
          </label>
        </div>

        {logoMode === 'upload' && (
          <input type="file" accept="image/*" onChange={handleLogoUpload} />
        )}
      </div>

      {/* QR */}
      <div style={{ marginTop: 30 }}>
        <strong>Styled QR</strong>
        <p style={{ wordBreak: 'break-all' }}>{finalUrl}</p>

        <div ref={qrRef} />
      </div>

      {/* Download */}
      <button style={{ marginTop: 15 }} onClick={downloadSVG}>
        Download SVG
      </button>
    </div>
  );
}
