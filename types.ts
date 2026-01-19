
export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export enum NavItem {
  Dashboard = '대시보드',
  CampusMap = '캠퍼스 맵',
  CourseInfo = '학사 정보',
  AITutor = 'AI 튜터',
  CareerHelper = '취업 지원',
  Notifications = '알림',
  HelpCenter = '고객센터',
  Settings = '설정'
}
