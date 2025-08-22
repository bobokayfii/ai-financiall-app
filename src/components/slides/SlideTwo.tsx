import React from "react";
import {
  Brain,
  Sparkles,
  Users,
  Scale,
  Target,
  Zap,
} from "lucide-react";
import { Badge } from "../ui/badge";
import { Card } from "../ui/card";

export default function SlideTwo() {
  return (
    <div className="h-250 p-8 relative overflow-hidden bg-gradient-to-br from-slate-900 to-blue-900">
      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-blue-400 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto h-full flex flex-col text-white relative z-10">
        {/* Header */}
        <div className="flex justify-between items-start mb-12">
          <div>
            <h1 className="text-4xl mb-4">
              🤖 ЭТАП 2: Интеллект - Внедрение AI-анализа
            </h1>
          </div>
          <Badge className="bg-purple-600 text-white px-4 py-2 text-lg">
            Месяцы 4-7
          </Badge>
        </div>

        {/* Main content */}
        <div className="flex-1 flex items-center justify-center relative">
          {/* Central AI Brain */}
          <div className="relative">
            {/* Brain container */}
            <div className="w-80 h-80 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full flex items-center justify-center shadow-2xl">
              <div className="w-64 h-64 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center relative overflow-hidden">
                {/* Neural network pattern */}
                <div className="absolute inset-0">
                  {[...Array(8)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-full h-0.5 bg-white opacity-20 animate-pulse"
                      style={{
                        top: `${12.5 * (i + 1)}%`,
                        transform: `rotate(${i * 22.5}deg)`,
                        transformOrigin: "center",
                        animationDelay: `${i * 0.2}s`,
                      }}
                    />
                  ))}
                </div>

                {/* Central brain icon */}
                <Brain className="h-24 w-24 text-white z-10" />

                {/* Glowing nodes */}
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-3 h-3 bg-yellow-400 rounded-full animate-ping"
                    style={{
                      left: `${20 + Math.cos((i * 60 * Math.PI) / 180) * 80}%`,
                      top: `${20 + Math.sin((i * 60 * Math.PI) / 180) * 80}%`,
                      animationDelay: `${i * 0.3}s`,
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Connection lines and modules */}
            {/* Top Left - Predictive Analysis */}
            <div className="absolute -top-20 -left-60">
              <div className="w-px h-32 bg-gradient-to-b from-transparent to-purple-400 absolute left-32 top-0" />
              <div className="w-32 h-px bg-gradient-to-r from-purple-400 to-transparent absolute top-32 left-0" />
              <Card className="w-64 bg-purple-800 border-purple-600 text-white px-[20px] py-[20px] mx-[-50px] my-[0px] ">
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-purple-600 p-2 rounded-lg">
                    <Sparkles className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg">
                    🔮 Прогнозный анализ
                  </h3>
                </div>
                <p className="text-sm text-purple-200">
                  Предсказание финансовых трендов и рисков на
                  основе исторических данных
                </p>
              </Card>
            </div>

            {/* Top Right - Behavioral Analysis */}
            <div className="absolute -top-20 -right-60">
              <div className="w-px h-32 bg-gradient-to-b from-transparent to-blue-400 absolute right-32 top-0" />
              <div className="w-32 h-px bg-gradient-to-l from-blue-400 to-transparent absolute top-32 right-0" />
              <Card className="w-64 p-6 bg-blue-800 border-blue-600 text-white px-[20px] py-[21px] mx-[-50px] my-[0px]">
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-blue-600 p-2 rounded-lg">
                    <Users className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg">
                    🧠 Поведенческий анализ
                  </h3>
                </div>
                <p className="text-sm text-blue-200">
                  Изучение паттернов потребительского поведения
                  для персонализации
                </p>
              </Card>
            </div>

            {/* Bottom Left - Comparative Analysis */}
            <div className="absolute -bottom-20 -left-60">
              <div className="w-px h-32 bg-gradient-to-t from-transparent to-green-400 absolute left-32 bottom-0" />
              <div className="w-32 h-px bg-gradient-to-r from-green-400 to-transparent absolute bottom-32 left-0" />
              <Card className="w-64 p-6 bg-green-800 border-green-600 text-white px-[20px] py-[21px] mx-[-50px] my-[0px]">
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-green-600 p-2 rounded-lg">
                    <Scale className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg">
                    ⚖️ Сравнительный анализ
                  </h3>
                </div>
                <p className="text-sm text-green-200">
                  Сопоставление с рыночными показателями и
                  рекомендации
                </p>
              </Card>
            </div>

            {/* Bottom Right - Smart Budgeting */}
            <div className="absolute -bottom-20 -right-60">
              <div className="w-px h-32 bg-gradient-to-t from-transparent to-orange-400 absolute right-32 bottom-0" />
              <div className="w-32 h-px bg-gradient-to-l from-orange-400 to-transparent absolute bottom-32 right-0" />
              <Card className="w-64 p-6 bg-orange-800 border-orange-600 text-white px-[20px] py-[21px] mx-[-50px] my-[0px]">
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-orange-600 p-2 rounded-lg">
                    <Target className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg">
                    📊 Умное бюджетирование
                  </h3>
                </div>
                <p className="text-sm text-orange-200">
                  Автоматическое планирование бюджета с учетом
                  целей и приоритетов
                </p>
              </Card>
            </div>

            {/* Data flow indicators */}
            <div className="absolute inset-0 pointer-events-none">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-2 h-2 bg-yellow-400 rounded-full animate-bounce"
                  style={{
                    left: `${50 + Math.cos((i * 90 * Math.PI) / 180) * 25}%`,
                    top: `${50 + Math.sin((i * 90 * Math.PI) / 180) * 25}%`,
                    animationDelay: `${i * 0.5}s`,
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Bottom feature highlight */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-3 bg-white/10 rounded-full px-6 py-3 backdrop-blur-sm">
            <Zap className="h-5 w-5 text-yellow-400" />
            <span className="text-lg">
              Машинное обучение анализирует 1000+ параметров в
              реальном времени
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}