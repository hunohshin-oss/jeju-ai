
import React, { useState, useRef } from 'react';
import { Message } from '../types';

interface ChatInterfaceProps {
  onSendMessage: (content: string) => void;
  messages: Message[];
  language: 'KO' | 'EN';
  isLoading: boolean;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ onSendMessage, messages, language, isLoading }) => {
  const [input, setInput] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSend = () => {
    if (isLoading) return;
    const userPrompt = input.trim();
    if (!userPrompt && !selectedImage) return;
    
    setInput('');
    setSelectedImage(null);
    onSendMessage(userPrompt);
  };

  const handleClear = () => {
    setInput('');
  };

  const placeholderText = language === 'KO' ? "질문을 입력해주세요" : "Type your question here...";
  const isChatMode = messages.length > 0;
  const hasInput = input.trim().length > 0 || selectedImage !== null;

  // 툴팁 공통 스타일 클래스
  const tooltipBaseClass = "absolute -top-10 left-1/2 -translate-x-1/2 px-2.5 py-1.5 bg-[#1F2937] text-white text-[11px] font-bold rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-200 shadow-xl whitespace-nowrap z-50 transform group-hover:-translate-y-1";

  return (
    <div className="relative w-full max-w-[1000px]">
      {selectedImage && (
        <div className="absolute -top-24 left-6 z-20 group">
           <div className="relative p-1.5 bg-white rounded-2xl shadow-2xl border border-purple-100 animate-in fade-in slide-in-from-bottom-4 duration-300">
              <img src={selectedImage} alt="Selected" className="w-16 h-16 object-cover rounded-xl" />
              <button 
                onClick={() => setSelectedImage(null)}
                className="absolute -top-2 -right-2 bg-rose-500 text-white p-1 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-none"
              >
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12"/></svg>
              </button>
           </div>
        </div>
      )}

      <div className={`gradient-input-wrapper w-full h-[128px] ${isChatMode ? 'compact-shadow' : ''} ${isFocused && !isChatMode ? 'shadow-motion-active' : ''}`}>
        <div className={`inner-input-container w-full h-full flex flex-col pt-4 pb-8 px-6 overflow-visible`}>
           
           <div className="flex-1 w-full flex items-start gap-3 overflow-visible relative">
             <textarea
               value={input}
               onChange={(e) => setInput(e.target.value)}
               onFocus={() => setIsFocused(true)}
               onBlur={() => setIsFocused(false)}
               onKeyDown={(e) => {
                 if (e.key === 'Enter' && !e.shiftKey) {
                   e.preventDefault();
                   handleSend();
                 }
               }}
               placeholder={placeholderText}
               className="flex-1 h-full bg-transparent border-none focus:ring-0 outline-none text-[#1F2937] placeholder-[#9CA3AF] font-medium text-[16px] py-1 resize-none scrollbar-hide"
             />
             
             <div className={`flex-shrink-0 transition-all duration-300 transform ${input.length > 0 ? 'opacity-100 scale-100' : 'opacity-0 scale-50 pointer-events-none'}`}>
               <div className="relative group">
                 <button 
                   onClick={handleClear}
                   className="p-1 text-[#9CA3AF] hover:text-[#4B5563] transition-colors shadow-none border-none outline-none bg-transparent flex items-center justify-center focus:outline-none"
                   style={{ background: 'transparent', boxShadow: 'none' }}
                 >
                   <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                   </svg>
                 </button>
                 <div className={tooltipBaseClass}>
                    {language === 'KO' ? '전체 지우기' : 'Clear all'}
                    <div className="absolute top-full left-1/2 -translate-x-1/2 border-[5px] border-transparent border-t-[#1F2937]"></div>
                 </div>
               </div>
             </div>
           </div>

           <div className="flex items-center justify-between w-full mt-auto pt-2 overflow-visible">
             <div className="relative group">
               <button 
                 onClick={() => fileInputRef.current?.click()}
                 className="p-2 text-gray-400 hover:text-gray-600 rounded-xl flex-shrink-0 transition-none hover:bg-gray-50 bg-transparent border-none shadow-none"
               >
                 <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
                 </svg>
                 <input type="file" ref={fileInputRef} onChange={handleImageChange} className="hidden" accept="image/*" />
               </button>
               <div className={tooltipBaseClass}>
                 {language === 'KO' ? '파일 및 이미지 첨부' : 'Attach Files'}
                 <div className="absolute top-full left-1/2 -translate-x-1/2 border-[5px] border-transparent border-t-[#1F2937]"></div>
               </div>
             </div>

             <div className="flex items-center">
                <div className={`flex items-center transition-all duration-300 ease-out ${hasInput ? 'gap-3' : 'gap-0'} overflow-visible`}>
                  <div className="relative group">
                    <button className="p-2 text-gray-400 hover:text-gray-600 rounded-xl flex-shrink-0 transition-none hover:bg-gray-50 border-none shadow-none bg-transparent">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                      </svg>
                    </button>
                    <div className={tooltipBaseClass}>
                      {language === 'KO' ? '음성 입력' : 'Voice Input'}
                      <div className="absolute top-full left-1/2 -translate-x-1/2 border-[5px] border-transparent border-t-[#1F2937]"></div>
                    </div>
                  </div>

                  <div className={`transition-all duration-300 ease-out flex items-center ${hasInput ? 'w-10 opacity-100 translate-x-0' : 'w-0 opacity-0 translate-x-4 pointer-events-none'}`}>
                    <div className="relative group">
                      <button 
                        onClick={handleSend}
                        className="w-9 h-9 bg-[#6E7FE6] text-white rounded-[10px] flex items-center justify-center active:scale-90 disabled:opacity-40 transition-transform duration-200 shadow-none border-none"
                        disabled={isLoading}
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3">
                          <path d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </button>
                      <div className={tooltipBaseClass}>
                        {language === 'KO' ? '전송' : 'Send'}
                        <div className="absolute top-full left-1/2 -translate-x-1/2 border-[5px] border-transparent border-t-[#1F2937]"></div>
                      </div>
                    </div>
                  </div>
                </div>
             </div>
           </div>

        </div>
      </div>
    </div>
  );
};

export default ChatInterface;
