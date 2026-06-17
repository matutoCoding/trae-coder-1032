import { useState, useMemo } from 'react';
import { Thermometer, Droplets, Sun, Wind, AlertTriangle, CheckCircle, Clock, Bell, Activity } from 'lucide-react';
import GaugeChart from '@/components/charts/GaugeChart';
import LineChart from '@/components/charts/LineChart';
import AreaChart from '@/components/charts/AreaChart';
import BarChart from '@/components/charts/BarChart';
import { StatCard } from '@/components/ui/StatCard';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { DataTable } from '@/components/ui/DataTable';
import { mockEnvironmentData, mockWarningRecords, getLatestEnvData } from '@/mock/environment';
import type { Column } from '@/components/ui/DataTable';
import type { EnvironmentData, WarningRecord } from '@/types';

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

const warningLevelText: Record<string, string> = {
  info: '提示',
  warning: '警告',
  danger: '危险',
};

const warningStatusText: Record<string, string> = {
  pending: '待处理',
  processing: '处理中',
  resolved: '已处理',
};

const EnvironmentMonitor = () => {
  const [selectedGrotto] = useState('g001');
  const [warningRecords, setWarningRecords] = useState<WarningRecord[]>(
    mockWarningRecords.filter(w => w.type === 'environment')
  );

  const latestData = useMemo(() => {
    return getLatestEnvData(selectedGrotto);
  }, [selectedGrotto]);

  const trendData = useMemo(() => {
    const grottoData = mockEnvironmentData
      .filter(d => d.grottoId === selectedGrotto)
      .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
    
    return grottoData.map(d => ({
      time: new Date(d.timestamp).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
      温度: d.temperature,
      湿度: d.humidity,
      光照: d.light,
      CO2: d.co2,
    }));
  }, [selectedGrotto]);

  const grottoComparisonData = useMemo(() => {
    const grottoIds = Object.keys(grottoNames);
    return grottoIds.map(id => {
      const data = getLatestEnvData(id);
      const isTempNormal = data ? data.temperature >= 15 && data.temperature <= 25 : false;
      const isHumidityNormal = data ? data.humidity >= 40 && data.humidity <= 70 : false;
      const isLightNormal = data ? data.light <= 3000 : false;
      const isCo2Normal = data ? data.co2 <= 1000 : false;
      const isAllNormal = isTempNormal && isHumidityNormal && isLightNormal && isCo2Normal;
      
      return {
        id,
        name: grottoNames[id],
        temperature: data?.temperature ?? 0,
        humidity: data?.humidity ?? 0,
        light: data?.light ?? 0,
        co2: data?.co2 ?? 0,
        status: isAllNormal ? 'normal' : 'warning',
        updateTime: data ? new Date(data.timestamp).toLocaleString('zh-CN') : '-',
      };
    });
  }, []);

  const handleWarning = (id: string) => {
    setWarningRecords(prev =>
      prev.map(w =>
        w.id === id
          ? {
              ...w,
              status: 'resolved' as const,
              handleTime: new Date().toISOString(),
              handler: '管理员',
              handleNote: '已采取相应措施，环境参数已恢复正常',
            }
          : w
      )
    );
  };

  const getGaugeStatus = (value: number, min: number, max: number, threshold: number): { status: string; type: 'success' | 'warning' | 'danger' } => {
    if (value < min || value > max) {
      return { status: '异常', type: 'danger' };
    }
    if (value >= threshold) {
      return { status: '偏高', type: 'warning' };
    }
    return { status: '正常', type: 'success' };
  };

  const tempStatus = latestData ? getGaugeStatus(latestData.temperature, 15, 25, 23) : { status: '-', type: 'info' as const };
  const humidityStatus = latestData ? getGaugeStatus(latestData.humidity, 40, 70, 65) : { status: '-', type: 'info' as const };
  const lightStatus = latestData ? getGaugeStatus(latestData.light, 0, 5000, 3000) : { status: '-', type: 'info' as const };
  const co2Status = latestData ? getGaugeStatus(latestData.co2, 400, 2000, 1000) : { status: '-', type: 'info' as const };

  const envWarningColumns: Column<WarningRecord & { levelText: string; statusText: string }>[] = [
    {
      key: 'levelText',
      title: '级别',
      width: '80px',
      render: (_, record) => (
        <StatusBadge
          status={warningLevelText[record.level]}
          type={record.level === 'danger' ? 'danger' : record.level === 'warning' ? 'warning' : 'info'}
        />
      ),
    },
    { key: 'title', title: '预警标题', width: '150px' },
    { key: 'grottoName', title: '所属石窟', width: '120px' },
    { key: 'message', title: '详细信息', width: '200px' },
    {
      key: 'createTime',
      title: '创建时间',
      width: '150px',
      render: (value) => new Date(value as string).toLocaleString('zh-CN'),
    },
    {
      key: 'status',
      title: '状态',
      width: '100px',
      render: (_, record) => (
        <StatusBadge
          status={warningStatusText[record.status]}
          type={record.status === 'resolved' ? 'success' : record.status === 'processing' ? 'warning' : 'danger'}
        />
      ),
    },
    {
      key: 'action',
      title: '操作',
      width: '100px',
      render: (_, record) => (
        record.status !== 'resolved' ? (
          <button
            onClick={() => handleWarning(record.id)}
            className="px-3 py-1 text-xs font-medium text-white bg-grotto-600 rounded-lg hover:bg-grotto-700 transition-colors"
          >
            标记处理
          </button>
        ) : (
          <span className="flex items-center gap-1 text-xs text-green-600">
            <CheckCircle className="w-3.5 h-3.5" />
            已处理
          </span>
        )
      ),
    },
  ];

  const warningTableData = warningRecords.map(w => ({
    ...w,
    levelText: warningLevelText[w.level],
    statusText: warningStatusText[w.status],
  }));

  const grottoColumns: Column<typeof grottoComparisonData[0]>[] = [
    { key: 'name', title: '石窟名称', width: '150px' },
    {
      key: 'temperature',
      title: '温度(°C)',
      width: '100px',
      render: (value, record) => (
        <span className={`font-medium ${
          record.temperature >= 15 && record.temperature <= 25 ? 'text-green-600' : 'text-red-500'
        }`}>
          {value}
        </span>
      ),
    },
    {
      key: 'humidity',
      title: '湿度(%)',
      width: '100px',
      render: (value, record) => (
        <span className={`font-medium ${
          record.humidity >= 40 && record.humidity <= 70 ? 'text-green-600' : 'text-red-500'
        }`}>
          {value}
        </span>
      ),
    },
    {
      key: 'light',
      title: '光照(lux)',
      width: '100px',
      render: (value, record) => (
        <span className={`font-medium ${
          record.light <= 3000 ? 'text-green-600' : 'text-red-500'
        }`}>
          {value}
        </span>
      ),
    },
    {
      key: 'co2',
      title: 'CO2(ppm)',
      width: '100px',
      render: (value, record) => (
        <span className={`font-medium ${
          record.co2 <= 1000 ? 'text-green-600' : 'text-red-500'
        }`}>
          {value}
        </span>
      ),
    },
    {
      key: 'status',
      title: '状态',
      width: '80px',
      render: (_, record) => (
        <StatusBadge
          status={record.status === 'normal' ? '正常' : '异常'}
          type={record.status === 'normal' ? 'success' : 'warning'}
        />
      ),
    },
    { key: 'updateTime', title: '更新时间', width: '150px' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-grotto-800 font-serif mb-2">环境监测中心</h1>
        <p className="text-stone-600">实时监测各石窟环境参数，确保文物保存环境安全稳定</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: '今日预警', value: warningRecords.filter(w => w.status === 'pending').length, unit: '条', icon: Bell, color: 'heritage' as const },
          { title: '在线监测点', value: 8, unit: '个', icon: Activity, color: 'grotto' as const },
          { title: '正常石窟', value: grottoComparisonData.filter(g => g.status === 'normal').length, unit: '处', icon: CheckCircle, color: 'stone' as const },
          { title: '异常石窟', value: grottoComparisonData.filter(g => g.status === 'warning').length, unit: '处', icon: AlertTriangle, color: 'primary' as const },
        ].map((stat, index) => (
          <div key={index} className="animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
            <StatCard {...stat} />
          </div>
        ))}
      </div>

      <div className="grotto-card p-6">
        <h3 className="text-lg font-semibold text-grotto-800 mb-6 font-serif flex items-center gap-2">
          <Activity className="text-grotto-600" size={20} />
          实时环境监测
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Thermometer className="text-red-500" size={18} />
                <span className="text-sm font-medium text-grotto-700">温度</span>
              </div>
              <StatusBadge status={tempStatus.status} type={tempStatus.type} showIcon={false} />
            </div>
            <GaugeChart
              value={latestData?.temperature ?? 0}
              min={15}
              max={25}
              threshold={23}
              color="#CD5C5C"
              height={180}
            />
            <p className="text-xs text-stone-500 mt-2">正常范围: 15°C - 25°C</p>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Droplets className="text-blue-500" size={18} />
                <span className="text-sm font-medium text-grotto-700">湿度</span>
              </div>
              <StatusBadge status={humidityStatus.status} type={humidityStatus.type} showIcon={false} />
            </div>
            <GaugeChart
              value={latestData?.humidity ?? 0}
              min={40}
              max={70}
              threshold={65}
              color="#556B2F"
              height={180}
            />
            <p className="text-xs text-stone-500 mt-2">正常范围: 40% - 70%</p>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Sun className="text-yellow-500" size={18} />
                <span className="text-sm font-medium text-grotto-700">光照</span>
              </div>
              <StatusBadge status={lightStatus.status} type={lightStatus.type} showIcon={false} />
            </div>
            <GaugeChart
              value={latestData?.light ?? 0}
              min={0}
              max={5000}
              threshold={3000}
              color="#B8860B"
              height={180}
            />
            <p className="text-xs text-stone-500 mt-2">阈值: ≤ 3000 lux</p>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Wind className="text-purple-500" size={18} />
                <span className="text-sm font-medium text-grotto-700">CO₂</span>
              </div>
              <StatusBadge status={co2Status.status} type={co2Status.type} showIcon={false} />
            </div>
            <GaugeChart
              value={latestData?.co2 ?? 0}
              min={400}
              max={2000}
              threshold={1000}
              color="#8B4513"
              height={180}
            />
            <p className="text-xs text-stone-500 mt-2">阈值: ≤ 1000 ppm</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="grotto-card p-6">
          <h3 className="text-lg font-semibold text-grotto-800 mb-4 font-serif flex items-center gap-2">
            <Thermometer className="text-grotto-600" size={20} />
            24小时温湿度趋势
          </h3>
          <LineChart
            data={trendData}
            xKey="time"
            yKeys={['温度', '湿度']}
            colors={['#CD5C5C', '#556B2F']}
            height={280}
          />
        </div>

        <div className="grotto-card p-6">
          <h3 className="text-lg font-semibold text-grotto-800 mb-4 font-serif flex items-center gap-2">
            <Sun className="text-grotto-600" size={20} />
            24小时光照强度
          </h3>
          <BarChart
            data={trendData}
            xKey="time"
            yKey="光照"
            color="#B8860B"
            height={280}
          />
        </div>
      </div>

      <div className="grotto-card p-6">
        <h3 className="text-lg font-semibold text-grotto-800 mb-4 font-serif flex items-center gap-2">
          <Wind className="text-grotto-600" size={20} />
          24小时CO₂浓度趋势
        </h3>
        <AreaChart
          data={trendData}
          xKey="time"
          yKey="CO2"
          color="#8B4513"
          height={280}
        />
      </div>

      <div className="grotto-card p-6">
        <h3 className="text-lg font-semibold text-grotto-800 mb-4 font-serif flex items-center gap-2">
          <Activity className="text-grotto-600" size={20} />
          各石窟环境对比
        </h3>
        <DataTable
          columns={grottoColumns}
          data={grottoComparisonData}
          hoverable
          striped
        />
      </div>

      <div className="grotto-card p-6">
        <h3 className="text-lg font-semibold text-grotto-800 mb-4 font-serif flex items-center gap-2">
          <Bell className="text-grotto-600" size={20} />
          环境预警记录
        </h3>
        <DataTable
          columns={envWarningColumns}
          data={warningTableData}
          hoverable
          striped
        />
      </div>
    </div>
  );
};

export default EnvironmentMonitor;
