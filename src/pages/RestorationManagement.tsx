import { Hammer, CheckCircle, Wallet, TrendingUp, Clock, User, Calendar, MapPin, ChevronRight, BarChart3, PieChart as PieChartIcon, Image } from 'lucide-react';
import { StatCard } from '@/components/ui/StatCard';
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import LineChart from '@/components/charts/LineChart';
import PieChart from '@/components/charts/PieChart';
import BarChart from '@/components/charts/BarChart';
import { DataTable, Column } from '@/components/ui/DataTable';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { mockRestorationProjects, restorationStatusText } from '@/mock';
import type { RestorationProject, RestorationStatus } from '@/types';

const statusTypeMap: Record<RestorationStatus, 'success' | 'warning' | 'info' | 'danger'> = {
  completed: 'success',
  ongoing: 'info',
  planning: 'warning',
  suspended: 'danger',
};

const RestorationManagement = () => {
  const ongoingProjects = mockRestorationProjects.filter(p => p.status === 'ongoing');
  const completedProjects = mockRestorationProjects.filter(p => p.status === 'completed');
  const totalBudget = mockRestorationProjects.reduce((sum, p) => sum + p.budget, 0);
  const thisYearInvestment = mockRestorationProjects
    .filter(p => p.startDate.startsWith('2024'))
    .reduce((sum, p) => sum + p.budget, 0);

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
        <StatusBadge
          status={value as string}
          type={statusTypeMap[record.status]}
        />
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
  ];

  const projectTableData = mockRestorationProjects.map(p => ({
    ...p,
    statusText: restorationStatusText[p.status],
  }));

  const completedProjectsForEval = mockRestorationProjects.filter(p => p.status === 'completed');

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
                        <span className="flex items-center gap-1">
                          <MapPin size={14} />
                          {project.grottoName}
                        </span>
                        <span className="flex items-center gap-1">
                          <User size={14} />
                          {project.manager}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar size={14} />
                          {project.startDate} ~ {project.endDate}
                        </span>
                      </div>
                    </div>
                    <StatusBadge status="进行中" type="info" />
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
                              <img
                                src={record.imageUrl}
                                alt={record.content}
                                className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                              />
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
        <DataTable
          columns={projectColumns}
          data={projectTableData}
          hoverable
          striped
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="grotto-card p-6">
          <h3 className="text-lg font-semibold text-grotto-800 mb-4 font-serif flex items-center gap-2">
            <PieChartIcon className="text-grotto-600" size={20} />
            修复材料使用占比
          </h3>
          <PieChart
            data={materialUsageData}
            dataKey="usage"
            nameKey="name"
            height={280}
            colors={['#8B4513', '#B8860B', '#C4956A', '#D2B48C', '#6B3410']}
          />
        </div>
        <div className="grotto-card p-6">
          <h3 className="text-lg font-semibold text-grotto-800 mb-4 font-serif flex items-center gap-2">
            <BarChart3 className="text-grotto-600" size={20} />
            各类材料消耗量（kg）
          </h3>
          <BarChart
            data={materialConsumptionData}
            xKey="name"
            yKey="consumption"
            height={280}
            color="#8B4513"
          />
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
                    <img
                      src={`https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=ancient%20grotto%20mural%20before%20restoration%20damaged%20weathered&image_size=square`}
                      alt="修复前"
                      className="w-full h-32 object-cover rounded-lg"
                    />
                  </div>
                  <div className="flex items-center">
                    <ChevronRight className="text-stone-300" size={24} />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-stone-400 mb-2 text-center">修复后</p>
                    <img
                      src={`https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=ancient%20grotto%20mural%20after%20professional%20restoration%20beautiful%20preserved&image_size=square`}
                      alt="修复后"
                      className="w-full h-32 object-cover rounded-lg"
                    />
                  </div>
                </div>
                <div className="bg-green-50 border border-green-100 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="text-green-600" size={18} />
                    <span className="font-medium text-green-800">评估结果：优秀</span>
                  </div>
                  <p className="text-sm text-green-700">
                    修复工艺符合文物保护规范，病害得到有效治理，文物外观和结构安全性显著提升，达到预期保护目标。
                  </p>
                  <div className="flex items-center gap-4 mt-3 pt-3 border-t border-green-100">
                    <div>
                      <p className="text-xs text-green-600">病害消除率</p>
                      <p className="font-bold text-green-800">95%</p>
                    </div>
                    <div>
                      <p className="text-xs text-green-600">结构稳定性</p>
                      <p className="font-bold text-green-800">良好</p>
                    </div>
                    <div>
                      <p className="text-xs text-green-600">修复质量</p>
                      <p className="font-bold text-green-800">一级</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RestorationManagement;
