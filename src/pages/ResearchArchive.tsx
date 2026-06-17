import { useState, useMemo } from 'react';
import { BookOpen, FileText, Award, Users, Calendar, Building2, Quote, ChevronRight, Clock, CheckCircle2, PauseCircle } from 'lucide-react';
import PieChart from '@/components/charts/PieChart';
import BarChart from '@/components/charts/BarChart';
import { StatCard } from '@/components/ui/StatCard';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { DataTable } from '@/components/ui/DataTable';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { mockResearchProjects, mockResearchPapers, researchStatusText } from '@/mock';
import type { ResearchProject, ResearchPaper } from '@/types';
import type { Column } from '@/components/ui/DataTable';
import { cn } from '@/lib/utils';

const ResearchArchive = () => {
  const [activeTab, setActiveTab] = useState<'projects' | 'papers' | 'standards'>('projects');

  const stats = useMemo(() => {
    const totalProjects = mockResearchProjects.length;
    const publishedPapers = mockResearchPapers.length;
    const ongoingProjects = mockResearchProjects.filter(p => p.status === 'ongoing').length;
    const researchers = new Set(mockResearchProjects.map(p => p.researcher)).size;
    return { totalProjects, publishedPapers, ongoingProjects, researchers };
  }, []);

  const researchFieldDistribution = useMemo(() => {
    const fieldCounts: Record<string, number> = {};
    mockResearchProjects.forEach(project => {
      project.keywords.forEach(keyword => {
        fieldCounts[keyword] = (fieldCounts[keyword] || 0) + 1;
      });
    });
    return Object.entries(fieldCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([name, value]) => ({ name, value }));
  }, []);

  const projectTimeline = useMemo(() => {
    return [...mockResearchProjects]
      .sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime())
      .map(project => {
        const start = new Date(project.startDate);
        const end = new Date(project.endDate);
        const now = new Date();
        const totalDuration = end.getTime() - start.getTime();
        const elapsed = Math.min(now.getTime() - start.getTime(), totalDuration);
        const progress = Math.round((elapsed / totalDuration) * 100);
        return { ...project, calculatedProgress: Math.min(progress, 100) };
      });
  }, []);

  const yearlyPublications = useMemo(() => {
    const yearCounts: Record<string, number> = {};
    mockResearchPapers.forEach(paper => {
      const year = paper.publishDate.split('-')[0];
      yearCounts[year] = (yearCounts[year] || 0) + 1;
    });
    return Object.entries(yearCounts)
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([year, count]) => ({ year, count }));
  }, []);

  const projectStatusTypeMap: Record<string, 'success' | 'warning' | 'info'> = {
    completed: 'success',
    ongoing: 'warning',
    suspended: 'info',
  };

  const projectColumns: Column<ResearchProject & { statusText: string; budgetText: string; calculatedProgress: number }>[] = [
    {
      key: 'name',
      title: '项目名称',
      width: '280px',
      render: (value) => (
        <span className="font-medium text-stone-800 line-clamp-2">{value as string}</span>
      ),
    },
    {
      key: 'researcher',
      title: '负责人',
      width: '100px',
    },
    {
      key: 'institution',
      title: '承担单位',
      width: '180px',
      render: (value) => (
        <div className="flex items-center gap-1.5">
          <Building2 className="w-3.5 h-3.5 text-grotto-400" />
          <span className="text-stone-600 text-sm">{value as string}</span>
        </div>
      ),
    },
    {
      key: 'statusText',
      title: '状态',
      width: '100px',
      render: (value, row) => (
        <StatusBadge
          status={value as string}
          type={projectStatusTypeMap[row.status]}
          showIcon={false}
        />
      ),
    },
    {
      key: 'calculatedProgress',
      title: '研究进度',
      width: '180px',
      render: (_, row) => (
        <ProgressBar
          value={row.calculatedProgress}
          color={row.status === 'completed' ? 'success' : row.status === 'ongoing' ? 'grotto' : 'stone'}
          size="sm"
          showPercentage
        />
      ),
    },
    {
      key: 'budgetText',
      title: '经费',
      width: '100px',
      render: (value) => (
        <span className="text-grotto-700 font-medium">{value as string}</span>
      ),
    },
    {
      key: 'startDate',
      title: '开始时间',
      width: '120px',
    },
  ];

  const projectTableData = projectTimeline.map(p => ({
    ...p,
    statusText: researchStatusText[p.status],
    budgetText: `${(p.budget / 10000).toFixed(0)}万`,
  }));

  const paperColumns: Column<ResearchPaper & { authorsText: string; citations: number }>[] = [
    {
      key: 'title',
      title: '论文标题',
      width: '320px',
      render: (value) => (
        <span className="font-medium text-stone-800 line-clamp-2">{value as string}</span>
      ),
    },
    {
      key: 'authorsText',
      title: '作者',
      width: '180px',
      render: (value) => (
        <span className="text-stone-600 text-sm">{value as string}</span>
      ),
    },
    {
      key: 'journal',
      title: '期刊',
      width: '180px',
      render: (value) => (
        <div className="flex items-center gap-1.5">
          <BookOpen className="w-3.5 h-3.5 text-grotto-400" />
          <span className="text-stone-600 text-sm">{value as string}</span>
        </div>
      ),
    },
    {
      key: 'citations',
      title: '引用数',
      width: '100px',
      render: (value) => (
        <div className="flex items-center gap-1">
          <Quote className="w-3.5 h-3.5 text-grotto-400" />
          <span className="text-grotto-700 font-bold">{value as number}</span>
        </div>
      ),
    },
    {
      key: 'publishDate',
      title: '发表日期',
      width: '120px',
    },
  ];

  const paperTableData = mockResearchPapers.map((p, index) => ({
    ...p,
    authorsText: p.authors.join(', '),
    citations: Math.floor(Math.random() * 50) + 5,
  }));

  const timelineStatusIcon: Record<string, typeof CheckCircle2> = {
    completed: CheckCircle2,
    ongoing: Clock,
    suspended: PauseCircle,
  };

  const timelineStatusColor: Record<string, string> = {
    completed: 'bg-green-500 border-green-500',
    ongoing: 'bg-grotto-600 border-grotto-600',
    suspended: 'bg-stone-400 border-stone-400',
  };

  return (
    <div className="min-h-screen bg-pattern-grotto animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-grotto-800 font-serif mb-2 text-shadow">
            科研档案
          </h1>
          <p className="text-stone-600">
            石窟保护研究成果与学术贡献展示
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="科研项目数"
            value={stats.totalProjects}
            unit="项"
            trend={6}
            trendType="up"
            icon={FileText}
            color="grotto"
          />
          <StatCard
            title="已发表论文"
            value={stats.publishedPapers}
            unit="篇"
            trend={18}
            trendType="up"
            icon={BookOpen}
            color="stone"
          />
          <StatCard
            title="在研项目"
            value={stats.ongoingProjects}
            unit="项"
            trend={3}
            trendType="up"
            icon={Award}
            color="heritage"
          />
          <StatCard
            title="研究人员"
            value={stats.researchers}
            unit="人"
            trend={4}
            trendType="up"
            icon={Users}
            color="primary"
          />
        </div>

        <div className="flex gap-1 mb-6 bg-white rounded-xl p-1 shadow-card border border-grotto-100 w-fit">
          <button
            onClick={() => setActiveTab('projects')}
            className={cn(
              'flex items-center gap-2 px-6 py-2.5 rounded-lg font-medium transition-all duration-300',
              activeTab === 'projects'
                ? 'bg-grotto-600 text-white shadow-md'
                : 'text-stone-600 hover:bg-grotto-50'
            )}
          >
            <FileText className="w-4 h-4" />
            科研项目
            <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full">
              {mockResearchProjects.length}
            </span>
          </button>
          <button
            onClick={() => setActiveTab('papers')}
            className={cn(
              'flex items-center gap-2 px-6 py-2.5 rounded-lg font-medium transition-all duration-300',
              activeTab === 'papers'
                ? 'bg-grotto-600 text-white shadow-md'
                : 'text-stone-600 hover:bg-grotto-50'
            )}
          >
            <BookOpen className="w-4 h-4" />
            学术论文
            <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full">
              {mockResearchPapers.length}
            </span>
          </button>
          <button
            onClick={() => setActiveTab('standards')}
            className={cn(
              'flex items-center gap-2 px-6 py-2.5 rounded-lg font-medium transition-all duration-300',
              activeTab === 'standards'
                ? 'bg-grotto-600 text-white shadow-md'
                : 'text-stone-600 hover:bg-grotto-50'
            )}
          >
            <Award className="w-4 h-4" />
            保护标准
          </button>
        </div>

        {activeTab === 'projects' && (
          <div className="space-y-6 animate-fade-in">
            <div className="grotto-card p-6">
              <h2 className="text-xl font-bold text-grotto-800 font-serif mb-6">
                科研项目列表
              </h2>
              <DataTable
                columns={projectColumns as unknown as Column<Record<string, unknown>>[]}
                data={projectTableData}
                hoverable
                striped
                emptyText="暂无科研项目"
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <div className="grotto-card p-6">
                  <h2 className="text-xl font-bold text-grotto-800 font-serif mb-6">
                    项目时间线
                  </h2>
                  <div className="relative">
                    <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-grotto-200" />
                    <div className="space-y-6">
                      {projectTimeline.map((project, index) => {
                        const StatusIcon = timelineStatusIcon[project.status] || Clock;
                        return (
                          <div
                            key={project.id}
                            className="relative pl-12 animate-slide-up"
                            style={{ animationDelay: `${index * 0.1}s` }}
                          >
                            <div className={cn(
                              'absolute left-0 w-8 h-8 rounded-full border-4 bg-white flex items-center justify-center',
                              timelineStatusColor[project.status]
                            )}>
                              <StatusIcon className="w-4 h-4 text-white" />
                            </div>
                            <div className="grotto-card p-4 hover:shadow-md transition-shadow">
                              <div className="flex items-start justify-between mb-2">
                                <h3 className="font-bold text-grotto-800">
                                  {project.name}
                                </h3>
                                <StatusBadge
                                  status={researchStatusText[project.status]}
                                  type={projectStatusTypeMap[project.status]}
                                  showIcon={false}
                                />
                              </div>
                              <div className="flex items-center gap-4 text-sm text-stone-500 mb-3">
                                <span className="flex items-center gap-1">
                                  <Users className="w-3.5 h-3.5" />
                                  {project.researcher}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Building2 className="w-3.5 h-3.5" />
                                  {project.institution}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Calendar className="w-3.5 h-3.5" />
                                  {project.startDate} ~ {project.endDate}
                                </span>
                              </div>
                              <p className="text-sm text-stone-500 mb-3 line-clamp-2">
                                {project.description}
                              </p>
                              <div className="flex items-center gap-2">
                                <ProgressBar
                                  value={project.calculatedProgress}
                                  color={project.status === 'completed' ? 'success' : project.status === 'ongoing' ? 'grotto' : 'stone'}
                                  size="sm"
                                  showPercentage
                                />
                                <button className="flex items-center gap-1 text-xs text-grotto-600 hover:text-grotto-800 transition-colors whitespace-nowrap">
                                  详情
                                  <ChevronRight className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-1 space-y-6">
                <div className="grotto-card p-6">
                  <h2 className="text-xl font-bold text-grotto-800 font-serif mb-6">
                    研究领域分布
                  </h2>
                  <PieChart
                    data={researchFieldDistribution}
                    dataKey="value"
                    nameKey="name"
                    height={300}
                    innerRadius={40}
                    outerRadius={80}
                  />
                </div>
                <div className="grotto-card p-6">
                  <h2 className="text-xl font-bold text-grotto-800 font-serif mb-6">
                    年度发文统计
                  </h2>
                  <BarChart
                    data={yearlyPublications}
                    xKey="year"
                    yKey="count"
                    height={220}
                    color="#8B4513"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'papers' && (
          <div className="animate-fade-in">
            <div className="grotto-card p-6">
              <h2 className="text-xl font-bold text-grotto-800 font-serif mb-6">
                学术论文列表
              </h2>
              <DataTable
                columns={paperColumns as unknown as Column<Record<string, unknown>>[]}
                data={paperTableData}
                hoverable
                striped
                emptyText="暂无学术论文"
              />
            </div>
          </div>
        )}

        {activeTab === 'standards' && (
          <div className="animate-fade-in">
            <div className="grotto-card p-6">
              <h2 className="text-xl font-bold text-grotto-800 font-serif mb-6">
                保护标准规范
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { title: '石窟寺数字化保护技术规范', version: 'GB/T 30237-2013', date: '2013-12-31', status: '已发布' },
                  { title: '古建筑保护技术规范', version: 'GB 51017-2014', date: '2014-09-01', status: '已发布' },
                  { title: '壁画保护修复技术规范', version: 'WW/T 0058-2014', date: '2014-04-24', status: '已发布' },
                  { title: '石窟文物保护记录档案规范', version: 'WW/T 0066-2015', date: '2015-07-27', status: '已发布' },
                  { title: '三维激光扫描文物保护规程', version: 'GB/T 39039-2020', date: '2020-07-21', status: '已发布' },
                  { title: '石窟寺环境监测技术规范', version: 'WW/T 0089-2018', date: '2018-11-09', status: '已发布' },
                ].map((standard, index) => (
                  <div
                    key={index}
                    className="grotto-card p-4 hover:shadow-md transition-shadow animate-slide-up cursor-pointer"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <Award className="w-8 h-8 text-grotto-500" />
                      <StatusBadge
                        status={standard.status}
                        type="success"
                        showIcon={false}
                      />
                    </div>
                    <h3 className="font-bold text-grotto-800 mb-2 line-clamp-2">
                      {standard.title}
                    </h3>
                    <div className="text-sm text-stone-500 space-y-1">
                      <p className="font-mono text-grotto-600">{standard.version}</p>
                      <p className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {standard.date}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResearchArchive;
