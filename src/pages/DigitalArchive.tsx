import { useState, useMemo } from 'react';
import { Database, Box, ClipboardList, HardDrive, Eye, Calendar, MapPin, Layers } from 'lucide-react';
import PieChart from '@/components/charts/PieChart';
import { StatCard } from '@/components/ui/StatCard';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { DataTable } from '@/components/ui/DataTable';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { mockDigitalAssets, mockCollectionTasks, assetTypeText, taskTypeText, taskStatusText } from '@/mock';
import type { DigitalAsset, CollectionTask } from '@/types';
import type { Column } from '@/components/ui/DataTable';
import { cn } from '@/lib/utils';

const typeIconMap: Record<string, typeof Box> = {
  photo: Layers,
  '3d-model': Box,
  'point-cloud': Database,
  video: Box,
  scan: Box,
};

const DigitalArchive = () => {
  const [activeTab, setActiveTab] = useState<'assets' | 'tasks' | 'models'>('assets');

  const stats = useMemo(() => {
    const totalAssets = mockDigitalAssets.length;
    const modelCount = mockDigitalAssets.filter(a => a.type === '3d-model').length;
    const taskCount = mockCollectionTasks.length;
    const totalSize = mockDigitalAssets.reduce((sum, a) => sum + a.fileSize, 0);
    return { totalAssets, modelCount, taskCount, totalSize };
  }, []);

  const dataTypeDistribution = useMemo(() => {
    const typeCounts: Record<string, number> = {};
    mockDigitalAssets.forEach(asset => {
      const typeName = assetTypeText[asset.type];
      typeCounts[typeName] = (typeCounts[typeName] || 0) + 1;
    });
    return Object.entries(typeCounts).map(([name, value]) => ({ name, value }));
  }, []);

  const modelAssets = useMemo(() => {
    return mockDigitalAssets.filter(a => a.type === '3d-model');
  }, []);

  const taskStatusTypeMap: Record<string, 'success' | 'warning' | 'info'> = {
    completed: 'success',
    'in-progress': 'warning',
    pending: 'info',
  };

  const taskColumns: Column<CollectionTask & { typeText: string; statusText: string }>[] = [
    {
      key: 'name',
      title: '任务名称',
      width: '240px',
      render: (value) => (
        <span className="font-medium text-stone-800">{value as string}</span>
      ),
    },
    {
      key: 'typeText',
      title: '采集类型',
      width: '100px',
      render: (value) => (
        <span className="grotto-badge bg-grotto-100 text-grotto-700">
          {value as string}
        </span>
      ),
    },
    {
      key: 'statusText',
      title: '状态',
      width: '100px',
      render: (value, row) => (
        <StatusBadge
          status={value as string}
          type={taskStatusTypeMap[row.status]}
          showIcon={false}
        />
      ),
    },
    {
      key: 'progress',
      title: '进度',
      width: '200px',
      render: (value, row) => (
        <ProgressBar
          value={row.progress}
          color={row.status === 'completed' ? 'success' : row.status === 'in-progress' ? 'grotto' : 'stone'}
          size="sm"
          showPercentage
        />
      ),
    },
    {
      key: 'operator',
      title: '负责人',
      width: '100px',
    },
    {
      key: 'startDate',
      title: '开始日期',
      width: '120px',
    },
  ];

  const taskTableData = mockCollectionTasks.map(t => ({
    ...t,
    typeText: taskTypeText[t.type],
    statusText: taskStatusText[t.status],
  }));

  return (
    <div className="min-h-screen bg-pattern-grotto animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-grotto-800 font-serif mb-2 text-shadow">
            数字化档案
          </h1>
          <p className="text-stone-600">
            石窟文物数字化采集与三维重建成果展示
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="数字资产总数"
            value={stats.totalAssets}
            unit="件"
            trend={12}
            trendType="up"
            icon={Database}
            color="grotto"
          />
          <StatCard
            title="三维模型数"
            value={stats.modelCount}
            unit="个"
            trend={8}
            trendType="up"
            icon={Box}
            color="stone"
          />
          <StatCard
            title="采集任务数"
            value={stats.taskCount}
            unit="项"
            trend={5}
            trendType="up"
            icon={ClipboardList}
            color="heritage"
          />
          <StatCard
            title="数据总量"
            value={Math.round(stats.totalSize / 1024 * 10) / 10}
            unit="GB"
            trend={15}
            trendType="up"
            icon={HardDrive}
            color="primary"
          />
        </div>

        <div className="flex gap-1 mb-6 bg-white rounded-xl p-1 shadow-card border border-grotto-100 w-fit">
          <button
            onClick={() => setActiveTab('assets')}
            className={cn(
              'flex items-center gap-2 px-6 py-2.5 rounded-lg font-medium transition-all duration-300',
              activeTab === 'assets'
                ? 'bg-grotto-600 text-white shadow-md'
                : 'text-stone-600 hover:bg-grotto-50'
            )}
          >
            <Database className="w-4 h-4" />
            数字资产
            <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full">
              {mockDigitalAssets.length}
            </span>
          </button>
          <button
            onClick={() => setActiveTab('tasks')}
            className={cn(
              'flex items-center gap-2 px-6 py-2.5 rounded-lg font-medium transition-all duration-300',
              activeTab === 'tasks'
                ? 'bg-grotto-600 text-white shadow-md'
                : 'text-stone-600 hover:bg-grotto-50'
            )}
          >
            <ClipboardList className="w-4 h-4" />
            采集任务
            <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full">
              {mockCollectionTasks.length}
            </span>
          </button>
          <button
            onClick={() => setActiveTab('models')}
            className={cn(
              'flex items-center gap-2 px-6 py-2.5 rounded-lg font-medium transition-all duration-300',
              activeTab === 'models'
                ? 'bg-grotto-600 text-white shadow-md'
                : 'text-stone-600 hover:bg-grotto-50'
            )}
          >
            <Box className="w-4 h-4" />
            三维模型
            <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full">
              {modelAssets.length}
            </span>
          </button>
        </div>

        {activeTab === 'assets' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in">
            <div className="lg:col-span-2">
              <div className="grotto-card p-6">
                <h2 className="text-xl font-bold text-grotto-800 font-serif mb-6">
                  数字资产列表
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                  {mockDigitalAssets.map((asset, index) => {
                    const TypeIcon = typeIconMap[asset.type] || Box;
                    return (
                      <div
                        key={asset.id}
                        className="grotto-card overflow-hidden group cursor-pointer animate-slide-up"
                        style={{ animationDelay: `${index * 0.05}s` }}
                      >
                        <div className="relative h-40 overflow-hidden">
                          <img
                            src={asset.thumbnail}
                            alt={asset.name}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                          <div className="absolute top-3 left-3">
                            <span className="grotto-badge bg-grotto-600/90 text-white text-xs">
                              {assetTypeText[asset.type]}
                            </span>
                          </div>
                          <div className="absolute bottom-3 left-3 right-3">
                            <h3 className="text-white font-medium text-sm line-clamp-1">
                              {asset.name}
                            </h3>
                          </div>
                        </div>
                        <div className="p-4">
                          <div className="flex items-center gap-1.5 text-sm text-stone-500 mb-2">
                            <MapPin className="w-3.5 h-3.5 text-grotto-400" />
                            <span className="line-clamp-1">{asset.grottoName}</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-sm text-stone-500 mb-3">
                            <Calendar className="w-3.5 h-3.5 text-grotto-400" />
                            <span>{asset.createDate}</span>
                          </div>
                          <div className="flex items-center justify-between pt-3 border-t border-grotto-100">
                            <span className="text-xs text-stone-400">
                              {asset.fileSize.toFixed(1)} MB
                            </span>
                            <button className="flex items-center gap-1 text-xs text-grotto-600 hover:text-grotto-800 transition-colors">
                              <Eye className="w-3.5 h-3.5" />
                              预览
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
            <div className="lg:col-span-1">
              <div className="grotto-card p-6">
                <h2 className="text-xl font-bold text-grotto-800 font-serif mb-6">
                  数据类型分布
                </h2>
                <PieChart
                  data={dataTypeDistribution}
                  dataKey="value"
                  nameKey="name"
                  height={320}
                  innerRadius={50}
                  outerRadius={90}
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'tasks' && (
          <div className="animate-fade-in">
            <div className="grotto-card p-6">
              <h2 className="text-xl font-bold text-grotto-800 font-serif mb-6">
                采集任务进度
              </h2>
              <DataTable
                columns={taskColumns as unknown as Column<Record<string, unknown>>[]}
                data={taskTableData}
                hoverable
                striped
                emptyText="暂无采集任务"
              />
            </div>
          </div>
        )}

        {activeTab === 'models' && (
          <div className="animate-fade-in">
            <div className="grotto-card p-6">
              <h2 className="text-xl font-bold text-grotto-800 font-serif mb-6">
                三维模型展示
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {modelAssets.map((model, index) => (
                  <div
                    key={model.id}
                    className="grotto-card overflow-hidden group cursor-pointer animate-slide-up"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="relative h-48 overflow-hidden bg-grotto-50">
                      <img
                        src={model.thumbnail}
                        alt={model.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="w-16 h-16 rounded-full bg-grotto-600/90 flex items-center justify-center">
                          <Eye className="w-8 h-8 text-white" />
                        </div>
                      </div>
                      <div className="absolute bottom-3 left-3 right-3">
                        <h3 className="text-white font-bold text-sm line-clamp-1">
                          {model.name}
                        </h3>
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex items-center gap-1.5 text-sm text-stone-500 mb-2">
                        <MapPin className="w-3.5 h-3.5 text-grotto-400" />
                        <span className="line-clamp-1">{model.grottoName}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-sm text-stone-500 mb-3">
                        <Calendar className="w-3.5 h-3.5 text-grotto-400" />
                        <span>{model.createDate}</span>
                      </div>
                      <div className="flex items-center justify-between pt-3 border-t border-grotto-100">
                        <span className="text-xs text-stone-400">
                          {model.fileSize.toFixed(1)} MB
                        </span>
                        <button className="grotto-btn-secondary text-xs px-3 py-1.5">
                          查看模型
                        </button>
                      </div>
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

export default DigitalArchive;
