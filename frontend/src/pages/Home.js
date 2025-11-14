import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../contexts/AppContext';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { BookOpen, Trophy, Star, Library, Settings, PlayCircle } from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();
  const { learnedWords, starredWords, allWords } = useAppContext();

  const stats = [
    { label: 'Öğrenilen Kelimeler', value: learnedWords.length, icon: BookOpen, color: 'from-teal-500 to-cyan-600' },
    { label: 'Toplam Kelimeler', value: allWords.length, icon: Library, color: 'from-blue-500 to-indigo-600' },
    { label: 'Yıldızlı Kartlar', value: starredWords.length, icon: Star, color: 'from-emerald-500 to-teal-600' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-cyan-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent mb-4">
            Arapça Öğrenme Platformu
          </h1>
          <p className="text-lg text-gray-600">Türkçe-Arapça kelime öğrenmenin en etkili yolu</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600 mb-1">{stat.label}</p>
                      <p className="text-4xl font-bold text-gray-900">{stat.value}</p>
                    </div>
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card 
            className="border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer bg-gradient-to-br from-white to-teal-50"
            onClick={() => navigate('/learn')}
          >
            <CardHeader>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center mb-4 shadow-md">
                <PlayCircle className="w-6 h-6 text-white" />
              </div>
              <CardTitle className="text-xl">Öğrenmeye Başla</CardTitle>
              <CardDescription>5 kelimelik setlerle öğren</CardDescription>
            </CardHeader>
          </Card>

          <Card 
            className="border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer bg-gradient-to-br from-white to-blue-50"
            onClick={() => navigate('/tests')}
          >
            <CardHeader>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mb-4 shadow-md">
                <Trophy className="w-6 h-6 text-white" />
              </div>
              <CardTitle className="text-xl">Testler</CardTitle>
              <CardDescription>Bilgini test et ve pekiştir</CardDescription>
            </CardHeader>
          </Card>

          <Card 
            className="border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer bg-gradient-to-br from-white to-emerald-50"
            onClick={() => navigate('/starred')}
          >
            <CardHeader>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center mb-4 shadow-md">
                <Star className="w-6 h-6 text-white" />
              </div>
              <CardTitle className="text-xl">Yıldızlı Kartlar</CardTitle>
              <CardDescription>Favori kelimelerine eriş</CardDescription>
            </CardHeader>
          </Card>

          <Card 
            className="border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer bg-gradient-to-br from-white to-purple-50"
            onClick={() => navigate('/dictionary')}
          >
            <CardHeader>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center mb-4 shadow-md">
                <Library className="w-6 h-6 text-white" />
              </div>
              <CardTitle className="text-xl">Sözlük</CardTitle>
              <CardDescription>Tüm kelimeleri görüntüle</CardDescription>
            </CardHeader>
          </Card>

          <Card 
            className="border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer bg-gradient-to-br from-white to-slate-50"
            onClick={() => navigate('/settings')}
          >
            <CardHeader>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-slate-500 to-gray-600 flex items-center justify-center mb-4 shadow-md">
                <Settings className="w-6 h-6 text-white" />
              </div>
              <CardTitle className="text-xl">Ayarlar</CardTitle>
              <CardDescription>Tema ve dil ayarları</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Home;
