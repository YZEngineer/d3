import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../contexts/AppContext';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { ArrowLeft, Star, Search, CheckCircle } from 'lucide-react';

const Dictionary = () => {
  const navigate = useNavigate();
  const { allWords, starredWords, learnedWords, toggleStarWord } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredWords = allWords.filter(word =>
    word.turkish.toLowerCase().includes(searchTerm.toLowerCase()) ||
    word.arabic.includes(searchTerm) ||
    word.transliteration.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-cyan-50 to-blue-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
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

        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent mb-4">
            Sözlük
          </h1>
          <p className="text-gray-600">Tüm kelimeler ({allWords.length})</p>
        </div>

        {/* Search */}
        <div className="mb-8 max-w-md mx-auto">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type="text"
              placeholder="Kelime ara..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 h-12 border-2"
            />
          </div>
        </div>

        {/* Words Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredWords.map((word) => {
            const isStarred = starredWords.includes(word.id);
            const isLearned = learnedWords.includes(word.id);

            return (
              <Card key={word.id} className="border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-gradient-to-br from-white to-purple-50">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-2">
                      <div className="text-sm font-medium text-purple-600">#{word.id}</div>
                      {isLearned && (
                        <CheckCircle className="w-4 h-4 text-green-500" />
                      )}
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => toggleStarWord(word.id)}
                      className="hover:bg-purple-100"
                    >
                      <Star className={`w-5 h-5 ${isStarred ? 'fill-yellow-400 text-yellow-400' : ''}`} />
                    </Button>
                  </div>
                  
                  <div className="text-center space-y-4">
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Türkçe</div>
                      <div className="text-2xl font-bold text-gray-900">{word.turkish}</div>
                    </div>
                    
                    <div className="h-px bg-gradient-to-r from-transparent via-purple-300 to-transparent" />
                    
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Arapça</div>
                      <div className="text-3xl font-bold text-purple-700" style={{ direction: 'rtl' }}>
                        {word.arabic}
                      </div>
                      <div className="text-sm text-gray-600 mt-2">{word.transliteration}</div>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {filteredWords.length === 0 && (
          <div className="text-center py-12">
            <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">Aramanızla eşleşen kelime bulunamadı</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dictionary;
