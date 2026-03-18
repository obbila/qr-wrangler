import Layout from '@theme/Layout';
import { useHistory } from '@docusaurus/router';

import QrStyledGenerator from '../components/QrStyledGenerator';

export default function QRStyledPage() {
  const history = useHistory();

  return (
    <Layout title="Styled QR Builder">
      <main>
        <div className="container" style={{ padding: '2rem 0' }}>
          <h1>Styled QR Code Generator</h1>

          <QrStyledGenerator />

          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <button onClick={() => history.push('/')}>Back to Home</button>
          </div>
        </div>
      </main>
    </Layout>
  );
}
