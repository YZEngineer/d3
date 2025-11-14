import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../contexts/AppContext';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { ArrowLeft, Check, X } from 'lucide-react';
import { toast } from '../hooks/use-toast';

const RandomTest = () => {
  const navigate = useNavigate();
  const { learnedWords, allWords } = useAppContext();
  
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [testCompleted, setTestCompleted] = useState(false);

  useEffect(() => {
    // Generate 15 random questions from learned words
    const learnedWordObjects = allWords.filter(w => learnedWords.includes(w.id));
    const shuffled = [...learnedWordObjects].sort(() => Math.random() - 0.5);
    const selectedWords = shuffled.slice(0, Math.min(15, shuffled.length));
    setQuestions(selectedWords);
  }, []);

  if (questions.length === 0) {
    return <div>Yükleniyor...</div>;
  }

  const currentWord = questions[currentQuestion];

  const generateOptions = (correctWord) => {
    const options = [correctWord];
    const otherWords = allWords.filter(w => w.id !== correctWord.id);
    
    while (options.length < 4) {
      const randomWord = otherWords[Math.floor(Math.random() * otherWords.length)];
      if (!options.find(opt => opt.id === randomWord.id)) {
        options.push(randomWord);
      }
    }
    
    return options.sort(() => Math.random() - 0.5);
  };

  const options = generateOptions(currentWord);

  const handleAnswer = (option) => {
    setSelectedAnswer(option);
    setShowResult(true);
    
    if (option.id === currentWord.id) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setTestCompleted(true);
    }
  };

  const handleFinish = () => {
    navigate('/tests');
    toast({
      title: 'Test Tamamlandı!',
      description: `${score}/${questions.length} doğru cevap!`,
    });
  };

  if (testCompleted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-teal-50 via-cyan-50 to-blue-50 flex items-center justify-center p-4">
        <Card className="max-w-md w-full p-8 text-center border-none shadow-xl">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mx-auto mb-6 shadow-lg">
            <Check className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Test Tamamlandı!
          </h2>
          <div className="text-5xl font-bold mb-6">
            {score}/{questions.length}
          </div>
          <p className="text-gray-600 mb-8">
            {score === questions.length ? 'Mükemmel! Tüm soruları doğru bildiniz!' :
             score >= questions.length * 0.7 ? 'Harika iş!' :
             'İyi çalışma! Pratik yapmaya devam edin.'}
          </p>
          <div className="flex flex-col gap-3">
            <Button 
              onClick={handleFinish}
              className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white shadow-md"
              size="lg"
            >
              Testlere Dön
            </Button>
            <Button 
              onClick={() => window.location.reload()}
              variant="outline"
              className="w-full"
              size="lg"
            >
              Tekrar Çöz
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
            onClick={() => navigate('/tests')}
            className="hover:bg-white/50"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Geri
          </Button>
          <div className="text-lg font-semibold text-gray-700">
            Soru {currentQuestion + 1} / {questions.length}
          </div>
        </div>

        {/* Question */}
        <Card className="p-8 mb-6 border-none shadow-xl bg-gradient-to-br from-white to-blue-50">
          <h2 className="text-2xl font-bold text-center mb-8 text-gray-800">
            <span className="text-3xl font-bold">{currentWord.turkish}</span> kelimesinin Arapçası hangisidir?
          </h2>

          {/* Options */}
          <div className="grid grid-cols-1 gap-4">
            {options.map((option) => {
              const isSelected = selectedAnswer?.id === option.id;
              const isCorrect = option.id === currentWord.id;
              
              let buttonClass = 'border-2 hover:border-blue-400 hover:bg-blue-50';
              
              if (showResult && isSelected) {
                buttonClass = isCorrect 
                  ? 'border-green-500 bg-green-50' 
                  : 'border-red-500 bg-red-50';
              } else if (showResult && isCorrect) {
                buttonClass = 'border-green-500 bg-green-50';
              }

              return (
                <Button
                  key={option.id}
                  variant="outline"
                  size="lg"
                  className={`h-auto py-6 text-3xl ${buttonClass} transition-all duration-200`}
                  onClick={() => !showResult && handleAnswer(option)}
                  disabled={showResult}
                  style={{ direction: 'rtl' }}
                >
                  <div className="flex items-center justify-between w-full">
                    <span>{option.arabic}</span>
                    {showResult && isSelected && (
                      <span className="ml-4">
                        {isCorrect ? <Check className="w-6 h-6 text-green-600" /> : <X className="w-6 h-6 text-red-600" />}
                      </span>
                    )}
                    {showResult && !isSelected && isCorrect && (
                      <Check className="w-6 h-6 text-green-600 ml-4" />
                    )}
                  </div>
                </Button>
              );
            })}
          </div>
        </Card>

        {/* Next Button */}
        {showResult && (
          <div className="flex justify-center">
            <Button
              size="lg"
              onClick={handleNext}
              className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white shadow-lg px-12"
            >
              {currentQuestion < questions.length - 1 ? 'Sonraki Soru' : 'Sonuçları Gör'}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default RandomTest;
