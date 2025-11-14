import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../contexts/AppContext';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { ArrowLeft, Star, Search } from 'lucide-react';

const Starred = () => {
  const navigate = useNavigate();
  const { starredWords, allWords, toggleStarWord } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');

  const starredWordObjects = allWords.filter(w => starredWords.includes(w.id));

  const filteredWords = starredWordObjects.filter(word =>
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
          <h1 className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-4">
            Yıldızlı Kartlar
          </h1>
          <p className="text-gray-600">Favori kelimeleriniz</p>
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
        {filteredWords.length === 0 ? (
          <div className="text-center py-12">
            <Star className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">
              {starredWords.length === 0 
                ? 'Henüz yıldızlı kelime yok' 
                : 'Aramanızla eşleşen kelime bulunamadı'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredWords.map((word) => (
              <Card key={word.id} className="border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-gradient-to-br from-white to-emerald-50">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="text-sm font-medium text-emerald-600">#{word.id}</div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => toggleStarWord(word.id)}
                      className="hover:bg-emerald-100"
                    >
                      <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    </Button>
                  </div>
                  
                  <div className="text-center space-y-4">
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Türkçe</div>
                      <div className="text-2xl font-bold text-gray-900">{word.turkish}</div>
                    </div>
                    
                    <div className="h-px bg-gradient-to-r from-transparent via-emerald-300 to-transparent" />
                    
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Arapça</div>
                      <div className="text-3xl font-bold text-emerald-700" style={{ direction: 'rtl' }}>
                        {word.arabic}
                      </div>
                      <div className="text-sm text-gray-600 mt-2">{word.transliteration}</div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Starred;
