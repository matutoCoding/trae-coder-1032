import type { ResearchProject, ResearchPaper, ResearchStatus } from '@/types';

const grottoMap: Record<string, string> = {
  'g001': '莫高窟第17窟',
  'g002': '莫高窟第96窟',
  'g003': '云冈石窟第20窟',
  'g004': '龙门石窟卢舍那大佛龛',
  'g005': '麦积山石窟第13窟',
  'g006': '大足石刻宝顶山',
  'g007': '炳灵寺石窟第169窟',
  'g008': '克孜尔千佛洞',
};

const statusMap: Record<ResearchStatus, string> = {
  ongoing: '进行中',
  completed: '已完成',
  suspended: '暂停',
};

export const mockResearchProjects: ResearchProject[] = [
  {
    id: 'rp001',
    name: '敦煌壁画颜料成分分析与保护研究',
    researcher: '张明华',
    institution: '敦煌研究院',
    startDate: '2023-06-15',
    endDate: '2026-12-31',
    status: 'ongoing',
    description: '采用拉曼光谱、X射线衍射等技术，系统分析敦煌壁画颜料的矿物成分，研究颜料褪色机理，开发新型保护材料。',
    budget: 2800000,
    keywords: ['壁画保护', '颜料分析', '拉曼光谱', '保护材料'],
    grottoIds: ['g001', 'g002'],
  },
  {
    id: 'rp002',
    name: '云冈石窟砂岩风化机理研究',
    researcher: '李建国',
    institution: '太原理工大学',
    startDate: '2022-03-01',
    endDate: '2025-08-30',
    status: 'completed',
    description: '通过现场监测与实验室模拟相结合，研究云冈石窟砂岩的风化机理，评估不同风化因素的贡献率，建立风化预测模型。',
    budget: 1500000,
    keywords: ['砂岩风化', '风化机理', '数值模拟', '预测模型'],
    grottoIds: ['g003'],
  },
  {
    id: 'rp003',
    name: '龙门石窟卢舍那大佛病害监测与健康评估',
    researcher: '王秀琴',
    institution: '中国文化遗产研究院',
    startDate: '2024-01-10',
    endDate: '2027-06-30',
    status: 'ongoing',
    description: '建立多场耦合监测系统，对卢舍那大佛进行实时监测，评估结构健康状态，制定预防性保护方案。',
    budget: 3200000,
    keywords: ['结构健康监测', '多场耦合', '预防性保护'],
    grottoIds: ['g004'],
  },
  {
    id: 'rp004',
    name: '麦积山石窟渗水病害治理技术研究',
    researcher: '赵文博',
    institution: '兰州大学',
    startDate: '2021-09-20',
    endDate: '2024-12-15',
    status: 'suspended',
    description: '研究麦积山石窟渗水来源和病害治理技术，包括防渗材料和排水系统的优化设计。因经费调整暂停。',
    budget: 1800000,
    keywords: ['渗水治理', '防渗材料', '排水系统'],
    grottoIds: ['g005'],
  },
  {
    id: 'rp005',
    name: '大足石刻千手观音修复材料耐久性研究',
    researcher: '陈静',
    institution: '四川美术学院',
    startDate: '2023-02-28',
    endDate: '2026-10-31',
    status: 'ongoing',
    description: '对千手观音修复中使用的各种材料进行耐久性测试，评估其长期稳定性，为后续修复提供科学依据。',
    budget: 2100000,
    keywords: ['修复材料', '耐久性', '千手观音', '稳定性评估'],
    grottoIds: ['g006'],
  },
  {
    id: 'rp006',
    name: '炳灵寺石窟早期佛教艺术源流研究',
    researcher: '刘伟',
    institution: '中央美术学院',
    startDate: '2020-07-15',
    endDate: '2023-12-20',
    status: 'completed',
    description: '通过对炳灵寺石窟造像和壁画的艺术风格进行系统研究，探讨其与西域、中原佛教艺术的关系。',
    budget: 1200000,
    keywords: ['佛教艺术', '艺术风格', '文化交流'],
    grottoIds: ['g007'],
  },
  {
    id: 'rp007',
    name: '克孜尔千佛洞壁画保护技术集成研究',
    researcher: '阿依古丽',
    institution: '新疆文物考古研究所',
    startDate: '2024-04-01',
    endDate: '2027-03-31',
    status: 'ongoing',
    description: '整合国内外先进的壁画保护技术，针对克孜尔千佛洞的特殊环境，开发适宜的保护技术体系。',
    budget: 4500000,
    keywords: ['壁画保护', '技术集成', '环境适应性'],
    grottoIds: ['g008'],
  },
  {
    id: 'rp008',
    name: '中国石窟寺数字化保护标准研究',
    researcher: '孙晓明',
    institution: '清华大学建筑学院',
    startDate: '2022-11-10',
    endDate: '2025-05-20',
    status: 'completed',
    description: '制定中国石窟寺数字化保护的技术标准和规范，包括数据采集、存储、展示等各环节的标准体系。',
    budget: 3800000,
    keywords: ['数字化保护', '技术标准', '三维扫描', '数据标准'],
    grottoIds: ['g001', 'g002', 'g003', 'g004'],
  },
];

