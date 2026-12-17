import { StrictMode, type ComponentType } from 'react';
import { createRoot } from 'react-dom/client';
import { withAppBridgeBlockStubs } from '@frontify/app-bridge/testing';
import type { BlockProps } from '@frontify/guideline-blocks-settings';

type BlockModule = { default: { block: ComponentType<BlockProps> } };

const modules = import.meta.glob<BlockModule>('../blocks/*/src/index.ts', { eager: true });
const mocks = import.meta.glob<Record<string, unknown>>('../blocks/*/mock.json', {
  eager: true,
  import: 'default',
});

const previews = Object.entries(modules).map(([path, module]) => {
  const name = path.split('/')[2];
  const [Block] = withAppBridgeBlockStubs(module.default.block, mocks[`../blocks/${name}/mock.json`]);
  return { name, Block };
});

function App() {
  return (
    <main style={{ fontFamily: 'system-ui, sans-serif', padding: 32, display: 'grid', gap: 48 }}>
      {previews.map(({ name, Block }) => (
        <section key={name}>
          <h1 style={{ fontSize: 14, color: '#666' }}>Bloque: {name}</h1>
          <Block />
        </section>
      ))}
    </main>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
