import { useState, useMemo } from 'react';
import { Users, Calendar, Clock, CheckCircle, XCircle, TrendingUp, PieChart as PieChartIcon, BarChart3, Gauge, Flame } from 'lucide-react';
import GaugeChart from '@/components/charts/GaugeChart';
import LineChart from '@/components/charts/LineChart';
import AreaChart from '@/components/charts/AreaChart';
import PieChart from '@/components/charts/PieChart';
import BarChart from '@/components/charts/BarChart';
import { StatCard } from '@/components/ui/StatCard';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { DataTable } from '@/components/ui/DataTable';
import { mockVisitorReservations, mockVisitorStatistics, reservationStatusText } from '@/mock';
import type { Column } from '@/components/ui/DataTable';
import type { VisitorReservation } from '@/types';

const grottoMap: Record<string, string> = {
  'g001': '莫高窟第17窟',
  'g002': '莫高窟第96窟',
  'g003': '云冈石窟第20窟',
  'g004': '龙门石窟卢舍那大佛龛',
  'g005': '麦积山石窟第13窟',
  'g006': '大足石刻宝顶山',
};

const grottoHeatColors: Record<number, string> = {
  0: 'bg-green-100 border-green-200',
  1: 'bg-green-200 border-green-300',
  2: 'bg-yellow-200 border-yellow-300',
  3: 'bg-orange-200 border-orange-300',
  4: 'bg-red-200 border-red-300',
  5: 'bg-red-300 border-red-400',
};

