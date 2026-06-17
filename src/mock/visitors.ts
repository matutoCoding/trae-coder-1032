import type { VisitorReservation, VisitorStatistics, ReservationStatus } from '@/types';

const grottoMap: Record<string, string> = {
  'g001': '莫高窟第17窟',
  'g002': '莫高窟第96窟',
  'g003': '云冈石窟第20窟',
  'g004': '龙门石窟卢舍那大佛龛',
  'g005': '麦积山石窟第13窟',
  'g006': '大足石刻宝顶山',
};

const statusMap: Record<ReservationStatus, string> = {
  pending: '待审核',
  approved: '已通过',
  rejected: '已拒绝',
  cancelled: '已取消',
  completed: '已完成',
};

const timeSlots = ['上午(9:00-12:00)', '下午(13:00-16:00)', '全天'];

const visitorNames = [
  '张三', '李四', '王五', '赵六', '钱七', '孙八', '周九', '吴十',
  '陈明', '刘华', '黄强', '杨丽', '朱军', '马芳', '胡伟',
];

const phonePrefixes = ['138', '139', '150', '151', '186', '187', '188', '189'];

const generatePhone = (): string => {
  const prefix = phonePrefixes[Math.floor(Math.random() * phonePrefixes.length)];
  const suffix = Math.floor(Math.random() * 100000000).toString().padStart(8, '0');
  return prefix + suffix;
};

const generateIdCard = (): string => {
  const areaCode = '620102';
  const birthYear = 1970 + Math.floor(Math.random() * 40);
  const birthMonth = String(Math.floor(Math.random() * 12) + 1).padStart(2, '0');
  const birthDay = String(Math.floor(Math.random() * 28) + 1).padStart(2, '0');
  const sequence = String(Math.floor(Math.random() * 1000)).padStart(3, '0');
  const checkCode = String(Math.floor(Math.random() * 10));
  return areaCode + birthYear + birthMonth + birthDay + sequence + checkCode;
};

const getDateStr = (daysOffset: number): string => {
  const date = new Date();
  date.setDate(date.getDate() + daysOffset);
  return date.toISOString().split('T')[0];
};

const getRandomGrottoIds = (): string[] => {
  const allIds = Object.keys(grottoMap);
  const count = Math.floor(Math.random() * 3) + 1;
  const shuffled = allIds.sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
};

const statuses: ReservationStatus[] = ['pending', 'approved', 'rejected', 'cancelled', 'completed'];

export const mockVisitorReservations: VisitorReservation[] = Array.from({ length: 15 }, (_, i) => {
  const daysOffset = Math.floor(Math.random() * 7) - 3;
  const visitDate = getDateStr(daysOffset);
  const createDate = new Date(visitDate);
  createDate.setDate(createDate.getDate() - Math.floor(Math.random() * 5) - 1);
  
  return {
    id: `vr${String(i + 1).padStart(3, '0')}`,
    visitorName: visitorNames[i],
    phone: generatePhone(),
    idCard: generateIdCard(),
    visitDate,
    timeSlot: timeSlots[Math.floor(Math.random() * timeSlots.length)],
    visitorCount: Math.floor(Math.random() * 10) + 1,
    status: statuses[i % statuses.length],
    createTime: createDate.toISOString(),
    grottoIds: getRandomGrottoIds(),
  };
});

export const mockVisitorStatistics: VisitorStatistics[] = Array.from({ length: 30 }, (_, i) => {
  const date = getDateStr(-29 + i);
  const baseTotal = 200 + Math.floor(Math.random() * 300);
  const reservationCount = Math.floor(baseTotal * (0.4 + Math.random() * 0.2));
  const walkInCount = baseTotal - reservationCount;
  const peakVisitors = Math.floor(baseTotal * (0.3 + Math.random() * 0.2));
  
  return {
    date,
    totalVisitors: baseTotal,
    peakVisitors,
    reservationCount,
    walkInCount,
  };
});

export const getTodayReservations = (): VisitorReservation[] => {
  const today = getDateStr(0);
  return mockVisitorReservations.filter(r => r.visitDate === today);
};

export const getReservationsByDate = (date: string): VisitorReservation[] => {
  return mockVisitorReservations.filter(r => r.visitDate === date);
};

export const getVisitorTrendData = (days: number = 7) => {
  const data = mockVisitorStatistics.slice(-days);
  return {
    dates: data.map(d => d.date),
    totalVisitors: data.map(d => d.totalVisitors),
    reservationVisitors: data.map(d => d.reservationCount),
    walkInVisitors: data.map(d => d.walkInCount),
    peakVisitors: data.map(d => d.peakVisitors),
  };
};
