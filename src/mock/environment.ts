import type { EnvironmentData, WarningRecord, WarningType, WarningLevel, WarningStatus } from '@/types';

const grottoIds = ['g001', 'g002', 'g003', 'g004', 'g005', 'g006', 'g007', 'g008'];

const grottoNames: Record<string, string> = {
  g001: '莫高窟第17窟',
  g002: '莫高窟第96窟',
  g003: '云冈石窟第20窟',
  g004: '龙门石窟卢舍那大佛龛',
  g005: '麦积山石窟第13窟',
  g006: '大足石刻宝顶山',
  g007: '炳灵寺石窟第169窟',
  g008: '克孜尔千佛洞',
};

const randomInRange = (min: number, max: number): number => {
  return Math.round((Math.random() * (max - min) + min) * 10) / 10;
};

const generateEnvironmentData = (): EnvironmentData[] => {
  const data: EnvironmentData[] = [];
  const now = new Date();

  grottoIds.forEach((grottoId, grottoIndex) => {
    for (let i = 23; i >= 0; i--) {
      const timestamp = new Date(now.getTime() - i * 60 * 60 * 1000);
      const baseTemp = 18 + grottoIndex * 0.8;
      const baseHumidity = 55 - grottoIndex * 2;
      const baseLight = 2000 + grottoIndex * 150;
      const baseCo2 = 600 + grottoIndex * 80;

      data.push({
        id: `env-${grottoId}-${timestamp.getTime()}`,
        grottoId,
        temperature: randomInRange(Math.max(15, baseTemp - 3), Math.min(30, baseTemp + 3)),
        humidity: randomInRange(Math.max(30, baseHumidity - 10), Math.min(80, baseHumidity + 10)),
        light: Math.round(randomInRange(Math.max(0, baseLight - 500), Math.min(5000, baseLight + 500))),
        co2: Math.round(randomInRange(Math.max(400, baseCo2 - 200), Math.min(2000, baseCo2 + 200))),
        timestamp: timestamp.toISOString(),
      });
    }
  });

  return data;
};

export const mockEnvironmentData: EnvironmentData[] = generateEnvironmentData();

const warningTypes: WarningType[] = ['disease', 'environment', 'structure', 'visitor'];
const warningLevels: WarningLevel[] = ['info', 'warning', 'danger'];
const warningStatuses: WarningStatus[] = ['pending', 'processing', 'resolved'];

const warningTitles: Record<WarningType, string[]> = {
  disease: ['发现壁画风化迹象', '检测到霉菌滋生', '岩体出现裂纹', '彩塑颜料脱落'],
  environment: ['温度异常波动', '湿度过高预警', '光照强度超标', 'CO2浓度超标'],
  structure: ['岩体位移异常', '应力监测报警', '结构倾斜超标', '裂缝扩展预警'],
  visitor: ['游客数量超容', '游客触碰文物', '游客预约冲突', '参观区域拥堵'],
};

const warningMessages: Record<WarningType, string[]> = {
  disease: ['监测点检测到病害发展趋势，建议专家现场勘察', '环境条件适宜微生物生长，需加强通风', '结构安全受威胁，请立即安排修复'],
  environment: ['当前环境参数超出文物保存阈值，建议调整空调系统', '相对湿度持续偏高，可能加速文物老化', '光照强度可能对壁画颜料造成损害'],
  structure: ['结构监测数据异常，需进行安全评估', '应力值超过预警阈值，建议疏散游客', '监测点位移速率加快，存在安全隐患'],
  visitor: ['当前区域游客密度过高，建议采取分流措施', '监测到游客不当行为，需安保人员介入', '预约系统检测到冲突，请及时处理'],
};

const generateWarningRecords = (): WarningRecord[] => {
  const records: WarningRecord[] = [];
  const now = new Date();

  for (let i = 0; i < 10; i++) {
    const type = warningTypes[Math.floor(Math.random() * warningTypes.length)];
    const level = warningLevels[Math.floor(Math.random() * warningLevels.length)];
    const status = warningStatuses[Math.floor(Math.random() * warningStatuses.length)];
    const grottoId = grottoIds[Math.floor(Math.random() * grottoIds.length)];
    const createTime = new Date(now.getTime() - Math.random() * 7 * 24 * 60 * 60 * 1000);

    const titles = warningTitles[type];
    const messages = warningMessages[type];

    const record: WarningRecord = {
      id: `warn-${i + 1}`,
      type,
      level,
      title: titles[Math.floor(Math.random() * titles.length)],
      message: messages[Math.floor(Math.random() * messages.length)],
      grottoId,
      grottoName: grottoNames[grottoId],
      status,
      createTime: createTime.toISOString(),
    };

    if (status !== 'pending') {
      record.handleTime = new Date(createTime.getTime() + Math.random() * 24 * 60 * 60 * 1000).toISOString();
      record.handler = ['管理员', '修复专家', '安保人员'][Math.floor(Math.random() * 3)];
      record.handleNote = status === 'resolved' ? '已采取相应措施，问题已解决' : '正在处理中，预计24小时内完成';
    }

    records.push(record);
  }

  return records.sort((a, b) => new Date(b.createTime).getTime() - new Date(a.createTime).getTime());
};

export const mockWarningRecords: WarningRecord[] = generateWarningRecords();

export const getEnvDataByGrottoId = (grottoId: string): EnvironmentData[] => {
  return mockEnvironmentData.filter(d => d.grottoId === grottoId);
};

export const getLatestEnvData = (grottoId: string): EnvironmentData | undefined => {
  const grottoData = getEnvDataByGrottoId(grottoId);
  if (grottoData.length === 0) return undefined;
  return grottoData.reduce((latest, current) =>
    new Date(current.timestamp) > new Date(latest.timestamp) ? current : latest
  );
};
