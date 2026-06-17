import { useState } from 'react';
import { Hammer, CheckCircle, Wallet, TrendingUp, Clock, User, Calendar, MapPin, ChevronRight, BarChart3, PieChart as PieChartIcon, Image, X, Eye, FileText } from 'lucide-react';
import { StatCard } from '@/components/ui/StatCard';
import PieChart from '@/components/charts/PieChart';
import BarChart from '@/components/charts/BarChart';
import { DataTable, Column } from '@/components/ui/DataTable';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { mockRestorationProjects, restorationStatusText } from '@/mock';
import type { RestorationProject, RestorationStatus, RestorationPhase } from '@/types';
import { cn } from '@/lib/utils';

const statusTypeMap: Record<RestorationStatus, 'success' | 'warning' | 'info' | 'danger'> = {
  completed: 'success',
  ongoing: 'info',
  planning: 'warning',
  suspended: 'danger',
};

const generatePhases = (projectId: string, projectStatus: RestorationStatus, projectProgress: number): RestorationPhase[] => {
  const phaseTemplates: Omit<RestorationPhase, 'id' | 'projectId'>[] = [
    {
      name: '前期勘察与方案设计',
      startDate: '2024-03-01',
      endDate: '2024-04-15',
      status: 'completed',
      progress: 100,
      responsiblePerson: '张修复师',
      description: '现场详细勘察病害情况，制定修复技术方案和安全预案。',
      materials: [{ name: '勘察设备', amount: '1', unit: '套' }, { name: '检测仪器', amount: '3', unit: '台' }],
      imageUrl: `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cultural%20relic%20restoration%20survey%20and%20inspection%20work&image_size=square`,
      acceptanceConclusion: '勘察方案完整，数据详实，技术路线可行。',
      acceptanceDate: '2024-04-20',
      acceptancePerson: '李专家组组长',
    },
    {
      name: '表面清洁与脱盐处理',
      startDate: '2024-04-20',
      endDate: '2024-06-30',
      status: projectProgress > 30 ? 'completed' : projectProgress > 10 ? 'in-progress' : 'pending',
      progress: projectProgress > 30 ? 100 : projectProgress > 10 ? 60 : 0,
      responsiblePerson: '王技师',
      description: '清除表面尘土和有害盐分，使用专用清洗剂进行脱盐处理。',
      materials: [{ name: '脱盐纸浆', amount: '25', unit: 'kg' }, { name: '去离子水', amount: '100', unit: 'L' }, { name: '软毛刷', amount: '10', unit: '把' }],
      imageUrl: `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=restoration%20surface%20cleaning%20desalination%20treatment%20ancient%20mural&image_size=square`,
      acceptanceConclusion: projectProgress > 30 ? '表面清洁彻底，脱盐效果达标，盐分含量降至安全范围。' : undefined,
      acceptanceDate: projectProgress > 30 ? '2024-07-05' : undefined,
      acceptancePerson: projectProgress > 30 ? '李专家组组长' : undefined,
    },
    {
      name: '结构加固与裂隙修复',
      startDate: '2024-07-10',
      endDate: '2024-09-30',
      status: projectProgress > 60 ? 'completed' : projectProgress > 35 ? 'in-progress' : 'pending',
      progress: projectProgress > 60 ? 100 : projectProgress > 35 ? Math.min(100, (projectProgress - 30) * 3) : 0,
      responsiblePerson: '陈专家',
      description: '对裂隙进行注浆加固，使用纳米材料进行结构补强。',
      materials: [{ name: '纳米氢氧化钙', amount: '15', unit: 'kg' }, { name: '环氧树脂', amount: '8', unit: 'kg' }, { name: '注浆管', amount: '20', unit: '根' }],
      imageUrl: `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=crack%20repair%20and%20structural%20reinforcement%20stone%20grotto%20restoration&image_size=square`,
      acceptanceConclusion: projectProgress > 60 ? '裂隙修复牢固，结构稳定性显著提升，达到设计要求。' : undefined,
      acceptanceDate: projectProgress > 60 ? '2024-10-08' : undefined,
      acceptancePerson: projectProgress > 60 ? '王验收专家' : undefined,
    },
    {
      name: '色彩修复与保护涂层',
      startDate: '2024-10-15',
      endDate: '2024-12-10',
      status: projectProgress > 85 ? 'completed' : projectProgress > 65 ? 'in-progress' : 'pending',
      progress: projectProgress > 85 ? 100 : projectProgress > 65 ? Math.min(100, (projectProgress - 60) * 4) : 0,
      responsiblePerson: '刘研究员',
      description: '进行壁画色彩修复和表面保护涂层施工，恢复原有色彩效果。',
      materials: [{ name: '矿物颜料', amount: '5', unit: 'kg' }, { name: '有机硅保护剂', amount: '10', unit: 'L' }, { name: '日本和纸', amount: '50', unit: '张' }],
      imageUrl: `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=color%20restoration%20mural%20painting%20protective%20coating%20ancient%20grotto&image_size=square`,
      acceptanceConclusion: projectProgress > 85 ? '色彩修复效果良好，保护涂层均匀完整，文物状态显著改善。' : undefined,
      acceptanceDate: projectProgress > 85 ? '2024-12-15' : undefined,
      acceptancePerson: projectProgress > 85 ? '赵总验收师' : undefined,
    },
    {
      name: '竣工验收与档案整理',
      startDate: '2024-12-15',
      endDate: '2024-12-30',
      status: projectProgress >= 100 ? 'completed' : 'pending',
      progress: projectProgress >= 100 ? 100 : 0,
      responsiblePerson: '张修复师',
      description: '组织竣工验收，整理修复档案资料，提交保护报告。',
      materials: [],
      imageUrl: `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=final%20acceptance%20inspection%20cultural%20relic%20restoration%20documentation&image_size=square`,
      acceptanceConclusion: projectProgress >= 100 ? '工程验收合格，档案资料完整，保护效果达到预期目标。' : undefined,
      acceptanceDate: projectProgress >= 100 ? '2024-12-30' : undefined,
      acceptancePerson: projectProgress >= 100 ? '专家组委员会' : undefined,
    },
  ];

  return phaseTemplates.map((phase, i) => ({
    ...phase,
    id: `${projectId}-phase${i + 1}`,
    projectId,
  }));
};

