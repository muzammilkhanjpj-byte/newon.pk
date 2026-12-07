/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ScreenLoader } from './components/ScreenLoader';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { InlineStatementAndTrust } from './components/InlineStatementAndTrust';
import { CollectionsSection } from './components/CollectionsSection';
import { ProductCatalogSection } from './components/ProductCatalogSection';
import { PalmRingSpotlight } from './components/PalmRingSpotlight';
import { ProjectsAndJournalSection } from './components/ProjectsAndJournalSection';
import { ServicesFaqContactSection } from './components/ServicesFaqContactSection';
import {
  BagDrawer,
  BagLineItem,
  ProductSpecModal,
  ProjectModal,
} from './components/DrawersAndModals';
import { Footer } from './components/Footer';
import { LandmarkProject, ProductCategory, ProductItem } from './data/newonData';

export default function App() {
  const [loaderFinished, setLoaderFinished] = useState(false);
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('all');
  const [bagItems, setBagItems] = useState<BagLineItem[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [inspectedProduct, setInspectedProduct] = useState<ProductItem | null>(null);
  const [selectedProject, setSelectedProject] = useState<LandmarkProject | null>(null);

  const bagCount = bagItems.reduce((total, item) => total + item.quantity, 0);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectCategory = (category: ProductCategory) => {
    setActiveCategory(category);
    scrollToSection('products');
  };

  const handleAddToBag = (product: ProductItem) => {
    setBagItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveFromBag = (productId: string) => {
    setBagItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearBag = () => {
    setBagItems([]);
  };

  return (
    <MotionConfig reducedMotion="user">
      <ScreenLoader onComplete={() => setLoaderFinished(true)} />

      <div className="min-h-screen bg-[#fdfdf7] text-[#000000]">
        <Navbar onOpenConsultation={() => scrollToSection('consultation')} />

        <main>
          <HeroSection
            onSelectCategory={handleSelectCategory}
            loaderFinished={loaderFinished}
          />

          <InlineStatementAndTrust />

          <CollectionsSection onSelectCollection={handleSelectCategory} />

          <ProductCatalogSection
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            onAddToBag={handleAddToBag}
            onInspectProduct={setInspectedProduct}
            bagCount={bagCount}
            onOpenBag={() => setBagOpen(true)}
          />

          <PalmRingSpotlight
            onAddToBag={handleAddToBag}
            onInspectProduct={setInspectedProduct}
          />

          <ProjectsAndJournalSection onSelectProject={setSelectedProject} />

          <ServicesFaqContactSection />
        </main>

        <Footer onSelectCategory={handleSelectCategory} />

        {/* Interactive Drawers & Architectural Modals */}
        <BagDrawer
          open={bagOpen}
          items={bagItems}
          onClose={() => setBagOpen(false)}
          onUpdateQty={handleUpdateQty}
          onRemove={handleRemoveFromBag}
          onClearBag={handleClearBag}
        />

        <ProductSpecModal
          product={inspectedProduct}
          onClose={() => setInspectedProduct(null)}
          onAddToBag={handleAddToBag}
        />

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onRequestConsultation={() => scrollToSection('consultation')}
        />
      </div>
    </MotionConfig>
  );
}