const VisitorControl = () => {
  const [activeTab, setActiveTab] = useState<'today' | 'pending' | 'history'>('today');
  const [reservations, setReservations] = useState<VisitorReservation[]>(mockVisitorReservations);

  const today = new Date().toISOString().split('T')[0];

  const todayVisitors = 428;
  const dailyCapacity = 500;
  const saturationPercent = Math.round((todayVisitors / dailyCapacity) * 100);

  const realTimeFlowData = useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => ({
      time: `${(8 + i).toString().padStart(2, '0')}:00`,
      客流: Math.floor(30 + Math.sin(i / 2) * 20 + Math.random() * 15),
    }));
  }, []);

  const grottoVisitorData = useMemo(() => {
    return Object.entries(grottoMap).map(([id, name]) => ({
      name: name.slice(0, 6),
      游客数: Math.floor(50 + Math.random() * 150),
      fullName: name,
      id,
    }));
  }, []);

  const visitorTrendData = useMemo(() => {
    return mockVisitorStatistics.slice(-30).map(s => ({
      date: s.date.slice(5),
      游客数: s.totalVisitors,
    }));
  }, []);

  const visitorTypeData = useMemo(() => {
    const totalReservations = mockVisitorStatistics.reduce((sum, s) => sum + s.reservationCount, 0);
    const totalWalkIns = mockVisitorStatistics.reduce((sum, s) => sum + s.walkInCount, 0);
    return [
      { name: '预约游客', value: totalReservations },
      { name: '散客', value: totalWalkIns },
    ];
  }, []);

  const timeSlotData = useMemo(() => {
    return [
      { name: '08:00-10:00', 游客数: Math.floor(80 + Math.random() * 40) },
      { name: '10:00-12:00', 游客数: Math.floor(120 + Math.random() * 50) },
      { name: '12:00-14:00', 游客数: Math.floor(60 + Math.random() * 30) },
      { name: '14:00-16:00', 游客数: Math.floor(150 + Math.random() * 60) },
      { name: '16:00-18:00', 游客数: Math.floor(100 + Math.random() * 40) },
    ];
  }, []);

  const grottoHeatData = useMemo(() => {
    const maxVisitors = Math.max(...grottoVisitorData.map(g => g.游客数));
    return grottoVisitorData.map(g => ({
      ...g,
      heatLevel: Math.floor((g.游客数 / maxVisitors) * 5),
    }));
  }, [grottoVisitorData]);

  const handleApprove = (id: string) => {
    setReservations(prev =>
      prev.map(r =>
        r.id === id
          ? { ...r, status: 'approved' as const }
          : r
      )
    );
  };

  const handleReject = (id: string) => {
    setReservations(prev =>
      prev.map(r =>
        r.id === id
          ? { ...r, status: 'rejected' as const }
          : r
      )
    );
  };

  const filteredReservations = useMemo(() => {
    const data = (() => {
      switch (activeTab) {
        case 'today':
          return reservations.filter(r => r.visitDate === today);
        case 'pending':
          return reservations.filter(r => r.status === 'pending');
        case 'history':
          return reservations.filter(r => r.status !== 'pending' && r.visitDate < today);
        default:
          return reservations;
      }
    })();
    return data.map(r => ({ ...r })) as (VisitorReservation & Record<string, unknown>)[];
  }, [reservations, activeTab, today]);

  const getStatusType = (status: string): 'success' | 'warning' | 'danger' | 'info' | 'default' => {
    switch (status) {
      case 'approved':
      case 'completed':
        return 'success';
      case 'pending':
        return 'warning';
      case 'rejected':
      case 'cancelled':
        return 'danger';
      default:
        return 'default';
    }
  };

  const reservationColumns: Column<VisitorReservation & Record<string, unknown>>[] = [
    { key: 'visitorName', title: '游客姓名', width: 100 },
    { key: 'phone', title: '手机号', width: 130 },
    { key: 'visitDate', title: '参观日期', width: 120 },
    { key: 'timeSlot', title: '时间段', width: 150 },
    {
      key: 'visitorCount',
      title: '人数',
      width: 80,
      render: (value) => <span className="font-medium text-grotto-700">{value as number}人</span>,
    },
    {
      key: 'status',
      title: '状态',
      width: 100,
      render: (value) => (
        <StatusBadge
          status={reservationStatusText[value as string]}
          type={getStatusType(value as string)}
        />
      ),
    },
    {
      key: 'action',
      title: '操作',
      width: 160,
      render: (_, record) => (
        record.status === 'pending' ? (
          <div className="flex gap-2">
            <button
              onClick={() => handleApprove(record.id)}
              className="flex items-center gap-1 px-3 py-1 text-xs font-medium text-white bg-green-600 rounded-lg hover:bg-green-700 transition-colors"
            >
              <CheckCircle className="w-3.5 h-3.5" />
              通过
            </button>
            <button
              onClick={() => handleReject(record.id)}
              className="flex items-center gap-1 px-3 py-1 text-xs font-medium text-white bg-red-500 rounded-lg hover:bg-red-600 transition-colors"
            >
              <XCircle className="w-3.5 h-3.5" />
              拒绝
            </button>
          </div>
        ) : (
          <span className="text-xs text-stone-400">-</span>
        )
      ),
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-grotto-800 font-serif mb-2">游客管控中心</h1>
        <p className="text-stone-600">实时监控游客流量，合理调配参观资源，保护石窟文物安全</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: '今日游客', value: todayVisitors, unit: '人', trend: 8, trendType: 'up' as const, icon: Users, color: 'primary' as const },
          { title: '日承载量', value: dailyCapacity, unit: '人', icon: Gauge, color: 'grotto' as const },
          { title: '今日预约', value: reservations.filter(r => r.visitDate === today).length, unit: '人', trend: 12, trendType: 'up' as const, icon: Calendar, color: 'stone' as const },
          { title: '待审核', value: reservations.filter(r => r.status === 'pending').length, unit: '条', trend: -5, trendType: 'down' as const, icon: Clock, color: 'heritage' as const },
        ].map((stat, index) => (
          <div key={index} className="animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
            <StatCard {...stat} />
          </div>
        ))}
      </div>

      <div className="grotto-card p-6">
        <h3 className="text-lg font-semibold text-grotto-800 mb-6 font-serif flex items-center gap-2">
          <Gauge className="text-grotto-600" size={20} />
          承载量分析
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Users className="text-grotto-600" size={18} />
              <span className="text-sm font-medium text-grotto-700">当前饱和度</span>
            </div>
            <GaugeChart
              value={saturationPercent}
              min={0}
              max={100}
              threshold={80}
              color="#B8860B"
              height={200}
            />
            <p className="text-xs text-stone-500 mt-2">
              今日游客 {todayVisitors} 人 / 承载量 {dailyCapacity} 人
            </p>
          </div>

          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="text-grotto-600" size={18} />
              <span className="text-sm font-medium text-grotto-700">实时客流曲线</span>
            </div>
            <LineChart
              data={realTimeFlowData}
              xKey="time"
              yKeys={[{ key: '客流', name: '客流(人)' }]}
              height={200}
              colors={['#8B4513']}
            />
          </div>
        </div>
      </div>

      <div className="grotto-card p-6">
        <h3 className="text-lg font-semibold text-grotto-800 mb-4 font-serif flex items-center gap-2">
          <BarChart3 className="text-grotto-600" size={20} />
          各石窟客流量
        </h3>
        <BarChart
          data={grottoVisitorData}
          xKey="name"
          yKey="游客数"
          color="#8B4513"
          height={280}
        />
      </div>

      <div className="grotto-card p-6">
        <h3 className="text-lg font-semibold text-grotto-800 mb-4 font-serif flex items-center gap-2">
          <Calendar className="text-grotto-600" size={20} />
          预约管理
        </h3>
        <div className="flex gap-2 mb-6 border-b border-grotto-100">
          {[
            { key: 'today', label: '今日预约', count: reservations.filter(r => r.visitDate === today).length },
            { key: 'pending', label: '预约审核', count: reservations.filter(r => r.status === 'pending').length },
            { key: 'history', label: '历史预约', count: reservations.filter(r => r.status !== 'pending' && r.visitDate < today).length },
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as 'today' | 'pending' | 'history')}
              className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab.key
                  ? 'border-grotto-600 text-grotto-800'
                  : 'border-transparent text-stone-500 hover:text-grotto-600'
              }`}
            >
              {tab.label}
              <span className="ml-2 px-1.5 py-0.5 text-xs rounded-full bg-grotto-100 text-grotto-600">
                {tab.count}
              </span>
            </button>
          ))}
        </div>
        <DataTable
          columns={reservationColumns}
          data={filteredReservations}
          hoverable
          striped
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="grotto-card p-6">
          <h3 className="text-lg font-semibold text-grotto-800 mb-4 font-serif flex items-center gap-2">
            <TrendingUp className="text-grotto-600" size={20} />
            近30天游客趋势
          </h3>
          <AreaChart
            data={visitorTrendData}
            xKey="date"
            yKey="游客数"
            color="#8B4513"
            height={280}
          />
        </div>

        <div className="grotto-card p-6">
          <h3 className="text-lg font-semibold text-grotto-800 mb-4 font-serif flex items-center gap-2">
            <PieChartIcon className="text-grotto-600" size={20} />
            游客类型比例
          </h3>
          <PieChart
            data={visitorTypeData}
            dataKey="value"
            nameKey="name"
            height={280}
            colors={['#B8860B', '#8B4513']}
          />
        </div>
      </div>

      <div className="grotto-card p-6">
        <h3 className="text-lg font-semibold text-grotto-800 mb-4 font-serif flex items-center gap-2">
          <Clock className="text-grotto-600" size={20} />
          各时间段客流分布
        </h3>
        <BarChart
          data={timeSlotData}
          xKey="name"
          yKey="游客数"
          color="#B8860B"
          height={280}
        />
      </div>

      <div className="grotto-card p-6">
        <h3 className="text-lg font-semibold text-grotto-800 mb-4 font-serif flex items-center gap-2">
          <Flame className="text-grotto-600" size={20} />
          石窟热度排名
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {grottoHeatData
            .sort((a, b) => b.游客数 - a.游客数)
            .map((grotto, index) => (
              <div
                key={grotto.id}
                className={`p-4 rounded-xl border-2 transition-all duration-300 hover:scale-[1.02] ${grottoHeatColors[grotto.heatLevel]}`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 flex items-center justify-center text-xs font-bold rounded-full bg-grotto-600 text-white">
                        {index + 1}
                      </span>
                      <h4 className="font-semibold text-grotto-800">{grotto.fullName}</h4>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-grotto-600">
                    <Users size={14} />
                    <span className="font-bold">{grotto.游客数}</span>
                    <span>人</span>
                  </div>
                </div>
                <div className="mt-3">
                  <div className="flex items-center justify-between text-xs text-stone-500 mb-1">
                    <span>热度等级</span>
                    <span className="font-medium">
                      {grotto.heatLevel === 0 ? '冷清' : grotto.heatLevel <= 2 ? '适中' : grotto.heatLevel <= 4 ? '热门' : '火爆'}
                    </span>
                  </div>
                  <div className="flex gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <div
                        key={i}
                        className={`h-2 flex-1 rounded-full transition-colors duration-300 ${
                          i <= grotto.heatLevel ? 'bg-current' : 'bg-stone-200'
                        }`}
                        style={{
                          color: i <= 2 ? '#22c55e' : i <= 3 ? '#f97316' : '#ef4444',
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default VisitorControl;
