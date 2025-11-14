import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../contexts/AppContext';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { ArrowLeft, Palette, Globe } from 'lucide-react';
import { toast } from '../hooks/use-toast';

const Settings = () => {
  const navigate = useNavigate();
  const { currentTheme, setCurrentTheme, language, setLanguage } = useAppContext();

  const themes = [
    { id: 'modern', name: 'Modern (Mavi-Yeşil)', colors: 'from-teal-500 to-cyan-600' },
    { id: 'dark', name: 'Karanlık', colors: 'from-slate-700 to-gray-900' },
    { id: 'warm', name: 'Sıcak Tonlar', colors: 'from-orange-400 to-red-500' },
    { id: 'elegant', name: 'Şık', colors: 'from-purple-500 to-indigo-600' },
  ];

  const languages = [
    { id: 'tr', name: 'Türkçe', flag: '🇹🇷' },
    { id: 'en', name: 'English', flag: '🇬🇧' },
    { id: 'ar', name: 'العربية', flag: '🇸🇦' },
  ];

  const handleThemeChange = (themeId) => {
    setCurrentTheme(themeId);
    toast({
      title: 'Tema değiştirildi',
      description: `${themes.find(t => t.id === themeId).name} teması seçildi`,
    });
  };

  const handleLanguageChange = (langId) => {
    setLanguage(langId);
    toast({
      title: 'Dil değiştirildi',
      description: `${languages.find(l => l.id === langId).name} dili seçildi`,
    });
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
          <p className="text-gray-600">Uygulamayı özelleştirin</p>
        </div>

        {/* Theme Settings */}
        <Card className="mb-6 border-none shadow-lg">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center shadow-md">
                <Palette className="w-6 h-6 text-white" />
              </div>
              <div>
                <CardTitle className="text-xl">Renk Paleti</CardTitle>
                <CardDescription>Uygulama temasını seçin</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {themes.map((theme) => (
                <Button
                  key={theme.id}
                  variant="outline"
                  className={`h-20 border-2 transition-all duration-200 ${
                    currentTheme === theme.id
                      ? 'border-teal-500 bg-teal-50'
                      : 'hover:border-teal-300 hover:bg-teal-50/50'
                  }`}
                  onClick={() => handleThemeChange(theme.id)}
                >
                  <div className="flex items-center gap-3 w-full">
                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${theme.colors} shadow-md`} />
                    <span className="font-medium">{theme.name}</span>
                    {currentTheme === theme.id && (
                      <span className="ml-auto text-teal-600">✓</span>
                    )}
                  </div>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Language Settings */}
        <Card className="border-none shadow-lg">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-md">
                <Globe className="w-6 h-6 text-white" />
              </div>
              <div>
                <CardTitle className="text-xl">Uygulama Dili</CardTitle>
                <CardDescription>Arayüz dilini seçin (yakında)</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-3">
              {languages.map((lang) => (
                <Button
                  key={lang.id}
                  variant="outline"
                  className={`h-16 border-2 transition-all duration-200 ${
                    language === lang.id
                      ? 'border-teal-500 bg-teal-50'
                      : 'hover:border-teal-300 hover:bg-teal-50/50'
                  }`}
                  onClick={() => handleLanguageChange(lang.id)}
                  disabled={lang.id !== 'tr'}
                >
                  <div className="flex items-center gap-3 w-full">
                    <span className="text-3xl">{lang.flag}</span>
                    <span className="font-medium text-lg">{lang.name}</span>
                    {language === lang.id && (
                      <span className="ml-auto text-teal-600">✓</span>
                    )}
                  </div>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Settings;
