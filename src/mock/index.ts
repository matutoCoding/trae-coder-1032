export * from './grottoes';
export * from './disease';
export * from './environment';
export * from './restoration';
export * from './visitors';
export * from './digital';
export * from './research';

export const levelText: Record<string, string> = {
  national: '全国重点',
  provincial: '省级',
  municipal: '市级',
};

export const diseaseTypeText: Record<string, string> = {
  weathering: '风化',
  crack: '裂隙',
  water: '水害',
  biological: '生物病害',
  structural: '结构病害',
};

export const diseaseLevelText: Record<string, string> = {
  mild: '轻度',
  moderate: '中度',
  severe: '严重',
};

export const diseaseStatusText: Record<string, string> = {
  monitoring: '监测中',
  restoring: '修复中',
  resolved: '已解决',
};

export const restorationStatusText: Record<string, string> = {
  planning: '规划中',
  ongoing: '进行中',
  completed: '已完成',
  suspended: '已暂停',
};

export const warningLevelText: Record<string, string> = {
  info: '提示',
  warning: '警告',
  danger: '危险',
};

export const warningTypeText: Record<string, string> = {
  disease: '病害预警',
  environment: '环境预警',
  structure: '结构预警',
  visitor: '客流预警',
};

export const warningStatusText: Record<string, string> = {
  pending: '待处理',
  processing: '处理中',
  resolved: '已解决',
};

export const reservationStatusText: Record<string, string> = {
  pending: '待审核',
  approved: '已通过',
  rejected: '已拒绝',
  cancelled: '已取消',
  completed: '已完成',
};

export const assetTypeText: Record<string, string> = {
  photo: '照片',
  '3d-model': '三维模型',
  'point-cloud': '点云数据',
  video: '视频',
  scan: '扫描数据',
};

export const taskTypeText: Record<string, string> = {
  photography: '摄影采集',
  'laser-scan': '激光扫描',
  '3d-scan': '三维扫描',
};

export const taskStatusText: Record<string, string> = {
  pending: '待开始',
  'in-progress': '进行中',
  completed: '已完成',
};

export const researchStatusText: Record<string, string> = {
  ongoing: '进行中',
  completed: '已完成',
  suspended: '已暂停',
};

export const monitorPointTypeText: Record<string, string> = {
  crack: '裂隙监测',
  displacement: '位移监测',
  stress: '应力监测',
  tilt: '倾斜监测',
};

export const relicTypeText: Record<string, string> = {
  statue: '塑像',
  mural: '壁画',
  inscription: '题记',
  other: '其他',
};

export const relicLevelText: Record<string, string> = {
  first: '一级',
  second: '二级',
  third: '三级',
  ordinary: '一般',
};

export const conditionText: Record<string, string> = {
  good: '完好',
  fair: '一般',
  poor: '较差',
};
