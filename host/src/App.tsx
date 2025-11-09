import { lazy, Suspense } from 'react';

const MFE1 = lazy(() => import('mfe1/App'));

const MFE2 = lazy(() => import('mfe2/App'));

export default function App() {
  return (
    <div style={{ padding: 20 }}>
      <h1>Micro Frontend Host</h1>
      <Suspense fallback={<div>Loading 111</div>}>
        <MFE1></MFE1>
      </Suspense>
      <br />
      <br />
      <br />
      <br />
      <Suspense fallback={<div>Loading 222</div>}>
        <MFE2></MFE2>
      </Suspense>
    </div>
  );
}
