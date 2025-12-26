import { useState, useEffect } from 'react';
import ScrollExpandMedia from '@/components/ui/scroll-expansion-hero';
import RuixenMoonChat from '@/components/ui/ruixen-moon-chat';
import LoginPage from '@/components/ui/animated-characters-login-page';

const sampleMediaContent = {
  video: {
    src: 'https://me7aitdbxq.ufs.sh/f/2wsMIGDMQRdYuZ5R8ahEEZ4aQK56LizRdfBSqeDMsmUIrJN1',
    poster: 'https://images.pexels.com/videos/5752729/space-earth-universe-cosmos-5752729.jpeg',
    background: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=1920&auto=format&fit=crop',
    title: 'OmniCast Broadcast',
    date: 'Seamless Integration',
    scrollToExpand: 'Scroll to Reveal Access',
  }
};

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const mediaType = 'video';
  const currentMedia = sampleMediaContent[mediaType];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  // Separated views for a cleaner experience
  if (isLoggedIn) {
    return (
      <main className="w-full h-screen bg-black text-white overflow-hidden">
        <RuixenMoonChat />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white font-sans selection:bg-blue-500/30">
      {/* Hero Section with Scroll Expansion */}
      <section className="relative">
        <ScrollExpandMedia
          mediaType={mediaType as 'video' | 'image'}
          mediaSrc={currentMedia.src}
          posterSrc={currentMedia.poster}
          bgImageSrc={currentMedia.background}
          title={currentMedia.title}
          date={currentMedia.date}
          scrollToExpand={currentMedia.scrollToExpand}
          textBlend
        >
          {/* Revealed Content after Expansion */}
          <div className="flex flex-col items-center justify-center min-h-[60vh] py-20">
            <LoginPage onLogin={handleLogin} />
          </div>
        </ScrollExpandMedia>
      </section>
    </main>
  );
}

export default App;
