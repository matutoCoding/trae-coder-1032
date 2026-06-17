import type { RestorationProject, RestorationRecord } from '@/types';

const generateRecords = (projectId: string, count: number): RestorationRecord[] => {
  const contents = [
    '完成现场勘查和病害检测，确定修复方案',
    '搭建安全防护设施，清理修复区域',
    '进行表面清洁和脱盐处理',
    '实施裂缝修复和结构加固',
    '进行色彩修复和壁画补绘',
    '安装环境监测设备',
    '完成阶段性验收，整理修复文档',
  ];
  const operators = ['张修复师', '李工程师', '王技师', '陈专家', '刘研究员'];
  
  return Array.from({ length: count }, (_, i) => ({
    id: `${projectId}-r${i + 1}`,
    date: `2024-${String(Math.floor(Math.random() * 12) + 1).padStart(2, '0')}-${String(Math.floor(Math.random() * 28) + 1).padStart(2, '0')}`,
    content: contents[i % contents.length],
    operator: operators[i % operators.length],
    imageUrl: `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cultural%20relic%20restoration%20work%20in%20progress%20${i + 1}&image_size=square`,
  }));
};

export const mockRestorationProjects: RestorationProject[] = [
  {
    id: 'rp001',
    grottoId: 'g001',
    grottoName: '莫高窟第17窟',
    diseaseId: 'd001',
    name: '第17窟壁画风化修复项目',
    startDate: '2024-03-15',
    endDate: '2024-12-20',
    status: 'ongoing',
    progress: 65,
    manager: '张修复师',
    budget: 1250000,
    description: '针对第17窟壁画出现的风化、起甲等病害进行系统性修复，采用纳米材料进行加固处理。',
    materials: ['纳米氢氧化钙', '有机硅保护剂', '日本和纸', '天然矿物颜料', '小麦淀粉黏合剂'],
    records: generateRecords('rp001', 4),
  },
  {
    id: 'rp002',
    grottoId: 'g002',
    grottoName: '莫高窟第96窟',
    diseaseId: 'd002',
    name: '第96窟大佛结构加固工程',
    startDate: '2024-01-10',
    endDate: '2025-06-30',
    status: 'planning',
    progress: 15,
    manager: '李工程师',
    budget: 3800000,
    description: '对第96窟大佛岩体进行结构安全性评估和加固，防止进一步风化和坍塌风险。',
    materials: ['高强度环氧树脂', '碳纤维加固材料', '不锈钢锚杆', '微膨胀水泥', '防腐蚀涂层'],
    records: generateRecords('rp002', 3),
  },
  {
    id: 'rp003',
    grottoId: 'g003',
    grottoName: '云冈石窟第20窟',
    diseaseId: 'd003',
    name: '第20窟露天大佛防风化保护项目',
    startDate: '2023-05-01',
    endDate: '2024-10-15',
    status: 'completed',
    progress: 100,
    manager: '王技师',
    budget: 2100000,
    description: '完成露天大佛表面防风化处理，建立长效保护机制，安装全天候环境监测系统。',
    materials: ['氟碳保护涂层', '纳米二氧化硅', '透气型防水材料', 'pH缓冲剂', '微生物抑制剂'],
    records: generateRecords('rp003', 5),
  },
  {
    id: 'rp004',
    grottoId: 'g004',
    grottoName: '龙门石窟卢舍那大佛龛',
    diseaseId: 'd004',
    name: '卢舍那大佛龛渗水治理工程',
    startDate: '2024-02-20',
    endDate: '2024-11-30',
    status: 'suspended',
    progress: 40,
    manager: '陈专家',
    budget: 1680000,
    description: '治理大佛龛区域的山体渗水问题，防止水蚀对石刻造成进一步破坏。因雨季暂停施工。',
    materials: ['聚氨酯注浆材料', '膨润土防水毯', '排水导水槽', '改性沥青密封胶', '防渗土工膜'],
    records: generateRecords('rp004', 3),
  },
  {
    id: 'rp005',
    grottoId: 'g005',
    grottoName: '麦积山石窟第13窟',
    diseaseId: 'd005',
    name: '第13窟东崖大佛修复保护项目',
    startDate: '2024-04-01',
    endDate: '2025-03-31',
    status: 'ongoing',
    progress: 35,
    manager: '刘研究员',
    budget: 2950000,
    description: '对东崖大佛进行全面修复，包括泥塑修复、色彩加固、栈道改造和安防系统升级。',
    materials: ['传统矿物颜料', '桐油胶结材料', '苎麻增强纤维', '仿古黏土', '天然生漆'],
    records: generateRecords('rp005', 4),
  },
];

export const getProjectsByGrottoId = (grottoId: string): RestorationProject[] => {
  return mockRestorationProjects.filter(p => p.grottoId === grottoId);
};
