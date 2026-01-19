
import React, { useState, useEffect, useRef } from 'react';
import { NavItem, Message } from '../types';

interface SidebarProps {
  activeTab: NavItem;
  setActiveTab: (tab: NavItem) => void;
  isOpen: boolean;
  toggleSidebar: () => void;
  messages: Message[];
  language: 'KO' | 'EN';
  setLanguage: (lang: 'KO' | 'EN') => void;
  onNewChat: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  activeTab, setActiveTab, isOpen, messages, 
  language, setLanguage, onNewChat 
}) => {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotificationMenu, setShowNotificationMenu] = useState(false);
  const [openHistoryIdx, setOpenHistoryIdx] = useState<number | null>(null);
  
  const profileMenuRef = useRef<HTMLDivElement>(null);
  const notificationMenuRef = useRef<HTMLDivElement>(null);
  const historyMenuRef = useRef<HTMLDivElement>(null);
  
  const userMessages = messages.filter(m => m.role === 'user');
  const containerBorderStyle = 'border-gray-200';

  const t = {
    KO: {
      newChat: "새 대화 시작",
      recent: "최근 대화",
      notifications: "알림",
      langSetting: "언어 설정",
      profileInfo: "프로필 정보 변경",
      password: "비밀번호 변경",
      logout: "로그아웃",
      share: "공유",
      delete: "삭제",
      studentName: "김제주 학생",
      dept: "관광경영학부",
      notifItems: [
        { id: 1, text: "학사공지: 1학기 성적 확인 안내", time: "방금 전" },
        { id: 2, text: "셔틀버스: 노선 변경 공지사항", time: "2시간 전" },
        { id: 3, text: "도서관: 대출 도서 반납 예정일", time: "어제" }
      ]
    },
    EN: {
      newChat: "New Chat",
      recent: "Recent",
      notifications: "Notifications",
      langSetting: "Language",
      profileInfo: "Edit Profile",
      password: "Change Password",
      logout: "Logout",
      share: "Share",
      delete: "Delete",
      studentName: "Kim Jeju",
      dept: "Tourism Management",
      notifItems: [
        { id: 1, text: "Notice: Grades for 1st Semester", time: "Just now" },
        { id: 2, text: "Shuttle: Route update notice", time: "2h ago" },
        { id: 3, text: "Library: Book return reminder", time: "Yesterday" }
      ]
    }
  }[language];

  const dummyHistory = language === 'KO' ? [
    "이번 학기 성적 장학금 신청 기간",
    "오늘 도서관 셔틀버스 시간표",
    "관광경영학부 취업 상담 위치"
  ] : [
    "Scholarship application period",
    "Today's shuttle bus schedule",
    "Career consulting location"
  ];

  const historyItems = userMessages.length > 0 ? userMessages.slice(0, 8).map(m => m.content) : dummyHistory;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target as Node)) {
        setShowProfileMenu(false);
      }
      if (notificationMenuRef.current && !notificationMenuRef.current.contains(event.target as Node)) {
        setShowNotificationMenu(false);
      }
      if (historyMenuRef.current && !historyMenuRef.current.contains(event.target as Node)) {
        setOpenHistoryIdx(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const iconBaseClass = "w-6 h-6 text-[#9CA3AF] flex-shrink-0";
  const hoverBgClass = "hover:bg-black/[0.05] transition-none";
  const mainTextClass = "text-gray-600";
  const popupItemClass = "w-full flex items-center gap-3 px-4 py-3 text-[14px] font-medium text-gray-600 hover:bg-gray-50 transition-none";

  return (
    <aside className="h-full z-20 flex flex-col bg-transparent w-[280px]">
      {/* 브랜드 영역 */}
      <button 
        onClick={onNewChat}
        className="flex items-center px-6 py-8 mb-2 gap-3.5 select-none transition-all hover:opacity-80 active:scale-[0.98] text-left border-none bg-transparent outline-none cursor-pointer"
      >
        <img 
          src="https://jeju-univ-frontend.vercel.app/logo.png" 
          alt="Jeju Tourism Univ Logo" 
          className="w-16 h-16 object-contain flex-shrink-0 drop-shadow-sm" 
        />
        <div className="flex flex-col justify-center min-w-0">
          <span className="text-[17px] font-black text-[#1F2937] tracking-tighter leading-none mb-1.5 whitespace-nowrap">
            제주관광대학교
          </span>
          <span className="text-[12px] font-bold text-[#9CA3AF] tracking-tight whitespace-nowrap">
            AI 멘토 서비스
          </span>
        </div>
      </button>

      <div className="px-5 mb-6">
        <button 
          onClick={onNewChat}
          className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-[18px] font-bold text-[13.5px] border ${containerBorderStyle} active:scale-95 shadow-sm transition-none bg-white text-gray-600 hover:bg-gray-50`}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
          </svg>
          {t.newChat}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-2 scrollbar-hide">
        <div className="space-y-6">
          <h3 className="text-[13px] font-bold text-[#9CA3AF] px-4 tracking-tight uppercase">{t.recent}</h3>
          <div className="space-y-1">
            {historyItems.map((content, idx) => (
              <div key={idx} className="relative group px-1">
                <button className={`w-full text-left pl-3 pr-10 py-2.5 text-[14px] font-medium tracking-tighter text-[#6B7280] truncate ${hoverBgClass} hover:text-[#1F2937] rounded-[10px]`}>
                  {content}
                </button>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    setOpenHistoryIdx(openHistoryIdx === idx ? null : idx);
                  }}
                  className={`absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center rounded-lg text-gray-400 ${hoverBgClass} opacity-0 group-hover:opacity-100 ${openHistoryIdx === idx ? 'opacity-100 bg-black/[0.05]' : ''}`}
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
                  </svg>
                </button>
                {openHistoryIdx === idx && (
                  <div ref={historyMenuRef} className="absolute right-0 top-full mt-1 w-40 bg-white rounded-2xl shadow-xl border border-gray-100 z-[60] py-1 animate-in fade-in zoom-in-95 duration-200 overflow-hidden">
                     <button className={popupItemClass}>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" /></svg>
                        {t.share}
                     </button>
                     <button className={`${popupItemClass} text-rose-500 hover:bg-rose-50`}>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                        {t.delete}
                     </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-auto p-4 space-y-3 relative">
        <div className="flex items-center justify-between px-3 py-1">
          <div className="flex items-center gap-4">
             <svg className="w-6 h-6 text-[#9CA3AF]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9h18" /></svg>
             <span className="text-[14px] font-bold text-gray-600">{t.langSetting}</span>
          </div>
          <div 
            className="flex items-center gap-1.5 p-1 rounded-xl border border-transparent"
            style={{ backgroundColor: 'rgb(228, 235, 247)' }}
          >
            <button 
              onClick={() => setLanguage('KO')}
              className={`text-[11px] font-black px-3 py-1.5 rounded-lg transition-all ${language === 'KO' ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
            >
              KO
            </button>
            <button 
              onClick={() => setLanguage('EN')}
              className={`text-[11px] font-black px-3 py-1.5 rounded-lg transition-all ${language === 'EN' ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
            >
              EN
            </button>
          </div>
        </div>

        <div className="relative" ref={notificationMenuRef}>
          <button 
            onClick={() => setShowNotificationMenu(!showNotificationMenu)}
            className={`w-full flex items-center gap-4 p-3 rounded-2xl group ${hoverBgClass} active:scale-95 transition-none`}
          >
            <div className="relative">
              <svg className={iconBaseClass} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </div>
            <span className={`text-[14px] font-bold ${mainTextClass}`}>{t.notifications}</span>
            {/* 알림 건수 우측 표시 */}
            <span className="ml-auto bg-rose-500 text-white text-[10px] font-black px-1.5 py-0.5 rounded-full min-w-[18px] text-center shadow-sm">
              {t.notifItems.length}
            </span>
          </button>

          {showNotificationMenu && (
            <div className={`absolute bottom-full left-0 mb-2 w-full bg-white rounded-2xl shadow-2xl border ${containerBorderStyle} py-2 animate-in fade-in zoom-in-95 duration-200 z-50 overflow-hidden`}>
              {t.notifItems.map((item) => (
                <button key={item.id} className="w-full text-left px-4 py-3 hover:bg-gray-50 transition-none border-b last:border-0 border-gray-100">
                  <div className="flex items-start">
                    <div className="flex-1 min-w-0">
                      <p className="text-[13px] font-bold text-gray-700 leading-snug truncate">{item.text}</p>
                      <span className="text-[11px] text-gray-400">{item.time}</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="h-px bg-gray-200 my-1 mx-2"></div>

        <div className="relative" ref={profileMenuRef}>
          <div className={`w-full flex items-center gap-4 p-3 rounded-2xl group ${hoverBgClass} transition-none`}>
            <div className="relative flex-shrink-0">
              <img 
                src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=150&h=150&auto=format&fit=crop" 
                alt="Profile" 
                className="w-10 h-10 rounded-xl object-cover border border-white shadow-sm" 
              />
              <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full"></div>
            </div>
            <div className="flex-1 min-w-0 flex items-center justify-between">
              <div className="flex flex-col items-start min-w-0">
                <span className={`text-[14px] font-bold ${mainTextClass} truncate`}>{t.studentName}</span>
                <span className="text-[13px] text-gray-500 font-bold truncate tracking-tight">{t.dept}</span>
              </div>
              <button 
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className={`text-gray-400 ${hoverBgClass} p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-none`}
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
                </svg>
              </button>
            </div>
          </div>

          {showProfileMenu && (
            <div className={`absolute bottom-full left-0 mb-2 w-full bg-white rounded-2xl shadow-2xl border ${containerBorderStyle} py-2 animate-in fade-in zoom-in-95 duration-200 z-50 overflow-hidden`}>
              <button className={popupItemClass}>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                {t.profileInfo}
              </button>
              <button className={popupItemClass}>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                {t.password}
              </button>
              <div className="h-px bg-gray-200 my-1 mx-2"></div>
              <button className={`${popupItemClass} text-rose-500 hover:bg-rose-50`}>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
                {t.logout}
              </button>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
