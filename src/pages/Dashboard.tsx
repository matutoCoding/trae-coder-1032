import { Landmark, Activity, Thermometer, Users, Box, BookOpen, Bell, Archive, TrendingUp, TrendingDown, AlertTriangle, CheckCircle, Clock, BarChart3 } from 'lucide-react';
import { StatCard } from '@/components/ui/StatCard';
import LineChart from '@/components/charts/LineChart';
import AreaChart from '@/components/charts/AreaChart';
import BarChart from '@/components/charts/BarChart';
import PieChart from '@/components/charts/PieChart';
import { DataTable } from '@/components/ui/DataTable';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { mockGrottoes, mockDiseaseRecords, mockWarningRecords, mockVisitorStatistics, diseaseTypeText, diseaseLevelText, warningLevelText } from '@/mock';
import type { Column } from '@/components/ui/DataTable';
import type { DiseaseRecord, WarningRecord } from '@/types';

const Dashboard = () => {
  const iconMap: Record<string, typeof Landmark> = {
    Landmark,
    Archive,
    Bell,
    Users,
    Activity,
    Box,
  };

  const statData = [
    { title: '石窟总数', value: mockGrottoes.length, unit: '处', trend: 0, icon: Landmark, color: 'grotto' as const },
    { title: '文物总数', value: 763, unit: '件', trend: 12, trendType: 'up' as const, icon: Archive, color: 'stone' as const },
    { title: '监测预警', value: mockWarningRecords.filter(w => w.status === 'pending').length, unit: '条', trend: -3, trendType: 'down' as const, icon: Bell, color: 'heritage' as const },
    { title: '今日游客', value: 428, unit: '人', trend: 8, trendType: 'up' as const, icon: Users, color: 'primary' as const },
    { title: '病害记录', value: mockDiseaseRecords.length, unit: '条', trend: 2, trendType: 'up' as const, icon: Activity, color: 'grotto' as const },
    { title: '修复项目', value: 5, unit: '个', trend: 1, trendType: 'up' as const, icon: Box, color: 'stone' as const },
  ];

  const envTrendData = Array.from({ length: 24 }, (_, i) => ({
    time: `${i.toString().padStart(2, '0')}:00`,
    temperature: 18 + Math.sin(i / 4) * 5 + Math.random() * 2,
    humidity: 55 + Math.cos(i / 5) * 10 + Math.random() * 5,
  }));

  const visitorTrendData = mockVisitorStatistics.slice(-7).map(s => ({
    date: s.date.slice(5),
    预约游客: s.reservationCount,
    散客: s.walkInCount,
  }));

  const diseaseTypeData = [
    { name: '风化', value: mockDiseaseRecords.filter(d => d.type === 'weathering').length },
    { name: '裂隙', value: mockDiseaseRecords.filter(d => d.type === 'crack').length },
    { name: '水害', value: mockDiseaseRecords.filter(d => d.type === 'water').length },
    { name: '生物病害', value: mockDiseaseRecords.filter(d => d.type === 'biological').length },
    { name: '结构病害', value: mockDiseaseRecords.filter(d => d.type === 'structural').length },
  ];

  const grottoStatusData = [
    { name: '正常', value: mockGrottoes.filter(g => g.status === 'normal').length },
    { name: '预警', value: mockGrottoes.filter(g => g.status === 'warning').length },
    { name: '修复中', value: mockGrottoes.filter(g => g.status === 'repairing').length },
  ];

  const diseaseColumns: Column<DiseaseRecord & { typeText: string; levelText: string }>[] = [
    { key: 'grottoName', title: '所属石窟', width: 120 },
    { key: 'typeText', title: '病害类型', width: 80 },
    { 
      key: 'levelText', 
      title: '病害等级', 
      width: 80,
      render: (value, record) => (
        <StatusBadge 
          status={value as string}
          type={record.level === 'severe' ? 'danger' : record.level === 'moderate' ? 'warning' : 'info'} 
        />
      ),
    },
    { key: 'location', title: '位置', width: 100 },
    { key: 'discoverDate', title: '发现日期', width: 100 },
  ];

  const diseaseTableData = mockDiseaseRecords.slice(0, 5).map(d => ({
    ...d,
    typeText: diseaseTypeText[d.type],
    levelText: diseaseLevelText[d.level],
  }));

  const warningColumns: Column<WarningRecord & { levelText: string }>[] = [
    { 
      key: 'levelText', 
      title: '级别', 
      width: 60,
      render: (value, record) => (
        <StatusBadge 
          status={value as string}
          type={record.level === 'danger' ? 'danger' : record.level === 'warning' ? 'warning' : 'info'} 
        />
      ),
    },
    { key: 'title', title: '预警标题', width: 150 },
    { key: 'grottoName', title: '所属石窟', width: 100 },
    { key: 'createTime', title: '创建时间', width: 120 },
    { 
      key: 'status', 
      title: '状态', 
      width: 80,
      render: (value) => (
        <span className={`flex items-center gap-1 text-sm ${
          value === 'pending' ? 'text-heritage-brick' : value === 'processing' ? 'text-heritage-ochre' : 'text-heritage-sage'
        }`}>
          {value === 'pending' ? <Clock size={14} /> : value === 'processing' ? <AlertTriangle size={14} /> : <CheckCircle size={14} />}
          {value === 'pending' ? '待处理' : value === 'processing' ? '处理中' : '已解决'}
        </span>
      ),
    },
  ];

  const warningTableData = mockWarningRecords.slice(0, 5).map(w => ({
    ...w,
    levelText: warningLevelText[w.level],
  }));

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-grotto-800 font-serif mb-2">石窟寺文物保护监测中心</h1>
        <p className="text-stone-600">实时监控石窟寺文物状态，全方位保护文化遗产</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {statData.map((stat, index) => (
          <div key={index} className="animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
            <StatCard {...stat} />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="grotto-card p-6">
          <h3 className="text-lg font-semibold text-grotto-800 mb-4 font-serif flex items-center gap-2">
            <Thermometer className="text-grotto-600" size={20} />
            24小时环境趋势
          </h3>
          <LineChart 
            data={envTrendData} 
            xKey="time" 
            yKeys={[{ key: 'temperature', name: '温度(°C)' }, { key: 'humidity', name: '湿度(%)' }]} 
            height={250}
            colors={['#CD5C5C', '#556B2F']}
          />
        </div>

        <div className="grotto-card p-6">
          <h3 className="text-lg font-semibold text-grotto-800 mb-4 font-serif flex items-center gap-2">
            <Users className="text-grotto-600" size={20} />
            近7日游客趋势
          </h3>
          <AreaChart 
            data={visitorTrendData} 
            xKey="date" 
            yKey="预约游客" 
            height={250}
            color="#8B4513"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="grotto-card p-6">
          <h3 className="text-lg font-semibold text-grotto-800 mb-4 font-serif flex items-center gap-2">
            <Activity className="text-grotto-600" size={20} />
            病害类型分布
          </h3>
          <PieChart 
            data={diseaseTypeData} 
            dataKey="value" 
            nameKey="name" 
            height={220}
            colors={['#8B4513', '#B8860B', '#556B2F', '#CD5C5C', '#2F4F4F']}
          />
        </div>

        <div className="grotto-card p-6">
          <h3 className="text-lg font-semibold text-grotto-800 mb-4 font-serif flex items-center gap-2">
            <Landmark className="text-grotto-600" size={20} />
            石窟状态分布
          </h3>
          <PieChart 
            data={grottoStatusData} 
            dataKey="value" 
            nameKey="name" 
            height={220}
            innerRadius={50}
            outerRadius={80}
            colors={['#6B8E23', '#B8860B', '#CD5C5C']}
          />
        </div>

        <div className="grotto-card p-6">
          <h3 className="text-lg font-semibold text-grotto-800 mb-4 font-serif flex items-center gap-2">
            <BarChart3 className="text-grotto-600" size={20} />
            各石窟病害数
          </h3>
          <BarChart 
            data={mockGrottoes.map(g => ({ name: g.name.slice(0, 4), value: g.diseaseCount }))} 
            xKey="name" 
            yKey="value" 
            height={220}
            color="#8B4513"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="grotto-card p-6">
          <h3 className="text-lg font-semibold text-grotto-800 mb-4 font-serif flex items-center gap-2">
            <Activity className="text-grotto-600" size={20} />
            最新病害记录
          </h3>
          <DataTable 
            columns={diseaseColumns} 
            data={diseaseTableData} 
            hoverable
          />
        </div>

        <div className="grotto-card p-6">
          <h3 className="text-lg font-semibold text-grotto-800 mb-4 font-serif flex items-center gap-2">
            <Bell className="text-grotto-600" size={20} />
            最新预警信息
          </h3>
          <DataTable 
            columns={warningColumns} 
            data={warningTableData} 
            hoverable
          />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
