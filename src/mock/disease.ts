import type { DiseaseRecord, MonitorPoint } from '@/types';

const grottoMap: Record<string, string> = {
  'g001': '莫高窟第17窟',
  'g002': '莫高窟第96窟',
  'g003': '云冈石窟第20窟',
  'g004': '龙门石窟卢舍那大佛龛',
  'g005': '麦积山石窟第13窟',
  'g006': '大足石刻宝顶山',
};

export const mockDiseaseRecords: DiseaseRecord[] = [
  {
    id: 'd001',
    grottoId: 'g001',
    grottoName: grottoMap['g001'],
    type: 'weathering',
    level: 'mild',
    location: '洞窟北壁',
    discoverDate: '2025-03-15',
    status: 'monitoring',
    description: '北壁壁画表面出现轻微风化现象，颜料层开始粉化，尚未出现大面积脱落。',
    imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=ancient%20chinese%20mural%20painting%20with%20mild%20weathering%20damage%20on%20cave%20wall&image_size=square',
    monitorPoints: ['mp001', 'mp002'],
  },
  {
    id: 'd002',
    grottoId: 'g002',
    grottoName: grottoMap['g002'],
    type: 'crack',
    level: 'severe',
    location: '大佛肩部岩体',
    discoverDate: '2024-11-20',
    status: 'restoring',
    description: '大佛肩部岩体出现纵向裂隙，长约2.3米，宽度0.5-1.2厘米，有进一步扩展趋势。',
    imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=severe%20crack%20on%20giant%20stone%20buddha%20statue%20shoulder%20ancient%20grotto&image_size=square',
    monitorPoints: ['mp003', 'mp004'],
  },
  {
    id: 'd003',
    grottoId: 'g003',
    grottoName: grottoMap['g003'],
    type: 'water',
    level: 'moderate',
    location: '窟顶渗水区域',
    discoverDate: '2025-01-08',
    status: 'monitoring',
    description: '窟顶存在季节性渗水，导致大佛面部和胸部出现水痕，部分砂岩软化。',
    imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=water%20damage%20on%20ancient%20sandstone%20buddha%20statue%20cave%20temple&image_size=square',
    monitorPoints: ['mp005', 'mp006'],
  },
  {
    id: 'd004',
    grottoId: 'g004',
    grottoName: grottoMap['g004'],
    type: 'biological',
    level: 'mild',
    location: '龛基石壁',
    discoverDate: '2025-04-22',
    status: 'resolved',
    description: '龛基石壁发现苔藓和地衣生长，经生物清洗处理后已清除，定期复查中。',
    imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=moss%20and%20lichen%20growth%20on%20limestone%20grotto%20wall%20biological%20disease&image_size=square',
    monitorPoints: ['mp007', 'mp008'],
  },
  {
    id: 'd005',
    grottoId: 'g005',
    grottoName: grottoMap['g005'],
    type: 'crack',
    level: 'moderate',
    location: '大佛右侧岩壁',
    discoverDate: '2024-09-10',
    status: 'restoring',
    description: '右侧岩壁出现多条斜向裂隙，最长达3.5米，部分裂隙间有轻微位移。',
    imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=multiple%20cracks%20on%20cliffside%20grotto%20wall%20stone%20disease&image_size=square',
    monitorPoints: ['mp009', 'mp010'],
  },
  {
    id: 'd006',
    grottoId: 'g006',
    grottoName: grottoMap['g006'],
    type: 'weathering',
    level: 'severe',
    location: '千手观音造像区',
    discoverDate: '2024-06-15',
    status: 'monitoring',
    description: '千手观音造像手部多处出现严重风化，手指残缺，颜料层大面积脱落。',
    imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=thousand%20hand%20guanyin%20statue%20with%20severe%20weathering%20damage%20ancient%20rock%20carving&image_size=square',
    monitorPoints: ['mp011', 'mp012'],
  },
];