const RestorationManagement = () => {
  const ongoingProjects = mockRestorationProjects.filter(p => p.status === 'ongoing');
  const completedProjects = mockRestorationProjects.filter(p => p.status === 'completed');
  const totalBudget = mockRestorationProjects.reduce((sum, p) => sum + p.budget, 0);
  const thisYearInvestment = mockRestorationProjects
    .filter(p => p.startDate.startsWith('2024'))
    .reduce((sum, p) => sum + p.budget, 0);

  const [detailProject, setDetailProject] = useState<RestorationProject | null>(null);

  const statData = [
    { title: '进行中项目', value: ongoingProjects.length, unit: '个', trend: 2, trendType: 'up' as const, icon: Hammer, color: 'grotto' as const },
    { title: '已完成项目', value: completedProjects.length, unit: '个', trend: 5, trendType: 'up' as const, icon: CheckCircle, color: 'stone' as const },
    { title: '总预算', value: totalBudget, unit: '元', trend: 8, trendType: 'up' as const, icon: Wallet, color: 'heritage' as const },
    { title: '本年度投入', value: thisYearInvestment, unit: '元', trend: 12, trendType: 'up' as const, icon: TrendingUp, color: 'primary' as const },
  ];

  const materialUsageData = [
    { name: '纳米氢氧化钙', value: 450, usage: 32 },
    { name: '有机硅保护剂', value: 380, usage: 27 },
    { name: '环氧树脂', value: 320, usage: 23 },
    { name: '矿物颜料', value: 180, usage: 13 },
    { name: '其他材料', value: 70, usage: 5 },
  ];

  const materialConsumptionData = [
    { name: '纳米材料', consumption: 1250 },
    { name: '化学试剂', consumption: 890 },
    { name: '加固材料', consumption: 2100 },
    { name: '修复颜料', consumption: 560 },
    { name: '辅助材料', consumption: 780 },
  ];

  const projectColumns: Column<RestorationProject & { statusText: string }>[] = [
    { key: 'name', title: '项目名称', width: 200 },
    { key: 'grottoName', title: '所属石窟', width: 150 },
    {
      key: 'statusText',
      title: '状态',
      width: 100,
      render: (value, record) => (
        <StatusBadge status={value as string} type={statusTypeMap[record.status]} />
      ),
    },
    {
      key: 'progress',
      title: '进度',
      width: 150,
      render: (value) => (
        <ProgressBar value={value as number} size="sm" showPercentage />
      ),
    },
    { key: 'manager', title: '负责人', width: 100 },
    {
      key: 'budget',
      title: '预算',
      width: 120,
      render: (value) => `¥${(value as number).toLocaleString()}`,
    },
    {
      key: 'startDate',
      title: '起止日期',
      width: 200,
      render: (_, record) => `${record.startDate} ~ ${record.endDate}`,
    },
    {
      key: 'action',
      title: '操作',
      width: 80,
      render: (_, record) => (
        <button
          onClick={() => setDetailProject(mockRestorationProjects.find(p => p.id === record.id) ?? null)}
          className="flex items-center gap-1 px-3 py-1 text-xs font-medium text-grotto-600 hover:text-grotto-800 hover:bg-grotto-50 rounded-lg transition-colors"
        >
          <Eye size={14} />
          详情
        </button>
      ),
    },
  ];

  const projectTableData = mockRestorationProjects.map(p => ({
    ...p,
    statusText: restorationStatusText[p.status],
  }));

  const completedProjectsForEval = mockRestorationProjects.filter(p => p.status === 'completed');

  const phases = detailProject ? generatePhases(detailProject.id, detailProject.status, detailProject.progress) : [];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-grotto-800 font-serif mb-2">修复项目管理</h1>
        <p className="text-stone-600">全方位监控石窟修复工程进度，确保文化遗产得到科学保护</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statData.map((stat, index) => (
          <div key={index} className="animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
            <StatCard {...stat} />
          </div>
        ))}
      </div>

      <div className="grotto-card p-6">
        <h3 className="text-lg font-semibold text-grotto-800 mb-6 font-serif flex items-center gap-2">
          <Clock className="text-grotto-600" size={20} />
          进行中项目时间线
        </h3>
        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-grotto-200" />
          <div className="space-y-8">
            {ongoingProjects.map((project) => (
              <div key={project.id} className="relative pl-20">
                <div className="absolute left-6 w-5 h-5 rounded-full bg-grotto-600 border-4 border-grotto-100 -translate-x-1/2" />
                <div className="bg-grotto-50 rounded-xl p-5 border border-grotto-100 hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="font-semibold text-grotto-800 text-lg">{project.name}</h4>
                      <div className="flex items-center gap-4 mt-2 text-sm text-stone-500">
                        <span className="flex items-center gap-1"><MapPin size={14} />{project.grottoName}</span>
                        <span className="flex items-center gap-1"><User size={14} />{project.manager}</span>
                        <span className="flex items-center gap-1"><Calendar size={14} />{project.startDate} ~ {project.endDate}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <StatusBadge status="进行中" type="info" />
                      <button
                        onClick={() => setDetailProject(project)}
                        className="p-1.5 rounded-lg hover:bg-grotto-100 text-grotto-600 transition-colors"
                        title="查看详情"
                      >
                        <Eye size={16} />
                      </button>
                    </div>
                  </div>
                  <ProgressBar value={project.progress} className="mb-4" />
                  <div className="mt-4">
                    <h5 className="text-sm font-medium text-grotto-700 mb-3 flex items-center gap-2">
                      <ChevronRight size={16} />
                      修复记录
                    </h5>
                    <div className="relative pl-6">
                      <div className="absolute left-2 top-2 bottom-2 w-0.5 bg-stone-200" />
                      <div className="space-y-3">
                        {project.records.map((record) => (
                          <div key={record.id} className="relative">
                            <div className="absolute left-[-22px] w-3 h-3 rounded-full bg-stone-400 border-2 border-white top-1" />
                            <div className="flex gap-4">
                              <img src={record.imageUrl} alt={record.content} className="w-16 h-16 rounded-lg object-cover flex-shrink-0" />
                              <div className="flex-1">
                                <p className="text-sm text-grotto-700">{record.content}</p>
                                <div className="flex items-center gap-3 mt-1 text-xs text-stone-400">
                                  <span>{record.date}</span>
                                  <span>操作人：{record.operator}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grotto-card p-6">
        <h3 className="text-lg font-semibold text-grotto-800 mb-4 font-serif flex items-center gap-2">
          <BarChart3 className="text-grotto-600" size={20} />
          修复项目列表
        </h3>
        <DataTable columns={projectColumns} data={projectTableData} hoverable striped />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="grotto-card p-6">
          <h3 className="text-lg font-semibold text-grotto-800 mb-4 font-serif flex items-center gap-2">
            <PieChartIcon className="text-grotto-600" size={20} />
            修复材料使用占比
          </h3>
          <PieChart data={materialUsageData} dataKey="usage" nameKey="name" height={280} colors={['#8B4513', '#B8860B', '#C4956A', '#D2B48C', '#6B3410']} />
        </div>
        <div className="grotto-card p-6">
          <h3 className="text-lg font-semibold text-grotto-800 mb-4 font-serif flex items-center gap-2">
            <BarChart3 className="text-grotto-600" size={20} />
            各类材料消耗量（kg）
          </h3>
          <BarChart data={materialConsumptionData} xKey="name" yKey="consumption" height={280} color="#8B4513" />
        </div>
      </div>

      <div className="grotto-card p-6">
        <h3 className="text-lg font-semibold text-grotto-800 mb-6 font-serif flex items-center gap-2">
          <Image className="text-grotto-600" size={20} />
          修复效果评估
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {completedProjectsForEval.map((project) => (
            <div key={project.id} className="border border-grotto-100 rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
              <div className="p-4 bg-grotto-50 border-b border-grotto-100">
                <h4 className="font-semibold text-grotto-800">{project.name}</h4>
                <p className="text-sm text-stone-500 mt-1">{project.grottoName}</p>
              </div>
              <div className="p-4">
                <div className="flex gap-4 mb-4">
                  <div className="flex-1">
                    <p className="text-xs text-stone-400 mb-2 text-center">修复前</p>
                    <img src={`https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=ancient%20grotto%20mural%20before%20restoration%20damaged%20weathered&image_size=square`} alt="修复前" className="w-full h-32 object-cover rounded-lg" />
                  </div>
                  <div className="flex items-center"><ChevronRight className="text-stone-300" size={24} /></div>
                  <div className="flex-1">
                    <p className="text-xs text-stone-400 mb-2 text-center">修复后</p>
                    <img src={`https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=ancient%20grotto%20mural%20after%20professional%20restoration%20beautiful%20preserved&image_size=square`} alt="修复后" className="w-full h-32 object-cover rounded-lg" />
                  </div>
                </div>
                <div className="bg-green-50 border border-green-100 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="text-green-600" size={18} />
                    <span className="font-medium text-green-800">评估结果：优秀</span>
                  </div>
                  <p className="text-sm text-green-700">修复工艺符合文物保护规范，病害得到有效治理，文物外观和结构安全性显著提升。</p>
                  <div className="flex items-center gap-4 mt-3 pt-3 border-t border-green-100">
                    <div><p className="text-xs text-green-600">病害消除率</p><p className="font-bold text-green-800">95%</p></div>
                    <div><p className="text-xs text-green-600">结构稳定性</p><p className="font-bold text-green-800">良好</p></div>
                    <div><p className="text-xs text-green-600">修复质量</p><p className="font-bold text-green-800">一级</p></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {detailProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50" onClick={() => setDetailProject(null)} />
          <div className="relative bg-white rounded-xl w-full max-w-3xl max-h-[90vh] overflow-hidden shadow-2xl animate-slide-up">
            <div className="flex items-center justify-between px-6 py-4 border-b border-grotto-100 bg-grotto-50">
              <div>
                <h2 className="text-lg font-bold text-grotto-800 font-serif">{detailProject.name}</h2>
                <div className="flex items-center gap-3 mt-1 text-sm text-stone-500">
                  <span className="flex items-center gap-1"><MapPin size={14} />{detailProject.grottoName}</span>
                  <StatusBadge status={restorationStatusText[detailProject.status]} type={statusTypeMap[detailProject.status]} showIcon={false} />
                </div>
              </div>
              <button onClick={() => setDetailProject(null)} className="p-2 rounded-lg hover:bg-grotto-100 transition-colors">
                <X size={20} className="text-stone-500" />
              </button>
            </div>

            <div className="overflow-y-auto max-h-[calc(90vh-80px)] p-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-grotto-50 rounded-lg p-3 text-center">
                  <p className="text-xs text-stone-500">进度</p>
                  <p className="text-xl font-bold text-grotto-700">{detailProject.progress}%</p>
                </div>
                <div className="bg-grotto-50 rounded-lg p-3 text-center">
                  <p className="text-xs text-stone-500">负责人</p>
                  <p className="text-sm font-medium text-grotto-800 mt-1">{detailProject.manager}</p>
                </div>
                <div className="bg-grotto-50 rounded-lg p-3 text-center">
                  <p className="text-xs text-stone-500">预算</p>
                  <p className="text-sm font-medium text-grotto-800 mt-1">¥{detailProject.budget.toLocaleString()}</p>
                </div>
                <div className="bg-grotto-50 rounded-lg p-3 text-center">
                  <p className="text-xs text-stone-500">工期</p>
                  <p className="text-xs font-medium text-grotto-800 mt-1">{detailProject.startDate} ~ {detailProject.endDate}</p>
                </div>
              </div>

              <ProgressBar value={detailProject.progress} className="mb-6" />

              <div className="mb-6">
                <h3 className="text-base font-semibold text-grotto-800 font-serif mb-2">项目描述</h3>
                <p className="text-sm text-stone-600 leading-relaxed">{detailProject.description}</p>
              </div>

              <div className="mb-6">
                <h3 className="text-base font-semibold text-grotto-800 font-serif mb-2">使用材料</h3>
                <div className="flex flex-wrap gap-2">
                  {detailProject.materials.map((m, i) => (
                    <span key={i} className="px-3 py-1.5 bg-grotto-100 text-grotto-700 rounded-full text-xs font-medium">{m}</span>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <h3 className="text-base font-semibold text-grotto-800 font-serif mb-4 flex items-center gap-2">
                  <FileText className="text-grotto-600" size={18} />
                  阶段验收记录
                </h3>
                <div className="relative">
                  <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-grotto-200" />
                  <div className="space-y-6">
                    {phases.map((phase, index) => (
                      <div key={phase.id} className="relative pl-16">
                        <div className={cn(
                          'absolute left-4 w-5 h-5 rounded-full border-4 -translate-x-1/2 top-4',
                          phase.status === 'completed' ? 'bg-green-500 border-green-100' :
                          phase.status === 'in-progress' ? 'bg-grotto-600 border-grotto-100' :
                          'bg-stone-300 border-stone-100'
                        )} />
                        <div className={cn(
                          'rounded-xl p-5 border',
                          phase.status === 'completed' ? 'bg-green-50/50 border-green-200' :
                          phase.status === 'in-progress' ? 'bg-grotto-50 border-grotto-200' :
                          'bg-stone-50 border-stone-200'
                        )}>
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <h4 className="font-semibold text-grotto-800">{phase.name}</h4>
                              <div className="flex items-center gap-3 mt-1 text-xs text-stone-500">
                                <span className="flex items-center gap-1"><Calendar size={12} />{phase.startDate} ~ {phase.endDate || '进行中'}</span>
                                <span className="flex items-center gap-1"><User size={12} />{phase.responsiblePerson}</span>
                              </div>
                            </div>
                            <StatusBadge
                              status={phase.status === 'completed' ? '已完成' : phase.status === 'in-progress' ? '进行中' : '待开始'}
                              type={phase.status === 'completed' ? 'success' : phase.status === 'in-progress' ? 'info' : 'default'}
                            />
                          </div>

                          <p className="text-sm text-stone-600 mb-3">{phase.description}</p>

                          <ProgressBar value={phase.progress} size="sm" showPercentage className="mb-3" />

                          <div className="flex gap-4">
                            <img src={phase.imageUrl} alt={phase.name} className="w-24 h-24 rounded-lg object-cover flex-shrink-0 border border-grotto-100" />
                            <div className="flex-1">
                              {phase.materials.length > 0 && (
                                <div className="mb-2">
                                  <p className="text-xs font-medium text-stone-600 mb-1">材料用量</p>
                                  <div className="flex flex-wrap gap-1.5">
                                    {phase.materials.map((m, mi) => (
                                      <span key={mi} className="px-2 py-0.5 bg-white border border-grotto-200 rounded text-xs text-stone-600">
                                        {m.name}: {m.amount}{m.unit}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>

                          {phase.acceptanceConclusion && (
                            <div className={cn(
                              'mt-3 p-3 rounded-lg border',
                              phase.status === 'completed' ? 'bg-green-50 border-green-200' : 'bg-yellow-50 border-yellow-200'
                            )}>
                              <div className="flex items-center gap-2 mb-1">
                                {phase.status === 'completed' ? <CheckCircle className="text-green-600" size={14} /> : <Clock className="text-yellow-600" size={14} />}
                                <span className="text-xs font-semibold text-grotto-800">验收结论</span>
                              </div>
                              <p className="text-xs text-stone-700">{phase.acceptanceConclusion}</p>
                              <div className="flex items-center gap-3 mt-2 text-xs text-stone-500">
                                <span>验收日期: {phase.acceptanceDate}</span>
                                <span>验收人: {phase.acceptancePerson}</span>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {detailProject.records.length > 0 && (
                <div>
                  <h3 className="text-base font-semibold text-grotto-800 font-serif mb-4">修复记录</h3>
                  <div className="space-y-3">
                    {detailProject.records.map(record => (
                      <div key={record.id} className="flex gap-4 p-3 rounded-lg border border-grotto-100">
                        <img src={record.imageUrl} alt={record.content} className="w-20 h-20 rounded-lg object-cover flex-shrink-0" />
                        <div className="flex-1">
                          <p className="text-sm text-grotto-800 font-medium">{record.content}</p>
                          <div className="flex items-center gap-3 mt-2 text-xs text-stone-500">
                            <span>{record.date}</span>
                            <span>操作人：{record.operator}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RestorationManagement;
