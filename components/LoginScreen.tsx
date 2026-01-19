
import React, { useState } from 'react';

interface LoginScreenProps {
  onLogin: () => void;
  language: 'KO' | 'EN';
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin, language }) => {
  const [studentId, setStudentId] = useState('');
  const [password, setPassword] = useState('');

  const t = {
    KO: {
      title: "로그인",
      subtitle: "제주관광대학교 학생 인증이 필요합니다.",
      idLabel: "학번",
      idPlaceholder: "학번을 입력하세요",
      pwLabel: "비밀번호",
      pwPlaceholder: "비밀번호를 입력하세요",
      btnLogin: "로그인하기",
      footer: "계정 정보를 잊으셨나요? 학사지원처에 문의하세요."
    },
    EN: {
      title: "Login",
      subtitle: "Student authentication required.",
      idLabel: "Student ID",
      idPlaceholder: "Enter your ID",
      pwLabel: "Password",
      pwPlaceholder: "Enter your password",
      btnLogin: "Login",
      footer: "Forgot your info? Contact academic support."
    }
  }[language];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (studentId.trim() && password.trim()) {
      onLogin();
    }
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

        <form onSubmit={handleSubmit} className="flex-1 flex flex-col justify-start space-y-6">
          <div className="space-y-2">
            <label className="text-[13px] font-bold text-gray-500 ml-1">{t.idLabel}</label>
            <input 
              type="text" 
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              placeholder={t.idPlaceholder}
              className="w-full px-5 py-4 rounded-2xl border border-gray-200 bg-white focus:outline-none focus:border-[#6E7FE6] transition-none text-[15px] font-medium"
            />
          </div>
          <div className="space-y-2">
            <label className="text-[13px] font-bold text-gray-500 ml-1">{t.pwLabel}</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={t.pwPlaceholder}
              className="w-full px-5 py-4 rounded-2xl border border-gray-200 bg-white focus:outline-none focus:border-[#6E7FE6] transition-none text-[15px] font-medium"
            />
          </div>
          
          <div className="flex-1"></div>

          <button 
            type="submit"
            className="w-full py-5 rounded-2xl font-black text-[17px] bg-[#6E7FE6] text-white active:scale-[0.98] transition-none border-none outline-none shadow-none mt-auto"
            style={{ boxShadow: 'none' }}
          >
            {t.btnLogin}
          </button>
        </form>

        <p className="text-[12px] text-gray-400 text-center font-medium leading-relaxed mt-8 flex-shrink-0">
          {t.footer}
        </p>
      </div>
    </div>
  );
};

export default LoginScreen;