const generateHistoryData = (baseValue: number, range: number, count: number = 24): { time: string; value: number }[] => {
  const now = new Date();
  const data: { time: string; value: number }[] = [];
  for (let i = count - 1; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 60 * 60 * 1000);
    const timeStr = `${String(time.getHours()).padStart(2, '0')}:00`;
    const randomOffset = (Math.random() - 0.5) * range;
    const value = Number((baseValue + randomOffset).toFixed(2));
    data.push({ time: timeStr, value });
  }
  return data;
};

const getLatestValue = (historyData: { time: string; value: number }[]): number => {
  return historyData[historyData.length - 1].value;
};

const getStatus = (value: number, warning: number, alarm: number): 'normal' | 'warning' | 'alarm' => {
  if (value >= alarm) return 'alarm';
  if (value >= warning) return 'warning';
  return 'normal';
};

const now = new Date().toISOString();

const crackHistory1 = generateHistoryData(1.8, 0.6);
const crackHistory2 = generateHistoryData(0.8, 0.4);
const displacementHistory1 = generateHistoryData(2.5, 1.0);
const displacementHistory2 = generateHistoryData(1.2, 0.5);
const stressHistory1 = generateHistoryData(0.45, 0.15);
const stressHistory2 = generateHistoryData(0.3, 0.1);
const tiltHistory1 = generateHistoryData(1.5, 0.5);
const tiltHistory2 = generateHistoryData(0.6, 0.3);
const crackHistory3 = generateHistoryData(2.1, 0.7);
const crackHistory4 = generateHistoryData(1.5, 0.5);
const displacementHistory3 = generateHistoryData(3.2, 1.2);
const displacementHistory4 = generateHistoryData(1.8, 0.6);

