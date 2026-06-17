import { useState, useMemo } from 'react';
import { Users, Calendar, Clock, CheckCircle, XCircle, TrendingUp, PieChart as PieChartIcon, BarChart3, Gauge, Flame, AlertTriangle, Route, MapPin } from 'lucide-react';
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
import { cn } from '@/lib/utils';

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

const timeSlotOptions = [
  '09:00-10:30',
  '10:30-12:00',
  '13:00-14:30',
  '14:30-16:00',
  '16:00-17:30',
];

const routeOptions: Record<string, { name: string; grottos: string[]; duration: string }> = {
  'classic': { name: '经典路线', grottos: ['g001', 'g002'], duration: '约2小时' },
  'deep': { name: '深度路线', grottos: ['g003', 'g004'], duration: '约3小时' },
  'relax': { name: '休闲路线', grottos: ['g005', 'g006'], duration: '约1.5小时' },
};

const VisitorControl = () => {
  const [activeTab, setActiveTab] = useState<'today' | 'pending' | 'history'>('today');
  const [reservations, setReservations] = useState<VisitorReservation[]>(mockVisitorReservations);
  const [approveModal, setApproveModal] = useState<VisitorReservation | null>(null);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('');
  const [selectedRoute, setSelectedRoute] = useState('');
  const [rejectModal, setRejectModal] = useState<VisitorReservation | null>(null);
  const [rejectReason, setRejectReason] = useState('');
  const [capacityWarning, setCapacityWarning] = useState<VisitorReservation | null>(null);

  const today = new Date().toISOString().split('T')[0];

  const todayVisitors = 428;
  const dailyCapacity = 500;
  const saturationPercent = Math.round((todayVisitors / dailyCapacity) * 100);
  const isNearCapacity = saturationPercent >= 80;
  const isOverCapacity = saturationPercent >= 100;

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

  const getLowHeatGrottos = () => {
    return grottoHeatData.filter(g => g.heatLevel <= 1).map(g => g.fullName);
  };

  const handleOpenApprove = (reservation: VisitorReservation) => {
    if (isOverCapacity) {
      setCapacityWarning(reservation);
      return;
    }
    setApproveModal(reservation);
    setSelectedTimeSlot(timeSlotOptions[0]);
    setSelectedRoute('classic');
  };

  const handleConfirmApprove = () => {
    if (!approveModal) return;
    const route = routeOptions[selectedRoute];
    setReservations(prev =>
      prev.map(r =>
        r.id === approveModal.id
          ? {
              ...r,
              status: 'approved' as const,
              assignedTimeSlot: selectedTimeSlot,
              recommendedRoute: route ? `${route.name}（${route.duration}，包含${route.grottos.map(id => grottoMap[id]).join('、')}）` : '',
              reviewNote: `已分配${selectedTimeSlot}时段`,
            }
          : r
      )
    );
    setApproveModal(null);
  };

  const handleOpenReject = (reservation: VisitorReservation) => {
    setRejectModal(reservation);
    setRejectReason('');
  };

  const handleConfirmReject = () => {
    if (!rejectModal) return;
    setReservations(prev =>
      prev.map(r =>
        r.id === rejectModal.id
          ? { ...r, status: 'rejected' as const, reviewNote: rejectReason || '不符合参观条件' }
          : r
      )
    );
    setRejectModal(null);
  };

  const handleCapacityRedirect = (reservation: VisitorReservation, redirectToLowHeat: boolean) => {
    if (redirectToLowHeat) {
      const lowHeatGrottos = getLowHeatGrottos();
      setReservations(prev =>
        prev.map(r =>
          r.id === reservation.id
            ? {
                ...r,
                status: 'approved' as const,
                assignedTimeSlot: '14:30-16:00',
                recommendedRoute: `分流路线（${lowHeatGrottos.join('、')}）`,
                reviewNote: `当前客流较大，已分流至低热度石窟`,
              }
            : r
        )
      );
    } else {
      setReservations(prev =>
        prev.map(r =>
          r.id === reservation.id
            ? { ...r, status: 'rejected' as const, reviewNote: '当前承载量已满，建议改期参观' }
            : r
        )
      );
    }
    setCapacityWarning(null);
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
      key: 'assignedTimeSlot',
      title: '分配时段',
      width: 130,
      render: (value) => value ? <span className="text-xs text-grotto-700 font-medium">{value as string}</span> : <span className="text-xs text-stone-400">-</span>,
    },
    {
      key: 'action',
      title: '操作',
      width: 160,
      render: (_, record) => (
        record.status === 'pending' ? (
          <div className="flex gap-2">
            <button
              onClick={() => handleOpenApprove(record as VisitorReservation)}
              className="flex items-center gap-1 px-3 py-1 text-xs font-medium text-white bg-green-600 rounded-lg hover:bg-green-700 transition-colors"
            >
              <CheckCircle className="w-3.5 h-3.5" />
              通过
            </button>
            <button
              onClick={() => handleOpenReject(record as VisitorReservation)}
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

      {isNearCapacity && (
        <div className={cn(
          'grotto-card p-4 border-2 flex items-center gap-3',
          isOverCapacity ? 'border-red-400 bg-red-50' : 'border-yellow-400 bg-yellow-50'
        )}>
          <AlertTriangle className={cn('flex-shrink-0', isOverCapacity ? 'text-red-500' : 'text-yellow-500')} size={24} />
          <div>
            <h4 className={cn('font-semibold', isOverCapacity ? 'text-red-800' : 'text-yellow-800')}>
              {isOverCapacity ? '⚠ 承载量已满' : '⚠ 承载量接近上限'}
            </h4>
            <p className={cn('text-sm', isOverCapacity ? 'text-red-700' : 'text-yellow-700')}>
              当前饱和度 {saturationPercent}%，建议将新预约游客分流至低热度石窟或建议改期参观。
              {getLowHeatGrottos().length > 0 && `低热度石窟：${getLowHeatGrottos().join('、')}`}
            </p>
          </div>
        </div>
      )}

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
            <GaugeChart value={saturationPercent} min={0} max={100} threshold={80} color={isOverCapacity ? '#ef4444' : isNearCapacity ? '#f59e0b' : '#B8860B'} height={200} />
            <p className="text-xs text-stone-500 mt-2">
              今日游客 {todayVisitors} 人 / 承载量 {dailyCapacity} 人
            </p>
          </div>

          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="text-grotto-600" size={18} />
              <span className="text-sm font-medium text-grotto-700">实时客流曲线</span>
            </div>
            <LineChart data={realTimeFlowData} xKey="time" yKeys={[{ key: '客流', name: '客流(人)' }]} height={200} colors={['#8B4513']} />
          </div>
        </div>
      </div>

      <div className="grotto-card p-6">
        <h3 className="text-lg font-semibold text-grotto-800 mb-4 font-serif flex items-center gap-2">
          <BarChart3 className="text-grotto-600" size={20} />
          各石窟客流量
        </h3>
        <BarChart data={grottoVisitorData} xKey="name" yKey="游客数" color="#8B4513" height={280} />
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
        <DataTable columns={reservationColumns} data={filteredReservations} hoverable striped />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="grotto-card p-6">
          <h3 className="text-lg font-semibold text-grotto-800 mb-4 font-serif flex items-center gap-2">
            <TrendingUp className="text-grotto-600" size={20} />
            近30天游客趋势
          </h3>
          <AreaChart data={visitorTrendData} xKey="date" yKey="游客数" color="#8B4513" height={280} />
        </div>

        <div className="grotto-card p-6">
          <h3 className="text-lg font-semibold text-grotto-800 mb-4 font-serif flex items-center gap-2">
            <PieChartIcon className="text-grotto-600" size={20} />
            游客类型比例
          </h3>
          <PieChart data={visitorTypeData} dataKey="value" nameKey="name" height={280} colors={['#B8860B', '#8B4513']} />
        </div>
      </div>

      <div className="grotto-card p-6">
        <h3 className="text-lg font-semibold text-grotto-800 mb-4 font-serif flex items-center gap-2">
          <Clock className="text-grotto-600" size={20} />
          各时间段客流分布
        </h3>
        <BarChart data={timeSlotData} xKey="name" yKey="游客数" color="#B8860B" height={280} />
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

      {approveModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 animate-fade-in">
          <div className="bg-white rounded-xl p-6 w-full max-w-lg shadow-2xl animate-slide-up">
            <h3 className="text-xl font-bold text-grotto-800 mb-4 font-serif">审核通过 - 分配参观信息</h3>
            <div className="space-y-4 mb-6">
              <div className="bg-grotto-50 rounded-lg p-3">
                <p className="text-sm text-stone-600">游客: <span className="font-medium text-grotto-800">{approveModal.visitorName}</span></p>
                <p className="text-sm text-stone-600 mt-1">人数: <span className="font-medium text-grotto-800">{approveModal.visitorCount}人</span></p>
                <p className="text-sm text-stone-600 mt-1">原时段: <span className="font-medium text-grotto-800">{approveModal.timeSlot}</span></p>
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">分配参观时段</label>
                <select value={selectedTimeSlot} onChange={e => setSelectedTimeSlot(e.target.value)} className="grotto-input">
                  {timeSlotOptions.map(ts => (
                    <option key={ts} value={ts}>{ts}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">推荐参观路线</label>
                <div className="space-y-2">
                  {Object.entries(routeOptions).map(([key, route]) => (
                    <label key={key} className={cn(
                      'flex items-center gap-3 p-3 rounded-lg border-2 cursor-pointer transition-colors',
                      selectedRoute === key ? 'border-grotto-600 bg-grotto-50' : 'border-grotto-100 hover:border-grotto-300'
                    )}>
                      <input
                        type="radio"
                        name="route"
                        value={key}
                        checked={selectedRoute === key}
                        onChange={e => setSelectedRoute(e.target.value)}
                        className="accent-grotto-600"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <Route size={14} className="text-grotto-600" />
                          <span className="text-sm font-medium text-grotto-800">{route.name}</span>
                          <span className="text-xs text-stone-500">{route.duration}</span>
                        </div>
                        <p className="text-xs text-stone-500 mt-1">
                          {route.grottos.map(id => grottoMap[id]).join(' → ')}
                        </p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex gap-3 justify-end">
              <button onClick={() => setApproveModal(null)} className="grotto-btn-outline">取消</button>
              <button onClick={handleConfirmApprove} className="grotto-btn-primary">确认通过</button>
            </div>
          </div>
        </div>
      )}

      {rejectModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 animate-fade-in">
          <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-2xl animate-slide-up">
            <h3 className="text-xl font-bold text-grotto-800 mb-4 font-serif">拒绝预约</h3>
            <div className="mb-4">
              <p className="text-sm text-stone-600 mb-2">游客: <span className="font-medium text-grotto-800">{rejectModal.visitorName}</span></p>
              <label className="block text-sm font-medium text-stone-700 mb-2">拒绝原因</label>
              <textarea
                value={rejectReason}
                onChange={e => setRejectReason(e.target.value)}
                placeholder="请输入拒绝原因..."
                className="grotto-input h-24 resize-none"
              />
            </div>
            <div className="flex gap-3 justify-end">
              <button onClick={() => setRejectModal(null)} className="grotto-btn-outline">取消</button>
              <button onClick={handleConfirmReject} className="px-4 py-2 rounded-lg font-medium bg-red-500 text-white hover:bg-red-600 transition-colors">确认拒绝</button>
            </div>
          </div>
        </div>
      )}

      {capacityWarning && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 animate-fade-in">
          <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-2xl animate-slide-up">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
                <AlertTriangle className="text-red-500" size={24} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-grotto-800 font-serif">承载量预警</h3>
                <p className="text-sm text-stone-500">当前饱和度已达 {saturationPercent}%</p>
              </div>
            </div>
            <div className="bg-red-50 rounded-lg p-4 mb-4">
              <p className="text-sm text-red-800">
                游客 <span className="font-semibold">{capacityWarning.visitorName}</span>（{capacityWarning.visitorCount}人）的预约申请因承载量接近/达到上限，需要特殊处理。
              </p>
              {getLowHeatGrottos().length > 0 && (
                <p className="text-sm text-red-700 mt-2">
                  当前低热度石窟：{getLowHeatGrottos().join('、')}
                </p>
              )}
            </div>
            <div className="space-y-2">
              {getLowHeatGrottos().length > 0 && (
                <button
                  onClick={() => handleCapacityRedirect(capacityWarning, true)}
                  className="w-full px-4 py-3 rounded-lg font-medium bg-yellow-500 text-white hover:bg-yellow-600 transition-colors flex items-center justify-center gap-2"
                >
                  <Route size={16} />
                  分流至低热度石窟
                </button>
              )}
              <button
                onClick={() => handleCapacityRedirect(capacityWarning, false)}
                className="w-full px-4 py-3 rounded-lg font-medium bg-red-500 text-white hover:bg-red-600 transition-colors flex items-center justify-center gap-2"
              >
                <Calendar size={16} />
                建议改期参观（拒绝）
              </button>
              <button
                onClick={() => setCapacityWarning(null)}
                className="w-full px-4 py-3 rounded-lg font-medium bg-stone-100 text-stone-600 hover:bg-stone-200 transition-colors"
              >
                暂不处理
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VisitorControl;
