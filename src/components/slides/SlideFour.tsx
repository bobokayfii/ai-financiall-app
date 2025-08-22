import React from 'react';
import { MessageCircle, BarChart3, Target, Sparkles, Monitor, Smartphone, Tablet } from 'lucide-react';
import { Badge } from '../ui/badge';
import { Card } from '../ui/card';

export default function SlideFour() {
  return (
    <div className="h-full p-8 bg-gradient-to-br from-indigo-50 via-white to-purple-50 relative overflow-hidden">
      {/* Floating UI elements */}
      <div className="absolute inset-0 overflow-hidden opacity-10">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-gradient-to-r from-blue-400 to-purple-400 rounded-lg"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${20 + Math.random() * 40}px`,
              height: `${20 + Math.random() * 40}px`,
              transform: `rotate(${Math.random() * 360}deg)`,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto h-full flex flex-col relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl mb-4">📱 Как это будет выглядеть в реальности</h1>
          <p className="text-xl text-gray-600">Интуитивный интерфейс с персонализированным AI-ассистентом</p>
        </div>

        {/* Main content */}
        <div className="flex-1 flex gap-12">
          {/* Left side - Main phone showcase */}
          <div className="w-1/2 flex justify-center items-center">
            <div className="relative">
              {/* Main phone */}
              <div className="w-80 h-[640px] bg-gray-900 rounded-[3rem] p-3 shadow-2xl relative z-10">
                <div className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden relative">
                  {/* Status bar */}
                  <div className="h-8 bg-gray-50 flex justify-between items-center px-6 text-xs">
                    <span>9:41</span>
                    <div className="flex gap-1">
                      <div className="w-4 h-2 bg-gray-400 rounded-sm"></div>
                      <div className="w-4 h-2 bg-gray-400 rounded-sm"></div>
                      <div className="w-4 h-2 bg-green-500 rounded-sm"></div>
                    </div>
                  </div>
                  
                  {/* Main AI chat interface */}
                  <div className="p-6 h-full flex flex-col">
                    <h3 className="text-xl mb-4 text-center">AI Финансовый Ассистент</h3>
                    
                    {/* Chat messages */}
                    <div className="flex-1 space-y-4 overflow-hidden">
                      {/* AI message */}
                      <div className="flex gap-3">
                        <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                          <Sparkles className="h-4 w-4 text-white" />
                        </div>
                        <div className="bg-gray-100 rounded-2xl rounded-tl-md p-4 max-w-[70%]">
                          <p className="text-sm">Привет! Я заметил, что ваши расходы на развлечения увеличились на 25% в этом месяце. Хотите проанализировать траты подробнее?</p>
                        </div>
                      </div>
                      
                      {/* User message */}
                      <div className="flex gap-3 justify-end">
                        <div className="bg-blue-500 rounded-2xl rounded-tr-md p-4 max-w-[70%]">
                          <p className="text-sm text-white">Да, давай посмотрим</p>
                        </div>
                        <div className="w-8 h-8 bg-gray-300 rounded-full flex-shrink-0"></div>
                      </div>
                      
                      {/* AI chart response */}
                      <div className="flex gap-3">
                        <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                          <Sparkles className="h-4 w-4 text-white" />
                        </div>
                        <div className="bg-gray-100 rounded-2xl rounded-tl-md p-4 flex-1">
                          <p className="text-sm mb-3">Вот детальный анализ ваших трат:</p>
                          {/* Mini chart */}
                          <div className="bg-white rounded-lg p-3 mb-3">
                            <div className="flex items-end gap-1 h-12">
                              {[30, 45, 60, 25, 40, 55].map((height, i) => (
                                <div
                                  key={i}
                                  className="bg-blue-500 rounded-t flex-1"
                                  style={{ height: `${height}%` }}
                                ></div>
                              ))}
                            </div>
                          </div>
                          <p className="text-xs text-gray-600">Рекомендую установить лимит 15,000₽ на категорию "Развлечения"</p>
                        </div>
                      </div>
                      
                      {/* Quick actions */}
                      <div className="flex gap-2 justify-center pt-4">
                        <button className="bg-blue-100 text-blue-700 px-3 py-2 rounded-full text-xs">Установить лимит</button>
                        <button className="bg-green-100 text-green-700 px-3 py-2 rounded-full text-xs">Создать цель</button>
                        <button className="bg-purple-100 text-purple-700 px-3 py-2 rounded-full text-xs">Подробнее</button>
                      </div>
                    </div>
                    
                    {/* Input area */}
                    <div className="mt-4 flex gap-2">
                      <input 
                        type="text" 
                        placeholder="Спросите о ваших финансах..." 
                        className="flex-1 bg-gray-100 rounded-full px-4 py-3 text-sm"
                      />
                      <button className="bg-blue-500 w-12 h-12 rounded-full flex items-center justify-center">
                        <MessageCircle className="h-5 w-5 text-white" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating smaller screens */}
              <div className="absolute -left-20 top-20 w-48 h-32 bg-white rounded-xl shadow-lg p-3 transform -rotate-12">
                <h4 className="text-xs mb-2">Аналитика расходов</h4>
                <div className="flex items-end gap-1 h-16">
                  {[60, 40, 80, 45, 70].map((height, i) => (
                    <div
                      key={i}
                      className="bg-gradient-to-t from-blue-500 to-purple-500 rounded-t flex-1"
                      style={{ height: `${height}%` }}
                    ></div>
                  ))}
                </div>
              </div>

              <div className="absolute -right-16 top-40 w-48 h-32 bg-white rounded-xl shadow-lg p-3 transform rotate-12">
                <h4 className="text-xs mb-2">Рекомендации</h4>
                <div className="space-y-2">
                  <div className="bg-green-100 rounded-lg p-2">
                    <p className="text-xs text-green-700">💡 Увеличить накопления на 5%</p>
                  </div>
                  <div className="bg-blue-100 rounded-lg p-2">
                    <p className="text-xs text-blue-700">🎯 Достигнута цель "Отпуск"</p>
                  </div>
                </div>
              </div>

              <div className="absolute -left-24 bottom-32 w-48 h-32 bg-white rounded-xl shadow-lg p-3 transform rotate-6">
                <h4 className="text-xs mb-2">Постановка целей</h4>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs">Новый iPhone</span>
                    <span className="text-xs text-green-600">75%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-1.5">
                    <div className="bg-green-500 h-1.5 rounded-full" style={{width: '75%'}}></div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs">Отпуск</span>
                    <span className="text-xs text-blue-600">45%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-1.5">
                    <div className="bg-blue-500 h-1.5 rounded-full" style={{width: '45%'}}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - Feature highlights */}
          <div className="w-1/2 space-y-6">
            {/* Feature cards */}
            <Card className="p-6 border-l-4 border-l-purple-500 shadow-lg">
              <div className="flex items-start gap-4">
                <div className="bg-purple-100 p-3 rounded-xl">
                  <Sparkles className="h-8 w-8 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-xl mb-2">🎨 Персонализированный интерфейс под каждого клиента</h3>
                  <p className="text-gray-600">Адаптивный дизайн, который изменяется в зависимости от возраста, целей и предпочтений пользователя</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 border-l-4 border-l-blue-500 shadow-lg">
              <div className="flex items-start gap-4">
                <div className="bg-blue-100 p-3 rounded-xl">
                  <MessageCircle className="h-8 w-8 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-xl mb-2">💬 Умный чат-ассистент 24/7</h3>
                  <p className="text-gray-600">Персональный AI-консультант, который понимает контекст и дает релевантные финансовые советы</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 border-l-4 border-l-green-500 shadow-lg">
              <div className="flex items-start gap-4">
                <div className="bg-green-100 p-3 rounded-xl">
                  <BarChart3 className="h-8 w-8 text-green-600" />
                </div>
                <div>
                  <h3 className="text-xl mb-2">📊 Визуальная аналитика в реальном времени</h3>
                  <p className="text-gray-600">Интерактивные графики и дашборды с мгновенным обновлением данных</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 border-l-4 border-l-orange-500 shadow-lg">
              <div className="flex items-start gap-4">
                <div className="bg-orange-100 p-3 rounded-xl">
                  <Target className="h-8 w-8 text-orange-600" />
                </div>
                <div>
                  <h3 className="text-xl mb-2">🎯 Автоматические рекомендации и цели</h3>
                  <p className="text-gray-600">Умная система постановки финансовых целей с персонализированными стратегиями достижения</p>
                </div>
              </div>
            </Card>

            {/* Device support */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6">
              <h3 className="text-lg mb-4 text-center">Поддержка всех устройств</h3>
              <div className="flex justify-center gap-8">
                <div className="text-center">
                  <div className="bg-white w-12 h-12 rounded-xl flex items-center justify-center mb-2 shadow-sm">
                    <Smartphone className="h-6 w-6 text-blue-600" />
                  </div>
                  <span className="text-sm text-gray-600">Мобильное</span>
                </div>
                <div className="text-center">
                  <div className="bg-white w-12 h-12 rounded-xl flex items-center justify-center mb-2 shadow-sm">
                    <Tablet className="h-6 w-6 text-purple-600" />
                  </div>
                  <span className="text-sm text-gray-600">Планшет</span>
                </div>
                <div className="text-center">
                  <div className="bg-white w-12 h-12 rounded-xl flex items-center justify-center mb-2 shadow-sm">
                    <Monitor className="h-6 w-6 text-green-600" />
                  </div>
                  <span className="text-sm text-gray-600">Десктоп</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom pricing */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center gap-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl px-8 py-4 shadow-lg">
            <div className="text-2xl">💎</div>
            <div>
              <div className="text-xl">6,000 сум/месяц</div>
              <div className="text-sm opacity-80">за премиум-функции</div>
            </div>
            <div className="text-2xl">🚀</div>
          </div>
        </div>
      </div>
    </div>
  );
}