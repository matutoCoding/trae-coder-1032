import { Activity, AlertTriangle, Eye, CheckCircle, MapPin, TrendingUp, BarChart3, PieChart as PieChartIcon } from 'lucide-react';
import { StatCard } from '@/components/ui/StatCard';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { DataTable } from '@/components/ui/DataTable';
import { ProgressBar } from '@/components/ui/ProgressBar';
import LineChart from '@/components/charts/LineChart';
import PieChart from '@/components/charts/PieChart';
import BarChart from '@/components/charts/BarChart';
import { mockDiseaseRecords, mockMonitorPoints, diseaseTypeText, diseaseLevelText, diseaseStatusText, monitorPointTypeText } from '@/mock';
import type { Column } from '@/components/ui/DataTable';
import type { DiseaseRecord, MonitorPoint } from '@/types';

const DiseaseMonitor = () => {
  const totalDiseases = mockDiseaseRecords.length;
  const severeDiseases = mockDiseaseRecords.filter(d => d.level === 'severe').length;
  const monitoringDiseases = mockDiseaseRecords.filter(d => d.status === 'monitoring').length;
  const resolvedDiseases = mockDiseaseRecords.filter(d => d.status === 'resolved').length;

  const diseaseTypeData = [
    { name: '风化', value: mockDiseaseRecords.filter(d => d.type === 'weathering').length },
    { name: '裂隙', value: mockDiseaseRecords.filter(d => d.type === 'crack').length },
    { name: '水害', value: mockDiseaseRecords.filter(d => d.type === 'water').length },
    { name: '生物病害', value: mockDiseaseRecords.filter(d => d.type === 'biological').length },
    { name: '结构病害', value: mockDiseaseRecords.filter(d => d.type === 'structural').length },
  ];

  const diseaseLevelData = [
    { name: '轻度', value: mockDiseaseRecords.filter(d => d.level === 'mild').length },
    { name: '中度', value: mockDiseaseRecords.filter(d => d.level === 'moderate').length },
    { name: '严重', value: mockDiseaseRecords.filter(d => d.level === 'severe').length },
  ];

  const grottoDiseaseData = Object.entries(
    mockDiseaseRecords.reduce((acc, d) => {
      acc[d.grottoName] = (acc[d.grottoName] || 0) + 1;
      return acc;
    }, {} as Record<string, number>)
  ).map(([name, value]) => ({ name: name.slice(0, 6), value }));

  const crackMonitorPoints = mockMonitorPoints.filter(m => m.type === 'crack');
  const selectedCrackPoint = crackMonitorPoints[0];
  const crackTrendData = selectedCrackPoint?.historyData.map(h => ({
    time: h.time,
    裂隙宽度: h.value,
    预警阈值: selectedCrackPoint.threshold.warning,
    告警阈值: selectedCrackPoint.threshold.alarm,
  })) || [];

  const getProgressColor = (status: MonitorPoint['status']): 'success' | 'warning' | 'danger' => {
    if (status === 'alarm') return 'danger';
    if (status === 'warning') return 'warning';
    return 'success';
  };

  const getStatusBadgeType = (status: MonitorPoint['status']): 'success' | 'warning' | 'danger' => {
    if (status === 'alarm') return 'danger';
    if (status === 'warning') return 'warning';
    return 'success';
  };

  const getStatusText = (status: MonitorPoint['status']): string => {
    if (status === 'alarm') return '告警';
    if (status === 'warning') return '预警';
    return '正常';
  };

  const diseaseColumns: Column<DiseaseRecord & { typeText: string; levelText: string; statusText: string }>[] = [
    { key: 'grottoName', title: '所属石窟', width: '15%' },
    { key: 'typeText', title: '病害类型', width: '10%' },
    {
      key: 'levelText',
      title: '病害等级',
      width: '10%',
      render: (_, record) => (
        <StatusBadge
          status={record.levelText}
          type={record.level === 'severe' ? 'danger' : record.level === 'moderate' ? 'warning' : 'info'}
        />
      ),
    },
    { key: 'location', title: '位置', width: '15%' },
    { key: 'discoverDate', title: '发现日期', width: '12%' },
    {
      key: 'statusText',
      title: '状态',
      width: '10%',
      render: (_, record) => (
        <StatusBadge
          status={record.statusText}
          type={record.status === 'resolved' ? 'success' : record.status === 'restoring' ? 'warning' : 'info'}
        />
      ),
    },
    { key: 'description', title: '描述', width: '28%' },
  ];

  const diseaseTableData = mockDiseaseRecords.map(d => ({
    ...d,
    typeText: diseaseTypeText[d.type],
    levelText: diseaseLevelText[d.level],
    statusText: diseaseStatusText[d.status],
  }));

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-grotto-800 font-serif mb-2">病害监测中心</h1>
        <p className="text-stone-600">全方位监测石窟病害状态，实时跟踪修复进度</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="病害总数"
          value={totalDiseases}
          unit="处"
          trend={5}
          trendType="up"
          icon={Activity}
          color="grotto"
        />
        <StatCard
          title="严重病害数"
          value={severeDiseases}
          unit="处"
          trend={-2}
          trendType="down"
          icon={AlertTriangle}
          color="heritage"
        />
        <StatCard
          title="监测中病害数"
          value={monitoringDiseases}
          unit="处"
          trend={3}
          trendType="up"
          icon={Eye}
          color="stone"
        />
        <StatCard
          title="已解决数"
          value={resolvedDiseases}
          unit="处"
          trend={8}
          trendType="up"
          icon={CheckCircle}
          color="primary"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="grotto-card p-6">
          <h3 className="text-lg font-semibold text-grotto-800 mb-4 font-serif flex items-center gap-2">
            <PieChartIcon className="text-grotto-600 w-5 h-5" />
            病害类型分布
          </h3>
          <PieChart
            data={diseaseTypeData}
            dataKey="value"
            nameKey="name"
            height={250}
            colors={['#8B4513', '#B8860B', '#556B2F', '#CD5C5C', '#2F4F4F']}
          />
        </div>

        <div className="grotto-card p-6">
          <h3 className="text-lg font-semibold text-grotto-800 mb-4 font-serif flex items-center gap-2">
            <BarChart3 className="text-grotto-600 w-5 h-5" />
            病害等级分布
          </h3>
          <BarChart
            data={diseaseLevelData}
            xKey="name"
            yKey="value"
            height={250}
            color="#8B4513"
          />
        </div>

        <div className="grotto-card p-6">
          <h3 className="text-lg font-semibold text-grotto-800 mb-4 font-serif flex items-center gap-2">
            <MapPin className="text-grotto-600 w-5 h-5" />
            各石窟病害数对比
          </h3>
          <BarChart
            data={grottoDiseaseData}
            xKey="name"
            yKey="value"
            height={250}
            color="#B8860B"
          />
        </div>
      </div>

      <div className="grotto-card p-6">
        <h3 className="text-lg font-semibold text-grotto-800 mb-4 font-serif flex items-center gap-2">
          <Activity className="text-grotto-600 w-5 h-5" />
          监测点状态
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {mockMonitorPoints.map((point, index) => (
            <div
              key={point.id}
              className="p-4 rounded-xl border border-grotto-100 bg-grotto-50/30 hover:bg-white hover:shadow-md transition-all duration-300 animate-slide-up"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="text-sm font-medium text-grotto-800">{monitorPointTypeText[point.type]}</p>
                  <p className="text-xs text-stone-500 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3" />
                    {point.grottoName.slice(0, 8)}
                  </p>
                </div>
                <StatusBadge
                  status={getStatusText(point.status)}
                  type={getStatusBadgeType(point.status)}
                  showIcon={false}
                />
              </div>
              <div className="mb-3">
                <span className="text-2xl font-bold text-grotto-800">{point.latestValue}</span>
                <span className="text-sm text-stone-500 ml-1">{point.unit}</span>
              </div>
              <ProgressBar
                value={point.latestValue}
                max={point.threshold.alarm}
                color={getProgressColor(point.status)}
                showLabel
                showPercentage={false}
                size="sm"
              />
              <div className="flex justify-between mt-1.5 text-xs text-stone-400">
                <span>预警: {point.threshold.warning}{point.unit}</span>
                <span>告警: {point.threshold.alarm}{point.unit}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grotto-card p-6">
        <h3 className="text-lg font-semibold text-grotto-800 mb-4 font-serif flex items-center gap-2">
          <TrendingUp className="text-grotto-600 w-5 h-5" />
          裂隙监测趋势 - {selectedCrackPoint?.name}
        </h3>
        <LineChart
          data={crackTrendData}
          xKey="time"
          yKeys={['裂隙宽度', '预警阈值', '告警阈值']}
          height={300}
          colors={['#8B4513', '#F59E0B', '#EF4444']}
        />
        <div className="flex justify-center gap-6 mt-4">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
            <span className="text-sm text-stone-600">预警阈值: {selectedCrackPoint?.threshold.warning}{selectedCrackPoint?.unit}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500"></span>
            <span className="text-sm text-stone-600">告警阈值: {selectedCrackPoint?.threshold.alarm}{selectedCrackPoint?.unit}</span>
          </div>
        </div>
      </div>

      <div className="grotto-card p-6">
        <h3 className="text-lg font-semibold text-grotto-800 mb-4 font-serif flex items-center gap-2">
          <Activity className="text-grotto-600 w-5 h-5" />
          病害记录列表
        </h3>
        <DataTable
          columns={diseaseColumns}
          data={diseaseTableData}
          hoverable
          striped
        />
      </div>
    </div>
  );
};

export default DiseaseMonitor;
