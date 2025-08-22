import React from 'react';
import { TrendingUp, DollarSign, Search, BarChart3, PieChart, Bell } from 'lucide-react';
import { Badge } from '../ui/badge';
import { Card } from '../ui/card';
import { PieChart as RechartsPieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

export default function SlideOne() {
  // Data for the pie chart
  const expenseData = [
    { name: 'Продукты', value: 35, color: '#3B82F6' },
    { name: 'Транспорт', value: 20, color: '#10B981' },
    { name: 'Развлечения', value: 15, color: '#F59E0B' },
    { name: 'Коммунальные', value: 18, color: '#EF4444' },
    { name: 'Прочее', value: 12, color: '#8B5CF6' }
  ];

  return (
    <div className="h-full p-8 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 text-6xl">📊</div>
        <div className="absolute top-40 right-32 text-4xl">💰</div>
        <div className="absolute bottom-40 left-40 text-5xl">📈</div>
        <div className="absolute bottom-20 right-20 text-3xl">💳</div>
      </div>

      <div className="max-w-7xl mx-auto h-full flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-start mb-12">
          <div>
            <h1 className="text-4xl mb-4">📈 ЭТАП 1: Фундамент - Оптимизация мониторинга</h1>
          </div>
          <Badge className="bg-blue-600 text-white px-4 py-2 text-lg">
            Месяцы 1-3
          </Badge>
        </div>

        {/* Main content */}
        <div className="flex-1 flex gap-12">
          {/* Left side - Phone mockup */}
          <div className="w-3/5 flex justify-center items-center">
            <div className="relative">
              {/* Phone frame */}
              <div className="w-80 h-[600px] bg-gray-900 rounded-[3rem] p-2 shadow-2xl">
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
                  
                  {/* App content */}
                  <div className="p-6">
                    <h3 className="text-xl mb-6">Финансовый мониторинг</h3>
                    
                    {/* Balance card */}
                    <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-6 text-white mb-6">
                      <p className="text-sm opacity-80">Общий баланс</p>
                      <p className="text-2xl mt-1">₽ 125,430</p>
                      <div className="flex justify-between mt-4 text-sm">
                        <span>+2.4% за месяц</span>
                        <span>↗️</span>
                      </div>
                    </div>
                    
                    {/* Pie chart */}
                    <div className="bg-gray-50 rounded-xl p-4 mb-4">
                      <h4 className="text-sm mb-3">Структура расходов</h4>
                      <div className="h-32 flex items-center justify-center">
                        <ResponsiveContainer width="100%" height="100%">
                          <RechartsPieChart>
                            <Pie
                              data={expenseData}
                              cx="50%"
                              cy="50%"
                              innerRadius={20}
                              outerRadius={50}
                              paddingAngle={2}
                              dataKey="value"
                            >
                              {expenseData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                              ))}
                            </Pie>
                          </RechartsPieChart>
                        </ResponsiveContainer>
                      </div>
                      {/* Legend */}
                      <div className="flex flex-wrap gap-2 mt-2">
                        {expenseData.map((entry, index) => (
                          <div key={index} className="flex items-center gap-1">
                            <div 
                              className="w-2 h-2 rounded-full" 
                              style={{ backgroundColor: entry.color }}
                            ></div>
                            <span className="text-xs text-gray-600">{entry.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    {/* Recent transactions */}
                    <div className="space-y-3">
                      <h4 className="text-sm">Последние операции</h4>
                      {[
                        { name: 'Продукты', amount: '-1,250₽', icon: '🛒' },
                        { name: 'Зарплата', amount: '+65,000₽', icon: '💰' },
                        { name: 'Кафе', amount: '-450₽', icon: '☕' }
                      ].map((tx, i) => (
                        <div key={i} className="flex justify-between items-center">
                          <div className="flex items-center gap-3">
                            <span className="text-lg">{tx.icon}</span>
                            <span className="text-sm">{tx.name}</span>
                          </div>
                          <span className={`text-sm ${tx.amount.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                            {tx.amount}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - Feature cards */}
          <div className="w-2/5 flex flex-col gap-6">
            {/* Smart expense monitoring */}
            <Card className="p-6 border-l-4 border-l-blue-500 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-start gap-4">
                <div className="bg-blue-100 p-3 rounded-xl">
                  <TrendingUp className="h-8 w-8 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl mb-2">💹 Умный мониторинг расходов</h3>
                  <p className="text-gray-600 mb-4">Автоматическая категоризация трат и отслеживание паттернов расходов в реальном времени</p>
                  <div className="flex gap-2">
                    <BarChart3 className="h-5 w-5 text-blue-500" />
                    <PieChart className="h-5 w-5 text-green-500" />
                    <TrendingUp className="h-5 w-5 text-purple-500" />
                  </div>
                </div>
              </div>
            </Card>

            {/* Income analysis */}
            <Card className="p-6 border-l-4 border-l-green-500 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-start gap-4">
                <div className="bg-green-100 p-3 rounded-xl">
                  <DollarSign className="h-8 w-8 text-green-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl mb-2">💰 Анализ доходов</h3>
                  <p className="text-gray-600 mb-4">Отслеживание всех источников дохода с прогнозами и трендами</p>
                  <div className="bg-green-50 rounded-lg p-3">
                    <div className="flex justify-between text-sm">
                      <span>Рост за месяц</span>
                      <span className="text-green-600">+12.5%</span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Basic insights */}
            <Card className="p-6 border-l-4 border-l-purple-500 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-start gap-4">
                <div className="bg-purple-100 p-3 rounded-xl">
                  <Search className="h-8 w-8 text-purple-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl mb-2">🔍 Базовые финансовые инсайты</h3>
                  <p className="text-gray-600 mb-4">Уведомления о необычных тратах и рекомендации по оптимизации</p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm bg-yellow-50 p-2 rounded">
                      <Bell className="h-4 w-4 text-yellow-600" />
                      <span>Большая трата в категории "Развлечения"</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm bg-blue-50 p-2 rounded">
                      <Bell className="h-4 w-4 text-blue-600" />
                      <span>Рекомендация: сократить расходы на 15%</span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}