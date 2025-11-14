import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../contexts/AppContext';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { ArrowLeft, BarChart3, Trash2, Info } from 'lucide-react';
import { toast } from '../hooks/use-toast';

const Settings = () => {
  const navigate = useNavigate();
  const { learnedWords, starredWords, allWords } = useAppContext();

  const handleClearProgress = () => {
    if (window.confirm('Tüm ilerleme kaydedilecek. Emin misiniz?')) {
      localStorage.clear();
      toast({
        title: 'İlerleme Sıfırlandı',
        description: 'Tüm veriler temizlendi. Sayfa yeniden yükleniyor...',
      });
      setTimeout(() => {
        window.location.reload();
      }, 1500);
    }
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
          <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-600 to-gray-700 bg-clip-text text-transparent mb-4">
            Ayarlar
          </h1>
          <p className="text-gray-600">Uygulama bilgileri ve yönetim</p>
        </div>

        {/* Statistics */}
        <Card className="mb-6 border-none shadow-lg">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center shadow-md">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <div>
                <CardTitle className="text-xl">İstatistikler</CardTitle>
                <CardDescription>Öğrenme ilerlemeniz</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-gradient-to-br from-teal-50 to-cyan-50 p-4 rounded-xl">
                <p className="text-sm text-gray-600 mb-1">Öğrenilen Kelimeler</p>
                <p className="text-3xl font-bold text-teal-600">{learnedWords.length}</p>
                <p className="text-xs text-gray-500 mt-1">{allWords.length} kelimeden</p>
              </div>
              <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-4 rounded-xl">
                <p className="text-sm text-gray-600 mb-1">Yıldızlı Kartlar</p>
                <p className="text-3xl font-bold text-emerald-600">{starredWords.length}</p>
                <p className="text-xs text-gray-500 mt-1">Favori kelimeler</p>
              </div>
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 rounded-xl">
                <p className="text-sm text-gray-600 mb-1">Tamamlanma</p>
                <p className="text-3xl font-bold text-blue-600">
                  {Math.round((learnedWords.length / allWords.length) * 100)}%
                </p>
                <p className="text-xs text-gray-500 mt-1">İlerleme oranı</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* App Info */}
        <Card className="mb-6 border-none shadow-lg">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center shadow-md">
                <Info className="w-6 h-6 text-white" />
              </div>
              <div>
                <CardTitle className="text-xl">Uygulama Hakkında</CardTitle>
                <CardDescription>Bilgiler ve özellikler</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 text-sm text-gray-600">
              <p>📚 <strong>Toplam Kelime:</strong> {allWords.length} Arapça-Türkçe kelime</p>
              <p>🎯 <strong>Öğrenme Sistemi:</strong> 5 kartlık setlerle öğrenme</p>
              <p>✅ <strong>Bağlama Testi:</strong> Her 5 kelime sonrası pekiştirme</p>
              <p>🧪 <strong>Test Modları:</strong> 2 farklı test türü</p>
              <p>💾 <strong>Veri Saklama:</strong> Tarayıcı üzerinde (LocalStorage)</p>
            </div>
          </CardContent>
        </Card>

        {/* Data Management */}
        <Card className="border-none shadow-lg">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-500 to-orange-600 flex items-center justify-center shadow-md">
                <Trash2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <CardTitle className="text-xl">Veri Yönetimi</CardTitle>
                <CardDescription>İlerlemenizi sıfırlayın</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Button
              variant="outline"
              className="w-full border-2 border-red-200 hover:bg-red-50 hover:border-red-300 text-red-600"
              onClick={handleClearProgress}
            >
              <Trash2 className="w-5 h-5 mr-2" />
              Tüm İlerlemeyi Sıfırla
            </Button>
            <p className="text-xs text-gray-500 mt-3">
              ⚠️ Bu işlem öğrenilen kelimeleri, yıldızlı kartları ve tüm ilerlemeyi silecektir.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Settings;
