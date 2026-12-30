import { useState } from 'react';
import { About } from './components/About';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Hero } from './components/Hero';
import { LightboxModal } from './components/LightboxModal';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { SignatureStrip } from './components/SignatureStrip';
import { WhyChooseUs } from './components/WhyChooseUs';
import { GALLERY_PHOTOS, type GalleryPhoto } from './data/gallery';

export function App() {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('all');
  const [lightboxPhotos, setLightboxPhotos] = useState<GalleryPhoto[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [highlightCallNote, setHighlightCallNote] = useState(false);

  const handleJumpToMenuCategory = (categoryId: string) => {
    setSelectedCategoryId(categoryId);
    const el = document.getElementById('menu');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOpenLightbox = (photos: GalleryPhoto[], index: number) => {
    setLightboxPhotos(photos);
    setLightboxIndex(index);
  };

  const handleOpenMenuPhoto = (photoId: string) => {
    const menuPhotos = GALLERY_PHOTOS.filter((p) => p.category === 'Menu Cards');
    const idx = menuPhotos.findIndex((p) => p.id === photoId);
    if (idx !== -1) {
      handleOpenLightbox(menuPhotos, idx);
    }
  };

  const handleCallAction = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setHighlightCallNote(true);
    window.setTimeout(() => setHighlightCallNote(false), 4000);
  };

  return (
    <div className="min-h-screen bg-cream-100 text-espresso-800">
      <Navbar onCallAction={handleCallAction} />

      <main>
        <Hero />
        <About />
        <SignatureStrip onSelectCategory={handleJumpToMenuCategory} />
        <MenuSection
          selectedCategoryId={selectedCategoryId}
          onCategoryChange={setSelectedCategoryId}
          onOpenMenuPhoto={handleOpenMenuPhoto}
        />
        <GallerySection onOpenLightbox={handleOpenLightbox} />
        <WhyChooseUs />
        <ContactSection highlightCallNote={highlightCallNote} />
      </main>

      <Footer onSelectMenuCategory={handleJumpToMenuCategory} />

      <LightboxModal
        photos={lightboxPhotos}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(nextIdx) => setLightboxIndex(nextIdx)}
      />
    </div>
  );
}

export default App;