export const mockResearchPapers: ResearchPaper[] = [
  {
    id: 'pp001',
    title: '敦煌莫高窟第17窟壁画颜料的拉曼光谱分析',
    authors: ['张明华', '李娜', '王志强'],
    journal: '文物保护与考古科学',
    publishDate: '2024-03-15',
    abstract: '采用显微共焦拉曼光谱技术对莫高窟第17窟壁画颜料样品进行了系统分析，识别出12种矿物颜料，包括铅丹、朱砂、石青、石绿等。研究发现部分区域存在颜料层间的叠压关系，为壁画修复提供了科学依据。',
    keywords: ['拉曼光谱', '壁画颜料', '矿物分析', '莫高窟'],
    projectId: 'rp001',
  },
  {
    id: 'pp002',
    title: '云冈石窟砂岩风化速率的长期监测研究',
    authors: ['李建国', '赵刚', '刘芳'],
    journal: '岩石力学与工程学报',
    publishDate: '2023-11-20',
    abstract: '基于5年的现场监测数据，分析了云冈石窟砂岩风化速率与环境因素的相关性。研究表明，温度交变和盐结晶是主要风化的主要驱动因素，建立了砂岩风化速率预测模型，预测精度达到85%以上。',
    keywords: ['砂岩风化', '长期监测', '预测模型', '云冈石窟'],
    projectId: 'rp002',
  },
  {
    id: 'pp003',
    title: '龙门石窟卢舍那大佛三维激光扫描与结构分析',
    authors: ['王秀琴', '张伟', '李明'],
    journal: '岩土工程学报',
    publishDate: '2024-06-10',
    abstract: '采用三维激光扫描技术获取了卢舍那大佛高精度三维模型，结合有限元分析，对大佛结构进行了应力应变分析。结果表明，大佛肩部和膝部存在应力集中区域，需要重点监测和加固。',
    keywords: ['三维激光扫描', '有限元分析', '结构应力', '龙门石窟'],
    projectId: 'rp003',
  },
  {
    id: 'pp004',
    title: '麦积山石窟渗水来源的水文地质研究',
    authors: ['赵文博', '陈雨', '刘海'],
    journal: '水文地质工程地质',
    publishDate: '2022-08-25',
    abstract: '通过同位素示踪和地下水动态监测，查明了麦积山石窟渗水的主要来源和渗流路径。研究发现，降雨是主要补给来源，裂隙是主要渗流通道，提出了针对性的防渗治理方案。',
    keywords: ['渗水来源', '同位素示踪', '渗流路径', '麦积山石窟'],
    projectId: 'rp004',
  },
  {
    id: 'pp005',
    title: '大足石刻千手观音修复材料的耐候性研究',
    authors: ['陈静', '王磊', '赵雅'],
    journal: '中国文化遗产',
    publishDate: '2024-01-20',
    abstract: '对千手观音修复中使用的6种修复材料进行了加速老化试验，评估了其在温湿度交变、紫外线照射、盐雾等环境下的耐候性能。结果表明，有机硅改性环氧树脂表现出最优的综合性能。',
    keywords: ['修复材料', '耐候性', '加速老化', '千手观音'],
    projectId: 'rp005',
  },
  {
    id: 'pp006',
    title: '炳灵寺石窟建弘元年造像的艺术风格研究',
    authors: ['刘伟', '张晓燕', '钱程'],
    journal: '美术研究',
    publishDate: '2023-05-15',
    abstract: '通过对炳灵寺石窟第169窟建弘元年造像的艺术风格进行深入分析，探讨了其与犍陀罗、秣菟罗艺术的关系，揭示了早期佛教艺术中国化的历史进程。',
    keywords: ['佛教艺术', '造像风格', '犍陀罗', '炳灵寺'],
    projectId: 'rp006',
  },
  {
    id: 'pp007',
    title: '克孜尔千佛洞壁画制作工艺研究',
    authors: ['阿依古丽', '马明', '热依拉'],
    journal: '敦煌研究',
    publishDate: '2024-04-18',
    abstract: '通过对克孜尔千佛洞壁画样品的显微观察和成分分析，揭示了其独特的壁画制作工艺。研究发现，克孜尔壁画采用了多层结构，地仗层使用了当地特殊的胶凝材料。',
    keywords: ['壁画工艺', '制作技术', '地仗层', '克孜尔'],
    projectId: 'rp007',
  },
  {
    id: 'pp008',
    title: '石窟寺数字化保护数据标准体系构建研究',
    authors: ['孙晓明', '李萌', '周宇'],
    journal: '建筑遗产',
    publishDate: '2023-09-10',
    abstract: '在分析国内外文化遗产数字化标准的基础上，结合中国石窟寺的特点，构建了包括数据采集、存储、管理、展示等环节的数字化保护数据标准体系。',
    keywords: ['数字化保护', '数据标准', '三维建模', '信息管理'],
    projectId: 'rp008',
  },
  {
    id: 'pp009',
    title: '敦煌壁画颜料褪色机理的实验研究',
    authors: ['张明华', '王丽', '刘强'],
    journal: '中国科学：化学',
    publishDate: '2024-02-28',
    abstract: '通过模拟老化实验和理论计算，研究了敦煌壁画中主要颜料的褪色机理。研究发现，紫外线和湿度是导致颜料褪色的主要因素，提出了针对性的防护措施。',
    keywords: ['颜料褪色', '老化实验', '理论计算', '敦煌壁画'],
    projectId: 'rp001',
  },
  {
    id: 'pp010',
    title: '云冈石窟风化砂岩的微生物群落分析',
    authors: ['李建国', '赵敏', '孙涛'],
    journal: '微生物学报',
    publishDate: '2023-07-15',
    abstract: '采用高通量测序技术分析了云冈石窟风化砂岩表面的微生物群落结构。研究发现，放线菌和真菌是主要的微生物类群，它们在砂岩风化过程中发挥着重要作用。',
    keywords: ['微生物风化', '微生物群落', '高通量测序', '云冈石窟'],
    projectId: 'rp002',
  },
  {
    id: 'pp011',
    title: '龙门石窟裂隙灌浆材料的性能研究',
    authors: ['王秀琴', '黄明', '李刚'],
    journal: '建筑材料学报',
    publishDate: '2024-05-20',
    abstract: '研发了一种新型的石灰-糯米灰浆复合灌浆材料，对其力学性能、耐久性能和兼容性能进行了系统测试。结果表明，该材料适用于龙门石窟裂隙的加固。',
    keywords: ['灌浆材料', '石灰糯米灰浆', '性能测试', '龙门石窟'],
    projectId: 'rp003',
  },
  {
    id: 'pp012',
    title: '石窟寺保护中三维建模技术比较研究',
    authors: ['孙晓明', '吴迪', '郑浩'],
    journal: '测绘学报',
    publishDate: '2023-12-05',
    abstract: '对当前主流的三维建模技术（激光扫描、摄影测量、倾斜摄影等）在石窟寺保护中的应用进行了系统比较，分析了各种技术的优缺点和适用场景，提出了技术选择建议。',
    keywords: ['三维建模', '激光扫描', '摄影测量', '石窟保护'],
    projectId: 'rp008',
  },
];

export const getProjectsByStatus = (status: ResearchStatus): ResearchProject[] => {
  return mockResearchProjects.filter(p => p.status === status);
};

export const getPapersByKeyword = (keyword: string): ResearchPaper[] => {
  const lowerKeyword = keyword.toLowerCase();
  return mockResearchPapers.filter(p =>
    p.keywords.some(k => k.toLowerCase().includes(lowerKeyword))
  );
};

export const getStatusText = (status: ResearchStatus): string => {
  return statusMap[status];
};

export const getProjectById = (id: string): ResearchProject | undefined => {
  return mockResearchProjects.find(p => p.id === id);
};

export const getPapersByProjectId = (projectId: string): ResearchPaper[] => {
  return mockResearchPapers.filter(p => p.projectId === projectId);
};

export const getGrottoName = (grottoId: string): string => {
  return grottoMap[grottoId] || grottoId;
};
