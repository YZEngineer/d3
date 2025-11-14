import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../contexts/AppContext';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { ArrowLeft, Star, ChevronRight } from 'lucide-react';
import { toast } from '../hooks/use-toast';

const Learn = () => {
  const navigate = useNavigate();
  const { getNextWords, markWordAsLearned, toggleStarWord, starredWords, moveToNextSet } = useAppContext();
  const [words, setWords] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [completedSet, setCompletedSet] = useState(false);

  useEffect(() => {
    const nextWords = getNextWords(5);
    if (nextWords.length === 0) {
      toast({
        title: 'Tebrikler!',
        description: 'Tüm kelimeleri öğrendiniz!',
      });
      navigate('/');
      return;
    }
    setWords(nextWords);
  }, []);

  const currentWord = words[currentIndex];
  const isStarred = currentWord && starredWords.includes(currentWord.id);

  const handleNext = () => {
    // Mark current word as learned
    markWordAsLearned(currentWord.id);
    
    if (currentIndex < words.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setFlipped(false);
    } else {
      setCompletedSet(true);
    }
  };

  const handleStartQuiz = () => {
    navigate('/quiz', { state: { words } });
  };

  const handleSkipQuiz = () => {
    moveToNextSet();
    navigate('/');
    toast({
      title: 'Harika!',
      description: '5 kelime öğrenildi!',
    });
  };

  if (!currentWord && !completedSet) {
    return <div>Yükleniyor...</div>;
  }

  if (completedSet) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-teal-50 via-cyan-50 to-blue-50 flex items-center justify-center p-4">
        <Card className="max-w-md w-full p-8 text-center border-none shadow-xl">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center mx-auto mb-6 shadow-lg">
            <ChevronRight className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
            Tebrikler!
          </h2>
          <p className="text-gray-600 mb-8">5 kelimelik seti tamamladınız. Şimdi bu kelimeleri pekiştirmek için test çözmek ister misiniz?</p>
          <div className="flex flex-col gap-3">
            <Button 
              onClick={handleStartQuiz}
              className="w-full bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 text-white shadow-md"
              size="lg"
            >
              Bağlama Testi Çöz
            </Button>
            <Button 
              onClick={handleSkipQuiz}
              variant="outline"
              className="w-full"
              size="lg"
            >
              Daha Sonra
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-cyan-50 to-blue-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Button 
            variant="ghost" 
            onClick={() => navigate('/')}
            className="hover:bg-white/50"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Ana Sayfa
          </Button>
          <div className="flex items-center gap-2">
            {words.map((_, idx) => (
              <div 
                key={idx}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  idx === currentIndex 
                    ? 'w-8 bg-gradient-to-r from-teal-500 to-cyan-600' 
                    : idx < currentIndex
                    ? 'bg-teal-400'
                    : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Card */}
        <div className="flex justify-center items-center" style={{ minHeight: '500px' }}>
          <div 
            className="relative w-full max-w-md cursor-pointer"
            style={{ perspective: '1000px' }}
            onClick={() => setFlipped(!flipped)}
          >
            <div 
              className={`relative transition-all duration-700`}
              style={{
                transformStyle: 'preserve-3d',
                transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
              }}
            >
              {/* Front */}
              <Card 
                className="absolute w-full border-none shadow-2xl p-12 bg-gradient-to-br from-white to-teal-50"
                style={{
                  backfaceVisibility: 'hidden',
                  minHeight: '400px',
                }}
              >
                <div className="flex flex-col items-center justify-center h-full">
                  <div className="mb-4 text-sm font-medium text-teal-600">Arapça</div>
                  <div className="text-6xl font-bold text-center mb-6" style={{ direction: 'rtl' }}>
                    {currentWord.arabic}
                  </div>
                  <div className="text-xl text-gray-600 text-center mb-8">
                    {currentWord.transliteration}
                  </div>
                  <div className="text-sm text-gray-400">Çevirmek için tıkla</div>
                </div>
              </Card>

              {/* Back */}
              <Card 
                className="absolute w-full border-none shadow-2xl p-12 bg-gradient-to-br from-white to-cyan-50"
                style={{
                  backfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                  minHeight: '400px',
                }}
              >
                <div className="flex flex-col items-center justify-center h-full">
                  <div className="mb-4 text-sm font-medium text-cyan-600">Türkçe</div>
                  <div className="text-5xl font-bold text-center mb-8">
                    {currentWord.turkish}
                  </div>
                  <div className="text-sm text-gray-400">Ön yüz için tıkla</div>
                </div>
              </Card>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-4 mt-8 max-w-md mx-auto">
          <Button
            size="lg"
            onClick={handleNext}
            className="w-full bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 text-white shadow-lg"
          >
            {currentIndex < words.length - 1 ? 'Sonraki' : 'Bitir'}
            <ChevronRight className="w-5 h-5 ml-2" />
          </Button>
          
          <Button
            variant="outline"
            size="lg"
            onClick={(e) => {
              e.stopPropagation();
              toggleStarWord(currentWord.id);
              toast({
                title: isStarred ? 'Yıldız kaldırıldı' : 'Yıldızlandı',
                description: isStarred ? 'Kelime favorilerden çıkarıldı' : 'Kelime favorilere eklendi',
              });
            }}
            className="w-full border-2"
          >
            <Star className={`w-5 h-5 mr-2 ${isStarred ? 'fill-yellow-400 text-yellow-400' : ''}`} />
            {isStarred ? 'Favorilerden Çıkar' : 'Favorilere Ekle'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Learn;
