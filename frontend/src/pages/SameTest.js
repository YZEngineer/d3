import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../contexts/AppContext';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { ArrowLeft, Check, X } from 'lucide-react';
import { toast } from '../hooks/use-toast';

const SameTest = () => {
  const navigate = useNavigate();
  const { learnedWords, allWords } = useAppContext();
  
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [testCompleted, setTestCompleted] = useState(false);

  useEffect(() => {
    // Generate questions: "Is the Arabic of X the same as Y?"
    const learnedWordObjects = allWords.filter(w => learnedWords.includes(w.id));
    const generatedQuestions = [];

    // Generate 25 questions
    for (let i = 0; i < Math.min(25, learnedWordObjects.length); i++) {
      const word1 = learnedWordObjects[Math.floor(Math.random() * learnedWordObjects.length)];
      
      // 50% chance of same word (answer: yes) or different word (answer: no)
      const isSame = Math.random() > 0.5;
      
      if (isSame) {
        generatedQuestions.push({
          word: word1,
          compareWord: word1,
          correctAnswer: true
        });
      } else {
        // Find a different word
        let word2 = learnedWordObjects[Math.floor(Math.random() * learnedWordObjects.length)];
        while (word2.id === word1.id) {
          word2 = learnedWordObjects[Math.floor(Math.random() * learnedWordObjects.length)];
        }
        generatedQuestions.push({
          word: word1,
          compareWord: word2,
          correctAnswer: false
        });
      }
    }

    setQuestions(generatedQuestions);
  }, []);

  if (questions.length === 0) {
    return <div>Yükleniyor...</div>;
  }

  const currentQ = questions[currentQuestion];

  const handleAnswer = (answer) => {
    setSelectedAnswer(answer);
    setShowResult(true);
    
    if (answer === currentQ.correctAnswer) {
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
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center mx-auto mb-6 shadow-lg">
            <Check className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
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
              className="w-full bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 text-white shadow-md"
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

  const isCorrect = selectedAnswer === currentQ.correctAnswer;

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
        <Card className="p-8 mb-6 border-none shadow-xl bg-gradient-to-br from-white to-teal-50">
          <h2 className="text-2xl font-bold text-center mb-8 text-gray-800">
            <span className="text-3xl font-bold">{currentQ.word.turkish}</span> kelimesinin Arapçası aşağıdaki ile aynı mı?
          </h2>

          {/* Arabic Comparison */}
          <div className="flex justify-center mb-8">
            <div className="text-5xl font-bold text-center bg-gradient-to-br from-teal-100 to-cyan-100 p-8 rounded-2xl shadow-inner" style={{ direction: 'rtl' }}>
              {currentQ.compareWord.arabic}
            </div>
          </div>

          {/* Yes/No Options */}
          <div className="grid grid-cols-2 gap-6">
            <Button
              variant="outline"
              size="lg"
              className={`h-24 text-2xl border-2 transition-all duration-200 ${
                showResult && selectedAnswer === true
                  ? isCorrect
                    ? 'border-green-500 bg-green-50'
                    : 'border-red-500 bg-red-50'
                  : showResult && currentQ.correctAnswer === true
                  ? 'border-green-500 bg-green-50'
                  : 'hover:border-teal-400 hover:bg-teal-50'
              }`}
              onClick={() => !showResult && handleAnswer(true)}
              disabled={showResult}
            >
              <div className="flex items-center justify-center gap-3">
                <span>Evet</span>
                {showResult && selectedAnswer === true && (
                  isCorrect ? <Check className="w-6 h-6 text-green-600" /> : <X className="w-6 h-6 text-red-600" />
                )}
                {showResult && selectedAnswer !== true && currentQ.correctAnswer === true && (
                  <Check className="w-6 h-6 text-green-600" />
                )}
              </div>
            </Button>

            <Button
              variant="outline"
              size="lg"
              className={`h-24 text-2xl border-2 transition-all duration-200 ${
                showResult && selectedAnswer === false
                  ? isCorrect
                    ? 'border-green-500 bg-green-50'
                    : 'border-red-500 bg-red-50'
                  : showResult && currentQ.correctAnswer === false
                  ? 'border-green-500 bg-green-50'
                  : 'hover:border-teal-400 hover:bg-teal-50'
              }`}
              onClick={() => !showResult && handleAnswer(false)}
              disabled={showResult}
            >
              <div className="flex items-center justify-center gap-3">
                <span>Hayır</span>
                {showResult && selectedAnswer === false && (
                  isCorrect ? <Check className="w-6 h-6 text-green-600" /> : <X className="w-6 h-6 text-red-600" />
                )}
                {showResult && selectedAnswer !== false && currentQ.correctAnswer === false && (
                  <Check className="w-6 h-6 text-green-600" />
                )}
              </div>
            </Button>
          </div>

          {/* Show correct answer if wrong */}
          {showResult && !isCorrect && (
            <div className="mt-6 p-4 bg-blue-50 rounded-xl text-center">
              <p className="text-sm text-gray-600 mb-2">Doğru cevap:</p>
              <p className="text-xl font-bold text-blue-600">{currentQ.correctAnswer ? 'Evet' : 'Hayır'}</p>
              {!currentQ.correctAnswer && (
                <div className="mt-3">
                  <p className="text-sm text-gray-600">Doğru Arapça:</p>
                  <p className="text-3xl font-bold mt-2" style={{ direction: 'rtl' }}>{currentQ.word.arabic}</p>
                </div>
              )}
            </div>
          )}
        </Card>

        {/* Next Button */}
        {showResult && (
          <div className="flex justify-center">
            <Button
              size="lg"
              onClick={handleNext}
              className="bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 text-white shadow-lg px-12"
            >
              {currentQuestion < questions.length - 1 ? 'Sonraki Soru' : 'Sonuçları Gör'}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SameTest;
