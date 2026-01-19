
import React, { useRef, useEffect, useState } from 'react';

interface DashboardProps {
  onSelectQuery: (query: string) => void;
  language: 'KO' | 'EN';
  mode: 'top' | 'bottom';
}

const Dashboard: React.FC<DashboardProps> = ({ language, onSelectQuery, mode }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const currentScrollPos = useRef<number>(0);
  const containerBorderStyle = 'border-gray-200';
  
  const t = {
    KO: {
      welcomeTitle: "반가워요, 김제주 학생님",
      welcomeSub: "",
      desc: "학교생활이 더 쉬워지도록 필요한 정보와 도움을 함께해드릴게요.",
      questions: [
        { 
          title: "제주 역사 학습", 
          desc: "중간고사 대비 핵심 요약 노트를 확인하세요.", 
          query: "제주 역사 학습 중간고사 핵심 요약해줘",
          color: "from-blue-50/50 via-white to-white",
          iconColor: "text-blue-500",
          icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18 18.247 18.477 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
        },
        { 
          title: "인턴십 조회", 
          desc: "제주 주요 호텔 실습 공고를 실시간으로 확인하세요.", 
          query: "제주관광대학교 학생들을 위한 최신 호텔 인턴십 공고 알려줘",
          color: "from-purple-50/50 via-white to-white",
          iconColor: "text-purple-500",
          icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
        },
        { 
          title: "캠퍼스 맵", 
          desc: "강의실 위치와 셔틀버스 실시간 정보를 제공합니다.", 
          query: "오늘 셔틀버스 시간표랑 도서관 위치 알려줘",
          color: "from-teal-50/50 via-white to-white",
          iconColor: "text-teal-500",
          icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
        },
        { 
          title: "학사 일정", 
          desc: "이번 학기 중요한 학사 일정을 놓치지 마세요.", 
          query: "이번 달 주요 학사 일정 리스트업 해줘",
          color: "from-orange-50/50 via-white to-white",
          iconColor: "text-orange-500",
          icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
        }
      ]
    },
    EN: {
      welcomeTitle: "Hello, Kim Jeju",
      welcomeSub: "",
      desc: "I'll help you with all the information and support you need for school life.",
      questions: [
        { 
          title: "History Study", 
          desc: "Get summary notes for your midterm exams.", 
          query: "Summarize the key points for the Jeju history midterm.",
          color: "from-blue-50/50 via-white to-white",
          iconColor: "text-blue-500",
          icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18 18.247 18.477 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
        },
        { 
          title: "Internships", 
          desc: "Check real-time openings at major hotels.", 
          query: "Show me current hotel internship openings for students.",
          color: "from-purple-50/50 via-white to-white",
          iconColor: "text-purple-500",
          icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
        },
        { 
          title: "Campus Map", 
          desc: "Classroom locations and real-time shuttle info.", 
          query: "Show me the shuttle schedule and library location.",
          color: "from-teal-50/50 via-white to-white",
          iconColor: "text-teal-500",
          icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
        },
        { 
          title: "Calendar", 
          desc: "Stay on top of important academic dates.", 
          query: "List the major academic events for this month.",
          color: "from-orange-50/50 via-white to-white",
          iconColor: "text-orange-500",
          icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
        }
      ]
    }
  }[language];

  const frequentQuestions = [...t.questions, ...t.questions, ...t.questions];
  const CARD_WIDTH = 240;
  const GAP = 24;
  const CARD_FULL_WIDTH = CARD_WIDTH + GAP;

  useEffect(() => {
    if (mode === 'bottom' && scrollRef.current) {
      const initialPos = CARD_FULL_WIDTH * t.questions.length;
      scrollRef.current.scrollLeft = initialPos;
      currentScrollPos.current = initialPos;
    }
  }, [mode, t.questions.length, CARD_FULL_WIDTH]);

  useEffect(() => {
    if (mode !== 'bottom') return;
    let animationFrameId: number;
    const scrollContainer = scrollRef.current;
    const roll = () => {
      if (!scrollContainer || isPaused) {
        animationFrameId = requestAnimationFrame(roll);
        return;
      }
      currentScrollPos.current += 0.4;
      scrollContainer.scrollLeft = currentScrollPos.current;
      const threshold = CARD_FULL_WIDTH * t.questions.length;
      if (currentScrollPos.current >= threshold * 2) {
        currentScrollPos.current -= threshold;
        scrollContainer.scrollLeft = currentScrollPos.current;
      }
      animationFrameId = requestAnimationFrame(roll);
    };
    animationFrameId = requestAnimationFrame(roll);
    return () => { if (animationFrameId) cancelAnimationFrame(animationFrameId); };
  }, [isPaused, mode, t.questions.length, CARD_FULL_WIDTH]);

  const handleManualScroll = () => {
    if (!scrollRef.current) return;
    currentScrollPos.current = scrollRef.current.scrollLeft;
    const { scrollLeft } = scrollRef.current;
    const threshold = CARD_FULL_WIDTH * t.questions.length;
    if (scrollLeft < threshold / 2) {
      const newPos = scrollLeft + threshold;
      scrollRef.current.scrollLeft = newPos;
      currentScrollPos.current = newPos;
    } else if (scrollLeft > threshold * 1.5) {
      const newPos = scrollLeft - threshold;
      scrollRef.current.scrollLeft = newPos;
      currentScrollPos.current = newPos;
    }
  };

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const moveAmount = direction === 'left' ? -CARD_FULL_WIDTH : CARD_FULL_WIDTH;
      scrollRef.current.scrollBy({ left: moveAmount, behavior: 'smooth' });
    }
  };

  if (mode === 'top') {
    return (
      <div className="w-full max-w-[1000px] flex flex-col md:flex-row items-end justify-between gap-0 pb-0 mb-0 animate-in fade-in slide-in-from-top-4 duration-700 overflow-visible">
        <div className="flex flex-col items-start text-left gap-3 flex-1 pb-10">
          <h1 className="text-[32px] md:text-[38px] font-extrabold text-[#111827] tracking-tight leading-tight">
            {t.welcomeTitle}
          </h1>
          <p className="text-[16px] text-[#4B5563] font-bold max-w-[460px] leading-relaxed">
            {t.desc}
          </p>
        </div>
        
        <div className="hidden md:block flex-shrink-0 relative overflow-visible">
           <div className="w-[320px] h-[220px] flex items-end justify-end relative overflow-visible">
             <img 
               src="https://i.ibb.co/cX2SDJBC/image.png" 
               alt="Campus Visual" 
               className="h-full w-auto object-contain object-bottom pointer-events-none translate-y-[1px]"
               onError={(e) => {
                 (e.target as HTMLImageElement).src = "https://jeju-univ-frontend.vercel.app/logo.png";
               }}
             />
           </div>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="w-full relative px-12 pt-5 group animate-in fade-in slide-in-from-bottom-4 duration-1000"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <button 
        onClick={() => scroll('left')} 
        className={`absolute left-0 top-[50%] -translate-y-1/2 z-10 p-3 rounded-full bg-white shadow-lg text-gray-400 hover:text-[#B48CFF] border ${containerBorderStyle} opacity-0 group-hover:opacity-100 transition-opacity transition-none`}
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3"><path d="M15 19l-7-7 7-7"/></svg>
      </button>

      <div 
        ref={scrollRef} 
        onScroll={handleManualScroll} 
        className="flex space-x-6 overflow-x-auto pb-14 pt-6 hide-scrollbar flex-nowrap will-change-scroll"
        style={{
          maskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)',
          WebkitMaskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)'
        }}
      >
        {frequentQuestions.map((goal, idx) => (
          <div 
            key={idx} 
            onClick={() => onSelectQuery(goal.query)}
            className={`flex-none w-[240px] p-8 rounded-[32px] relative overflow-hidden bg-white border ${containerBorderStyle} shadow-[0_8px_25px_-5px_rgba(0,0,0,0.06)] cursor-pointer hover:border-[#B48CFF] hover:translate-y-[-8px] hover:shadow-[0_20px_40px_-10px_rgba(180,140,255,0.2)] active:scale-95 transition-all duration-300 ease-out`}
          >
            <div className={`absolute top-0 left-0 w-full h-full bg-gradient-to-br ${goal.color} opacity-40 blur-xl -z-0`}></div>
            <div className="relative z-10 flex flex-col h-full">
              <div className={`w-14 h-14 bg-white rounded-[22px] mb-8 flex items-center justify-center shadow-[0_4px_12px_rgba(0,0,0,0.05)] border ${containerBorderStyle} transition-none`}>
                <div className={goal.iconColor}>{goal.icon}</div>
              </div>
              <h4 className="font-bold text-[#111827] mb-3 text-[17px] tracking-tight">{goal.title}</h4>
              <p className="text-[13px] text-[#4B5563] font-medium leading-relaxed">{goal.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <button 
        onClick={() => scroll('right')} 
        className={`absolute right-0 top-[50%] -translate-y-1/2 z-10 p-3 rounded-full bg-white shadow-lg text-gray-400 hover:text-[#B48CFF] border ${containerBorderStyle} opacity-0 group-hover:opacity-100 transition-opacity transition-none`}
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3"><path d="M9 5l7 7-7 7"/></svg>
      </button>
    </div>
  );
};

export default Dashboard;
