
import React, { useState, useRef, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import ChatInterface from './components/ChatInterface';
import AgreementScreen from './components/AgreementScreen';
import LoginScreen from './components/LoginScreen';
import { NavItem, Message } from './types';
import { GoogleGenAI } from '@google/genai';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<NavItem>(NavItem.AITutor);
  const [messages, setMessages] = useState<Message[]>([]);
  const [language, setLanguage] = useState<'KO' | 'EN'>('KO');
  const [isLoading, setIsLoading] = useState(false);
  
  // 인증 및 동의 단계 관리
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null);
  const [hasAgreed, setHasAgreed] = useState<boolean | null>(null);
  
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.classList.remove('dark');
    
    // 로컬 스토리지 확인
    const logged = localStorage.getItem('j-tourism-logged') === 'true';
    const agreed = localStorage.getItem('j-tourism-agreed') === 'true';
    
    setIsLoggedIn(logged);
    setHasAgreed(agreed);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleLoginComplete = () => {
    localStorage.setItem('j-tourism-logged', 'true');
    setIsLoggedIn(true);
  };

  const handleAgreementComplete = () => {
    localStorage.setItem('j-tourism-agreed', 'true');
    setHasAgreed(true);
  };

  const handleSendMessage = async (content: string) => {
    if (!content.trim()) return;

    const userMsgId = Date.now().toString();
    const userMsg: Message = {
      id: userMsgId,
      role: 'user',
      content,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMsg]);
    setIsLoading(true);

    const aiMsgId = (Date.now() + 1).toString();
    const aiMsg: Message = {
      id: aiMsgId,
      role: 'assistant',
      content: '',
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, aiMsg]);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const streamResponse = await ai.models.generateContentStream({
        model: 'gemini-3-flash-preview',
        contents: content,
        config: {
          systemInstruction: language === 'KO' 
            ? `당신은 제주관광대학교(Jeju Tourism University) 학생들을 위한 전문적이고 친절한 AI 비서입니다. 모든 답변은 한국어로 하며, 따뜻하고 정중한 톤을 유지하세요.`
            : `You are a professional and friendly AI assistant for students at Jeju Tourism University. Please answer in English with a warm and polite tone.`,
          temperature: 0.7,
        }
      });

      for await (const chunk of streamResponse) {
        const text = chunk.text;
        if (text) {
          setMessages(prev => prev.map(m => 
            m.id === aiMsgId ? { ...m, content: m.content + text } : m
          ));
        }
      }
    } catch (error) {
      console.error("Gemini API Error:", error);
      setMessages(prev => prev.map(m => 
        m.id === aiMsgId ? { ...m, content: language === 'KO' ? "네트워크 오류가 발생했습니다. 잠시 후 다시 시도해주세요." : "Network error. Please try again later." } : m
      ));
    } finally {
      setIsLoading(false);
    }
  };

  const handleNewChat = () => {
    setMessages([]);
  };

  // 로딩 단계 (null인 경우)
  if (isLoggedIn === null || hasAgreed === null) return null;

  // 1단계: 로그인
  if (!isLoggedIn) {
    return <LoginScreen onLogin={handleLoginComplete} language={language} />;
  }

  // 2단계: 약관 동의
  if (!hasAgreed) {
    return <AgreementScreen onAgree={handleAgreementComplete} language={language} />;
  }

  // 3단계: 메인 서비스
  const containerBorderStyle = 'border-gray-200';
  const isChatMode = messages.length > 0;

  return (
    <div className="light">
      <div className={`flex h-screen w-full p-4 overflow-hidden relative bg-transparent`}>
        
        <Sidebar 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
          isOpen={true}
          toggleSidebar={() => {}}
          messages={messages}
          language={language}
          setLanguage={setLanguage}
          onNewChat={handleNewChat}
        />

        <main className="flex-1 flex flex-col ml-4 relative z-10 overflow-hidden">
          <div 
            className={`flex-1 flex flex-col rounded-[48px] overflow-hidden relative border ${containerBorderStyle} bg-white/90 backdrop-blur-md`}
          >
            {/* 채팅 메시지 리스트 영역 */}
            <div 
              ref={scrollRef}
              className={`px-4 md:px-8 scroll-smooth hide-scrollbar flex flex-col transition-none ${
                isChatMode ? 'flex-1 pt-12 pb-32 overflow-y-auto' : 'h-0 opacity-0 pointer-events-none'
              }`}
              style={isChatMode ? {
                maskImage: 'linear-gradient(to bottom, black 85%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(to bottom, black 85%, transparent 100%)'
              } : {}}
            >
              <div className="max-w-[1000px] mx-auto w-full flex flex-col gap-10">
                {messages.map((msg) => (
                  <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    {msg.role === 'user' ? (
                      <div className="max-w-[85%] px-6 py-3.5 rounded-[24px] text-[15px] font-bold leading-relaxed shadow-sm bg-[#F3F4F6] text-[#1F2937] border border-gray-100/50 rounded-br-none">
                        {msg.content}
                      </div>
                    ) : (
                      <div className="w-full">
                        <div className="text-[16px] text-[#1F2937] font-bold leading-[1.8] pl-2 border-l-2 border-purple-100 whitespace-pre-wrap">
                          {msg.content}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
                
                {isLoading && messages[messages.length - 1]?.content === '' && (
                  <div className="flex justify-start pl-2">
                    <div className="flex gap-2 items-center py-8">
                       <div className="w-2.5 h-2.5 bg-[#6E7FE6] rounded-full animate-pulse"></div>
                       <div className="w-2.5 h-2.5 bg-[#6E7FE6] rounded-full animate-pulse [animation-delay:0.2s]"></div>
                       <div className="w-2.5 h-2.5 bg-[#6E7FE6] rounded-full animate-pulse [animation-delay:0.4s]"></div>
                    </div>
                  </div>
                )}
                <div className="h-20 w-full flex-shrink-0"></div>
              </div>
            </div>

            {/* 환영 인사 섹션 */}
            <div className={`flex flex-col items-center justify-end px-10 transition-none ${
              isChatMode ? 'h-0 opacity-0 pointer-events-none' : 'flex-1'
            }`}>
              <Dashboard language={language} onSelectQuery={handleSendMessage} mode="top" />
            </div>

            {/* 질문 입력 인터페이스 */}
            <div className={`w-full px-4 md:px-8 relative z-20 flex justify-center transition-none ${
              isChatMode ? 'pb-8 pt-2 flex-shrink-0' : 'pt-0 pb-14 flex-shrink-0'
            }`}>
              <div className="w-full max-w-[1000px]">
                <ChatInterface 
                  onSendMessage={handleSendMessage} 
                  messages={messages} 
                  language={language}
                  isLoading={isLoading} 
                />
              </div>
            </div>

            {/* 추천 질문 영역 */}
            <div className={`flex flex-col items-center justify-start px-10 overflow-hidden transition-none ${
              isChatMode ? 'h-0 opacity-0 pointer-events-none' : 'flex-1 pb-24'
            }`}>
              <Dashboard language={language} onSelectQuery={handleSendMessage} mode="bottom" />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
