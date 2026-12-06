/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export default function App() {
  return (
    <main className="w-screen h-screen overflow-hidden bg-[#0b111e]">
      <iframe
        src="/valve-mechanism-simulator.html"
        title="3D CAD LAB — Analisis Mekanisme Katup Mesin 4-Tak (OHV vs SOHC vs DOHC)"
        className="w-full h-full border-0 block"
        allow="fullscreen"
        allowFullScreen
      />
    </main>
  );
}
