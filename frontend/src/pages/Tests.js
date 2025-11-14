import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../contexts/AppContext';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { ArrowLeft, Brain, Check } from 'lucide-react';
import { toast } from '../hooks/use-toast';

const Tests = () => {
  const navigate = useNavigate();
  const { learnedWords } = useAppContext();

  const tests = [
    {
      id: 'random',
      title: 'Kelime Testi',
      description: 'Öğrenilen kelimelerin rastgele testti',
      icon: Brain,
      minWords: 15,
      color: 'from-blue-500 to-indigo-600',
      route: '/test/random'
    },
    {
      id: 'same',
      title: 'Aynılık Testi',
      description: 'Arapçası aynı mı değil mi?',
      icon: Check,
      minWords: 25,
      color: 'from-teal-500 to-cyan-600',
      route: '/test/same'
    }
  ];

  const handleTestClick = (test) => {
    if (learnedWords.length < test.minWords) {
      toast({
        title: 'Yeterli kelime yok',
        description: `Bu test için en az ${test.minWords} kelime öğrenmeniz gerekiyor. Şu an: ${learnedWords.length}`,
        variant: 'destructive'
      });
      return;
    }
    navigate(test.route);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-cyan-50 to-blue-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center mb-8">
          <Button 
            variant="ghost" 
            onClick={() => navigate('/')}
            className="hover:bg-white/50"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Ana Sayfa
          </Button>
        </div>

        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent mb-4">
            Testler
          </h1>
          <p className="text-gray-600">Bilgini test et ve pekiştir</p>
        </div>

        {/* Tests Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {tests.map((test) => {
            const Icon = test.icon;
            const isLocked = learnedWords.length < test.minWords;

            return (
              <Card
                key={test.id}
                className={`border-none shadow-lg transition-all duration-300 ${
                  isLocked ? 'opacity-60' : 'hover:shadow-xl hover:-translate-y-1 cursor-pointer'
                } bg-gradient-to-br from-white to-teal-50`}
                onClick={() => handleTestClick(test)}
              >
                <CardHeader>
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${test.color} flex items-center justify-center mb-4 shadow-lg`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-2xl">{test.title}</CardTitle>
                  <CardDescription className="text-base">{test.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  {isLocked ? (
                    <div className="text-sm text-red-600 font-medium">
                      ⚠️ En az {test.minWords} kelime öğrenmelisiniz ({learnedWords.length}/{test.minWords})
                    </div>
                  ) : (
                    <div className="text-sm text-green-600 font-medium">
                      ✓ Test hazır!
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Tests;
