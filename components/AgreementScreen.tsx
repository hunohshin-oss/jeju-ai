
import React, { useState } from 'react';

interface AgreementScreenProps {
  onAgree: () => void;
  language: 'KO' | 'EN';
}

const AgreementScreen: React.FC<AgreementScreenProps> = ({ onAgree, language }) => {
  const [agreements, setAgreements] = useState({
    terms: false,
    privacy: false,
    marketing: false
  });

  const allRequiredChecked = agreements.terms && agreements.privacy;

  const t = {
    KO: {
      title: "서비스 이용 동의",
      subtitle: "제주관광대학교 AI 컨넥트 시작을 위해 약관에 동의해주세요.",
      allAgree: "전체 동의하기",
      termsLabel: "(필수) 서비스 이용약관 동의",
      privacyLabel: "(필수) 개인정보 수집 및 이용 동의",
      marketingLabel: "(선택) 마케팅 정보 수신 동의",
      btnStart: "시작하기",
      termsContent: "제주관광대학교 AI 컨넥트 서비스 이용을 위한 기본 약관입니다. 본 서비스는 인공지능 기술을 활용하여 학사 정보 및 학습 지원을 제공하며, 사용자의 질문 데이터를 서비스 품질 향상을 위해 익명화하여 활용할 수 있습니다.",
      privacyContent: "회사는 서비스 제공을 위해 최소한의 개인정보를 수집합니다. 수집 항목: 학번, 이름, 학과 등 서비스 이용에 필요한 정보. 보유 기간: 서비스 이용 기간 및 법정 보관 기간까지."
    },
    EN: {
      title: "Agreement of Service",
      subtitle: "Please agree to the terms to start Jeju Tourism Univ AI Connect.",
      allAgree: "Agree to all",
      termsLabel: "(Required) Terms of Service",
      privacyLabel: "(Required) Privacy Policy",
      marketingLabel: "(Optional) Receive Marketing Info",
      btnStart: "Start Now",
      termsContent: "Standard terms for using the AI Connect service. This service utilizes AI technology to provide academic and learning support. Anonymous question data may be used to improve service quality.",
      privacyContent: "We collect minimal personal data: student ID, name, department. Retained for the duration of service use and as required by law."
    }
  }[language];

  const toggleAll = () => {
    const nextValue = !allRequiredChecked || !agreements.marketing;
    setAgreements({
      terms: nextValue,
      privacy: nextValue,
      marketing: nextValue
    });
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-transparent overflow-hidden">
      <div className="w-[480px] h-[720px] bg-white/90 backdrop-blur-2xl rounded-[40px] border border-gray-200 p-10 shadow-none flex flex-col transition-none">
        
        <div className="flex flex-col items-center text-center mb-10 flex-shrink-0">
          <img 
            src="https://jeju-univ-frontend.vercel.app/logo.png" 
            alt="Logo" 
            className="h-20 w-auto object-contain mb-6 drop-shadow-md"
          />
          <h2 className="text-[26px] font-black text-[#1F2937] mb-2 tracking-tighter">
            {t.title}
          </h2>
          <p className="text-[14px] text-[#6B7280] font-medium leading-relaxed px-4">
            {t.subtitle}
          </p>
        </div>

        <div className="flex-1 overflow-hidden flex flex-col">
          <div className="space-y-4 mb-auto">
            <button 
              onClick={toggleAll}
              className="w-full flex items-center gap-3 p-4 rounded-2xl bg-[#F9FAFB] hover:bg-[#F3F4F6] transition-none group text-left"
            >
              <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-none ${allRequiredChecked && agreements.marketing ? 'bg-[#6E7FE6] border-[#6E7FE6]' : 'border-gray-200 bg-white'}`}>
                <svg className={`w-4 h-4 text-white transition-none ${allRequiredChecked && agreements.marketing ? 'opacity-100' : 'opacity-0'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="4"><path d="M5 13l4 4L19 7"/></svg>
              </div>
              <span className="text-[15px] font-extrabold text-[#1F2937]">{t.allAgree}</span>
            </button>

            <div className="space-y-4 px-1">
              {[
                { id: 'terms', label: t.termsLabel, content: t.termsContent },
                { id: 'privacy', label: t.privacyLabel, content: t.privacyContent },
                { id: 'marketing', label: t.marketingLabel, content: '' }
              ].map((item) => (
                <div key={item.id} className="flex flex-col gap-2">
                  <div 
                    className="flex items-center gap-3 cursor-pointer"
                    onClick={() => setAgreements(prev => ({ ...prev, [item.id]: !prev[item.id as keyof typeof agreements] }))}
                  >
                    <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-none ${agreements[item.id as keyof typeof agreements] ? 'bg-[#6E7FE6] border-[#6E7FE6]' : 'border-gray-200'}`}>
                      <svg className={`w-3 h-3 text-white transition-none ${agreements[item.id as keyof typeof agreements] ? 'opacity-100' : 'opacity-0'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="4"><path d="M5 13l4 4L19 7"/></svg>
                    </div>
                    <span className={`text-[13.5px] font-bold ${item.id === 'marketing' ? 'text-gray-400' : 'text-gray-600'}`}>
                      {item.label}
                    </span>
                  </div>
                  {item.content && (
                    <div className="ml-8 p-3 bg-gray-50 rounded-xl text-[11px] text-gray-400 leading-normal max-h-[70px] overflow-y-auto transition-none scrollbar-hide">
                      {item.content}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <button 
          onClick={onAgree}
          disabled={!allRequiredChecked}
          className={`w-full py-5 rounded-2xl font-black text-[17px] transition-none flex items-center justify-center border-none outline-none shadow-none mt-6 flex-shrink-0 ${
            allRequiredChecked 
            ? 'bg-[#6E7FE6] text-white translate-y-0 opacity-100 active:scale-[0.98]' 
            : 'bg-gray-100 text-gray-400 cursor-not-allowed translate-y-0 opacity-60'
          }`}
          style={{ boxShadow: 'none' }}
        >
          {t.btnStart}
        </button>

      </div>
    </div>
  );
};

export default AgreementScreen;
