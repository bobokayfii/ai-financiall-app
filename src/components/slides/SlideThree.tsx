import React from "react";
import {
  GraduationCap,
  Home,
  Briefcase,
  Trophy,
  Target,
  Heart,
  Shield,
  Gem,
} from "lucide-react";
import { Badge } from "../ui/badge";
import { Card } from "../ui/card";

export default function SlideThree() {
  const personas = [
    {
      id: "start",
      title: '🎓 "Старт"',
      age: "17-25 лет",
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
      icon: GraduationCap,
      goals: [
        "Накопления на первые крупные покупки",
        "Изучение основ инвестирования",
        "Формирование финансовых привычек",
      ],
      products: [
        "Дебетовая карта с кэшбеком",
        "Мобильное приложение",
        "Образовательный контент",
      ],
      characteristics: [
        "Активные пользователи соцсетей",
        "Ценят простоту и удобство",
        "Склонны к импульсивным покупкам",
      ],
    },
    {
      id: "growth",
      title: '🏠 "Рост"',
      age: "25-35 лет",
      color: "from-green-500 to-green-600",
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
      icon: Home,
      goals: [
        "Покупка недвижимости",
        "Создание семейного бюджета",
        "Планирование детского образования",
      ],
      products: [
        "Ипотечные программы",
        "Семейные накопительные счета",
        "Страхование жизни",
      ],
      characteristics: [
        "Фокус на долгосрочном планировании",
        "Ценят экспертные советы",
        "Готовы к умеренным рискам",
      ],
    },
    {
      id: "stability",
      title: '💼 "Стабильность"',
      age: "35-50 лет",
      color: "from-purple-500 to-purple-600",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200",
      icon: Briefcase,
      goals: [
        "Максимизация доходности",
        "Планирование пенсии",
        "Диверсификация активов",
      ],
      products: [
        "Инвестиционные портфели",
        "Пенсионные программы",
        "Премиум обслуживание",
      ],
      characteristics: [
        "Высокий доход",
        "Консервативный подход к рискам",
        "Ценят персональный сервис",
      ],
    },
    {
      id: "wisdom",
      title: '🏆 "Мудрость"',
      age: "50+ лет",
      color: "from-yellow-500 to-orange-500",
      bgColor: "bg-yellow-50",
      borderColor: "border-yellow-200",
      icon: Trophy,
      goals: [
        "Сохранение капитала",
        "Передача наследства",
        "Пассивный доход",
      ],
      products: [
        "Консервативные инвестиции",
        "Трастовые услуги",
        "Наследственное планирование",
      ],
      characteristics: [
        "Большой опыт инвестирования",
        "Минимальные риски",
        "Долгосрочная перспектива",
      ],
    },
  ];

  return (
    <div className="h-full p-8 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden opacity-5">
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            className="absolute text-6xl"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              transform: `rotate(${Math.random() * 360}deg)`,
            }}
          >
            {
              ["👥", "📊", "💰", "🎯", "🏆"][
                Math.floor(Math.random() * 5)
              ]
            }
          </div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto h-full flex flex-col relative z-10">
        {/* Header */}
        <div className="flex justify-between items-start mb-12">
          <div>
            <h1 className="text-4xl mb-4">
              👥 ЭТАП 3: Персонализация - Клиентские сегменты и
              профили
            </h1>
            <p className="text-xl text-gray-600">
              Индивидуальный подход к каждому жизненному этапу
            </p>
          </div>
          <Badge className="bg-green-600 text-white px-4 py-2 text-lg">
            Месяцы 8-12
          </Badge>
        </div>

        {/* Personas grid */}
        <div className="flex-1 grid grid-cols-2 gap-8">
          {personas.map((persona, index) => {
            const IconComponent = persona.icon;
            return (
              <Card
                key={persona.id}
                className={`p-6 ${persona.bgColor} ${persona.borderColor} border-2 hover:shadow-xl transition-all duration-300 hover:scale-105`}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h2 className="text-2xl mb-2">
                      {persona.title}
                    </h2>
                    <div className="flex items-center gap-3">
                      <Badge
                        variant="secondary"
                        className="text-lg px-3 py-1"
                      >
                        {persona.age}
                      </Badge>
                      <div
                        className={`p-2 rounded-lg bg-gradient-to-r ${persona.color}`}
                      >
                        <IconComponent className="h-6 w-6 text-white" />
                      </div>
                    </div>
                  </div>
                  {/* Avatar placeholder */}
                  <div
                    className={`w-4 h-4 rounded-full bg-gradient-to-r ${persona.color} flex items-center justify-center text-white text-2xl`}
                  >
                    {persona.title.split(" ")[0]}
                  </div>
                </div>

                {/* Goals */}
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Target className="h-5 w-5 text-gray-600" />
                    <h3 className="text-lg">Ключевые цели</h3>
                  </div>
                  <ul className="space-y-2">
                    {persona.goals.map((goal, i) => (
                      <li
                        key={i}
                        className="text-sm text-gray-700 flex items-start gap-2"
                      >
                        <span className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 flex-shrink-0" />
                        {goal}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Products */}
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Shield className="h-5 w-5 text-gray-600" />
                    <h3 className="text-lg">
                      Основные продукты
                    </h3>
                  </div>
                  <ul className="space-y-2">
                    {persona.products.map((product, i) => (
                      <li
                        key={i}
                        className="text-sm text-gray-700 flex items-start gap-2"
                      >
                        <span className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 flex-shrink-0" />
                        {product}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Characteristics */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Gem className="h-5 w-5 text-gray-600" />
                    <h3 className="text-lg">Особенности</h3>
                  </div>
                  <ul className="space-y-2">
                    {persona.characteristics.map((char, i) => (
                      <li
                        key={i}
                        className="text-sm text-gray-700 flex items-start gap-2"
                      >
                        <span className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 flex-shrink-0" />
                        {char}
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Bottom stats */}
      </div>
    </div>
  );
}