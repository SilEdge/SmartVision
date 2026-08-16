import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { KeyFeatures } from './components/KeyFeatures';
import { LiveSimulator } from './components/LiveSimulator';
import { PlateRecognitionTest } from './components/PlateRecognitionTest';
import { ZeroClickFlow } from './components/ZeroClickFlow';
import { SafetyVisionSection } from './components/SafetyVisionSection';
import { RoiCalculator } from './components/RoiCalculator';
import { ArchitectureDiagram } from './components/ArchitectureDiagram';
import { DownloadHub } from './components/DownloadHub';
import { DownloadModal } from './components/DownloadModal';
import { PilotRequestModal } from './components/PilotRequestModal';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { SOFTWARE_PACKAGES } from './data/mockData';
import { SoftwarePackage } from './types';

export default function App() {
  const [downloadModalPkg, setDownloadModalPkg] = useState<SoftwarePackage | null>(null);
  const [isPilotModalOpen, setIsPilotModalOpen] = useState<boolean>(false);

  const handleOpenDownload = (pkg?: SoftwarePackage) => {
    if (pkg) {
      setDownloadModalPkg(pkg);
    } else {
      const element = document.getElementById('downloads');
      element?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenSimulator = () => {
    const element = document.getElementById('simulator');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOpenCalculator = () => {
    const element = document.getElementById('calculator');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#f0f4f2] text-[#1a1a1a] font-sans selection:bg-[#7fba27] selection:text-white flex flex-col">
      {/* Navigation Header */}
      <Header
        onOpenDownload={() => handleOpenDownload()}
        onOpenSimulator={handleOpenSimulator}
        onOpenPilotModal={() => setIsPilotModalOpen(true)}
      />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* Hero Banner with live preview HUD */}
        <Hero
          onOpenDownload={() => handleOpenDownload()}
          onOpenSimulator={handleOpenSimulator}
          onOpenCalculator={handleOpenCalculator}
        />

        {/* 5 Core MVP Functional Pillars */}
        <KeyFeatures
          onSelectFeature={(featureId) => {
            const el = document.getElementById(featureId);
            el?.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* Interactive Live AI CCTV Camera Simulator */}
        <LiveSimulator />

        {/* Interactive Belarusian License Plate OCR Validator */}
        <PlateRecognitionTest />

        {/* Zero-Click Fueling Step-by-Step Flow */}
        <ZeroClickFlow />

        {/* Industrial Safety AI & Anti-Driveaway Protection */}
        <SafetyVisionSection />

        {/* Belorusneft Executive ROI & Payback Calculator */}
        <RoiCalculator />

        {/* Enterprise Architecture & Hardware Topology */}
        <ArchitectureDiagram />

        {/* Software Download Hub */}
        <DownloadHub onStartDownload={(pkg) => setDownloadModalPkg(pkg)} />

        {/* FAQ Section */}
        <FaqSection />
      </main>

      {/* Corporate Belorusneft Footer */}
      <Footer 
        onOpenDownload={() => handleOpenDownload()}
        onOpenSimulator={handleOpenSimulator}
        onOpenCalculator={handleOpenCalculator}
      />

      {/* Modals */}
      <DownloadModal
        pkg={downloadModalPkg}
        onClose={() => setDownloadModalPkg(null)}
      />

      <PilotRequestModal
        isOpen={isPilotModalOpen}
        onClose={() => setIsPilotModalOpen(false)}
      />
    </div>
  );
}
