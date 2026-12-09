/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { DigitalMenuSection } from './components/DigitalMenuSection';
import { FoodDnaSection } from './components/FoodDnaSection';
import { FoodQuizSection } from './components/FoodQuizSection';
import { FoodScienceSection } from './components/FoodScienceSection';
import { Footer } from './components/Footer';
import { HomeSection } from './components/HomeSection';
import { Navbar, NavSection } from './components/Navbar';
import { ProductDetailModal } from './components/ProductDetailModal';
import { SmartRecommendationSection } from './components/SmartRecommendationSection';
import { PRODUCTS, Product } from './data/products';

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSection>('home');
  const [selectedFoodDnaId, setSelectedFoodDnaId] = useState<string>(
    PRODUCTS[0].id
  );
  const [modalProduct, setModalProduct] = useState<Product | null>(null);

  const handleNavigate = (section: NavSection) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExploreNutrition = (productId: string) => {
    setSelectedFoodDnaId(productId);
    handleNavigate('food-dna');
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A]">
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      <main className="flex-1">
        {activeSection === 'home' && (
          <HomeSection
            onNavigate={handleNavigate}
            onSelectProductForDetail={setModalProduct}
            onExploreNutrition={handleExploreNutrition}
          />
        )}

        {activeSection === 'menu' && (
          <DigitalMenuSection onSelectProduct={setModalProduct} />
        )}

        {activeSection === 'food-dna' && (
          <FoodDnaSection
            selectedProductId={selectedFoodDnaId}
            onSelectProductId={setSelectedFoodDnaId}
            onOpenProductDetail={setModalProduct}
          />
        )}

        {activeSection === 'recommendation' && (
          <SmartRecommendationSection onViewProduct={setModalProduct} />
        )}

        {activeSection === 'science' && <FoodScienceSection />}

        {activeSection === 'quiz' && <FoodQuizSection />}
      </main>

      <Footer onNavigate={handleNavigate} />

      <ProductDetailModal
        product={modalProduct}
        onClose={() => setModalProduct(null)}
        onExploreNutrition={handleExploreNutrition}
      />
    </div>
  );
}