export const mockMonitorPoints: MonitorPoint[] = [
  {
    id: 'mp001',
    grottoId: 'g001',
    grottoName: grottoMap['g001'],
    name: '北壁裂隙监测点1',
    type: 'crack',
    status: getStatus(getLatestValue(crackHistory1), 2.0, 3.0),
    latestValue: getLatestValue(crackHistory1),
    unit: 'mm',
    threshold: { warning: 2.0, alarm: 3.0 },
    lastUpdate: now,
    historyData: crackHistory1,
  },
  {
    id: 'mp002',
    grottoId: 'g001',
    grottoName: grottoMap['g001'],
    name: '北壁位移监测点1',
    type: 'displacement',
    status: getStatus(getLatestValue(displacementHistory1), 3.0, 5.0),
    latestValue: getLatestValue(displacementHistory1),
    unit: 'mm',
    threshold: { warning: 3.0, alarm: 5.0 },
    lastUpdate: now,
    historyData: displacementHistory1,
  },
  {
    id: 'mp003',
    grottoId: 'g002',
    grottoName: grottoMap['g002'],
    name: '大佛肩部裂隙监测点',
    type: 'crack',
    status: getStatus(getLatestValue(crackHistory2), 1.5, 2.5),
    latestValue: getLatestValue(crackHistory2),
    unit: 'mm',
    threshold: { warning: 1.5, alarm: 2.5 },
    lastUpdate: now,
    historyData: crackHistory2,
  },
  {
    id: 'mp004',
    grottoId: 'g002',
    grottoName: grottoMap['g002'],
    name: '大佛肩部应力监测点',
    type: 'stress',
    status: getStatus(getLatestValue(stressHistory1), 0.5, 0.8),
    latestValue: getLatestValue(stressHistory1),
    unit: 'MPa',
    threshold: { warning: 0.5, alarm: 0.8 },
    lastUpdate: now,
    historyData: stressHistory1,
  },
  {
    id: 'mp005',
    grottoId: 'g003',
    grottoName: grottoMap['g003'],
    name: '窟顶位移监测点',
    type: 'displacement',
    status: getStatus(getLatestValue(displacementHistory2), 2.0, 4.0),
    latestValue: getLatestValue(displacementHistory2),
    unit: 'mm',
    threshold: { warning: 2.0, alarm: 4.0 },
    lastUpdate: now,
    historyData: displacementHistory2,
  },
  {
    id: 'mp006',
    grottoId: 'g003',
    grottoName: grottoMap['g003'],
    name: '窟顶倾斜监测点',
    type: 'tilt',
    status: getStatus(getLatestValue(tiltHistory1), 2.0, 3.5),
    latestValue: getLatestValue(tiltHistory1),
    unit: '°',
    threshold: { warning: 2.0, alarm: 3.5 },
    lastUpdate: now,
    historyData: tiltHistory1,
  },
  {
    id: 'mp007',
    grottoId: 'g004',
    grottoName: grottoMap['g004'],
    name: '龛基裂隙监测点',
    type: 'crack',
    status: getStatus(getLatestValue(crackHistory3), 2.5, 4.0),
    latestValue: getLatestValue(crackHistory3),
    unit: 'mm',
    threshold: { warning: 2.5, alarm: 4.0 },
    lastUpdate: now,
    historyData: crackHistory3,
  },
  {
    id: 'mp008',
    grottoId: 'g004',
    grottoName: grottoMap['g004'],
    name: '龛基应力监测点',
    type: 'stress',
    status: getStatus(getLatestValue(stressHistory2), 0.4, 0.6),
    latestValue: getLatestValue(stressHistory2),
    unit: 'MPa',
    threshold: { warning: 0.4, alarm: 0.6 },
    lastUpdate: now,
    historyData: stressHistory2,
  },
  {
    id: 'mp009',
    grottoId: 'g005',
    grottoName: grottoMap['g005'],
    name: '右侧岩壁裂隙监测点',
    type: 'crack',
    status: getStatus(getLatestValue(crackHistory4), 1.8, 3.0),
    latestValue: getLatestValue(crackHistory4),
    unit: 'mm',
    threshold: { warning: 1.8, alarm: 3.0 },
    lastUpdate: now,
    historyData: crackHistory4,
  },
  {
    id: 'mp010',
    grottoId: 'g005',
    grottoName: grottoMap['g005'],
    name: '右侧岩壁倾斜监测点',
    type: 'tilt',
    status: getStatus(getLatestValue(tiltHistory2), 1.5, 2.5),
    latestValue: getLatestValue(tiltHistory2),
    unit: '°',
    threshold: { warning: 1.5, alarm: 2.5 },
    lastUpdate: now,
    historyData: tiltHistory2,
  },
  {
    id: 'mp011',
    grottoId: 'g006',
    grottoName: grottoMap['g006'],
    name: '千手观音区位移监测点',
    type: 'displacement',
    status: getStatus(getLatestValue(displacementHistory3), 2.5, 4.5),
    latestValue: getLatestValue(displacementHistory3),
    unit: 'mm',
    threshold: { warning: 2.5, alarm: 4.5 },
    lastUpdate: now,
    historyData: displacementHistory3,
  },
  {
    id: 'mp012',
    grottoId: 'g006',
    grottoName: grottoMap['g006'],
    name: '千手观音区应力监测点',
    type: 'stress',
    status: getStatus(getLatestValue(stressHistory1), 0.55, 0.9),
    latestValue: getLatestValue(stressHistory1),
    unit: 'MPa',
    threshold: { warning: 0.55, alarm: 0.9 },
    lastUpdate: now,
    historyData: stressHistory1,
  },
];

export const getDiseaseByGrottoId = (grottoId: string): DiseaseRecord[] => {
  return mockDiseaseRecords.filter(d => d.grottoId === grottoId);
};

export const getMonitorPointsByGrottoId = (grottoId: string): MonitorPoint[] => {
  return mockMonitorPoints.filter(m => m.grottoId === grottoId);
};
