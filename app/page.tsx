'use client';

import { 
  Brain, 
  Target, 
  TrendingUp, 
  Zap, 
  Briefcase, 
  Shield, 
  Cpu, 
  Dumbbell, 
  PiggyBank, 
  Lightbulb 
} from 'lucide-react';
import { useState } from 'react';

// 강점 데이터 구조
const strengths = [
  {
    icon: Brain,
    title: '전략적 사고',
    description: '모든 상황을 효율성과 구조의 관점에서 분석',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Target,
    title: '높은 기준과 일관성',
    description: '철저한 책임감과 비논리적 요소 배격',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: TrendingUp,
    title: '거시적 관점',
    description: '인생 전체 구조를 고려한 최적화된 선택',
    color: 'from-green-500 to-emerald-500',
  },
  {
    icon: Zap,
    title: '압도적 실행력',
    description: 'AI 기술을 즉시 실무 개발에 적용하는 추진력',
    color: 'from-yellow-500 to-orange-500',
  },
  {
    icon: Briefcase,
    title: '실전 경영 감각',
    description: '월 매출 1500만 원 규모 식당 운영 경험의 비즈니스 노하우',
    color: 'from-red-500 to-rose-500',
  },
  {
    icon: Shield,
    title: '사명감 있는 공직 수행',
    description: '시민의 안전을 지키는 경찰관으로서의 투철한 책임감',
    color: 'from-indigo-500 to-blue-500',
  },
  {
    icon: Cpu,
    title: 'AI 기술 선도',
    description: '프롬프트 엔지니어링 및 AI 에이전트 활용 전문가',
    color: 'from-cyan-500 to-teal-500',
  },
  {
    icon: Dumbbell,
    title: '자기 관리와 절제',
    description: '웨이트 트레이닝을 통한 강인한 신체와 정신력',
    color: 'from-orange-500 to-red-500',
  },
  {
    icon: PiggyBank,
    title: '전략적 투자',
    description: '데이터 기반의 구조적인 자산 관리 및 투자 능력',
    color: 'from-emerald-500 to-green-500',
  },
  {
    icon: Lightbulb,
    title: '창의적 문제 해결',
    description: '실생활의 불편을 기술로 해결하는 기획력',
    color: 'from-pink-500 to-purple-500',
  },
];

export default function Home() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
      {/* 배경 그리드 효과 */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]" />
      
      <main className="relative">
        {/* 헤더 섹션 */}
        <section className="container mx-auto px-6 pt-20 pb-16 md:pt-32 md:pb-24">
          <div className="max-w-4xl mx-auto text-center space-y-6 animate-fade-in">
            <div className="inline-block">
              <span className="px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full text-sm font-semibold tracking-wider uppercase">
                ENTJ · Strategic Leader
              </span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-cyan-100 leading-tight">
              황보영만
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-300 font-light max-w-2xl mx-auto leading-relaxed">
              논리와 효율성으로 구조화된 세상을 설계하는 전략가
            </p>
            
            <div className="flex flex-wrap justify-center gap-4 pt-6">
              <div className="px-6 py-3 bg-slate-800/50 backdrop-blur-sm rounded-lg border border-slate-700/50">
                <span className="text-slate-400 text-sm">AI 기술 전문가</span>
              </div>
              <div className="px-6 py-3 bg-slate-800/50 backdrop-blur-sm rounded-lg border border-slate-700/50">
                <span className="text-slate-400 text-sm">경영자</span>
              </div>
              <div className="px-6 py-3 bg-slate-800/50 backdrop-blur-sm rounded-lg border border-slate-700/50">
                <span className="text-slate-400 text-sm">경찰관</span>
              </div>
            </div>
          </div>
        </section>

        {/* 강점 그리드 섹션 */}
        <section className="container mx-auto px-6 py-16">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
              핵심 역량
            </h2>
            <p className="text-slate-400 text-center mb-16 text-lg">
              10가지 전략적 강점으로 최적화된 성과 창출
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {strengths.map((strength, index) => {
                const Icon = strength.icon;
                return (
                  <div
                    key={index}
                    className="group relative"
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                  >
                    <div className={`
                      h-full p-6 rounded-2xl border transition-all duration-300
                      ${hoveredIndex === index 
                        ? 'bg-slate-800/80 border-slate-600 shadow-2xl shadow-blue-500/20 -translate-y-2' 
                        : 'bg-slate-800/40 border-slate-700/50 backdrop-blur-sm'
                      }
                    `}>
                      {/* 아이콘 */}
                      <div className={`
                        w-14 h-14 rounded-xl bg-gradient-to-br ${strength.color} 
                        flex items-center justify-center mb-4
                        transition-transform duration-300
                        ${hoveredIndex === index ? 'scale-110 rotate-3' : ''}
                      `}>
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                      
                      {/* 제목 */}
                      <h3 className="text-xl font-bold mb-3 text-white">
                        {strength.title}
                      </h3>
                      
                      {/* 설명 */}
                      <p className="text-slate-400 leading-relaxed">
                        {strength.description}
                      </p>
                      
                      {/* 호버 시 그라데이션 효과 */}
                      {hoveredIndex === index && (
                        <div className={`
                          absolute inset-0 rounded-2xl bg-gradient-to-br ${strength.color} 
                          opacity-5 pointer-events-none
                        `} />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 통계 섹션 */}
        <section className="container mx-auto px-6 py-16">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-blue-900/30 to-cyan-900/30 border border-blue-800/30 backdrop-blur-sm">
                <div className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400 mb-2">
                  1500만원
                </div>
                <div className="text-slate-400 font-medium">월 매출 규모</div>
              </div>
              
              <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-purple-900/30 to-pink-900/30 border border-purple-800/30 backdrop-blur-sm">
                <div className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-400 mb-2">
                  10+
                </div>
                <div className="text-slate-400 font-medium">핵심 역량</div>
              </div>
              
              <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-emerald-900/30 to-green-900/30 border border-emerald-800/30 backdrop-blur-sm">
                <div className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-green-400 mb-2">
                  100%
                </div>
                <div className="text-slate-400 font-medium">실행 집중도</div>
              </div>
            </div>
          </div>
        </section>

        {/* 푸터 */}
        <footer className="container mx-auto px-6 py-16 border-t border-slate-800/50">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-slate-800/80 to-slate-900/80 rounded-2xl border border-slate-700/50 backdrop-blur-sm">
              <div className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 animate-pulse" />
              <p className="text-lg md:text-xl font-medium text-slate-200">
                기술과 전략으로 인생을 최적화하는 설계자, 황보영만
              </p>
            </div>
            
            <p className="text-slate-500 text-sm">
              © 2025 Youngman Hwangbo. All rights reserved.
            </p>
          </div>
        </footer>
      </main>

      <style jsx global>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }
      `}</style>
    </div>
  );
}
