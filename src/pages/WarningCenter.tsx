import { useState, useMemo } from 'react';
import { Bell, AlertTriangle, CheckCircle, Clock, Filter, Search, AlertCircle, TrendingUp } from 'lucide-react';
import { StatCard } from '@/components/ui/StatCard';
import { DataTable } from '@/components/ui/DataTable';
import { StatusBadge } from '@/components/ui/StatusBadge';
import PieChart from '@/components/charts/PieChart';
import BarChart from '@/components/charts/BarChart';
import { mockWarningRecords, warningLevelText, warningTypeText, warningStatusText } from '@/mock';
import { useAppStore } from '@/store/useAppStore';
import type { Column } from '@/components/ui/DataTable';
import type { WarningRecord, WarningLevel, WarningType, WarningStatus } from '@/types';

const WarningCenter = () => {
  const { warnings, markWarningAsRead, updateWarningStatus } = useAppStore();
  const [searchText, setSearchText] = useState('');
  const [filterLevel, setFilterLevel] = useState<WarningLevel | 'all'>('all');
  const [filterType, setFilterType] = useState<WarningType | 'all'>('all');
  const [filterStatus, setFilterStatus] = useState<WarningStatus | 'all'>('all');
  const [handleNote, setHandleNote] = useState('');
  const [showHandleModal, setShowHandleModal] = useState(false);
  const [selectedWarning, setSelectedWarning] = useState<WarningRecord | null>(null);

  const filteredWarnings = useMemo(() => {
    return warnings.filter(w => {
      const matchSearch = w.title.includes(searchText) || w.message.includes(searchText) || (w.grottoName?.includes(searchText) ?? false);
      const matchLevel = filterLevel === 'all' || w.level === filterLevel;
      const matchType = filterType === 'all' || w.type === filterType;
      const matchStatus = filterStatus === 'all' || w.status === filterStatus;
      return matchSearch && matchLevel && matchType && matchStatus;
    });
  }, [warnings, searchText, filterLevel, filterType, filterStatus]);

  const statData = [
    { title: '预警总数', value: warnings.length, unit: '条', icon: Bell, color: 'grotto' as const },
    { title: '待处理', value: warnings.filter(w => w.status === 'pending').length, unit: '条', trend: 2, trendType: 'up' as const, icon: Clock, color: 'heritage' as const },
    { title: '处理中', value: warnings.filter(w => w.status === 'processing').length, unit: '条', icon: AlertTriangle, color: 'stone' as const },
    { title: '已解决', value: warnings.filter(w => w.status === 'resolved').length, unit: '条', trend: 5, trendType: 'up' as const, icon: CheckCircle, color: 'primary' as const },
  ];

  const warningLevelData = [
    { name: '提示', value: warnings.filter(w => w.level === 'info').length },
    { name: '警告', value: warnings.filter(w => w.level === 'warning').length },
    { name: '危险', value: warnings.filter(w => w.level === 'danger').length },
  ];

  const warningTypeData = [
    { name: '病害预警', value: warnings.filter(w => w.type === 'disease').length },
    { name: '环境预警', value: warnings.filter(w => w.type === 'environment').length },
    { name: '结构预警', value: warnings.filter(w => w.type === 'structure').length },
    { name: '客流预警', value: warnings.filter(w => w.type === 'visitor').length },
  ];

  const dailyWarningData = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i));
    const dateStr = `${date.getMonth() + 1}/${date.getDate()}`;
    return {
      date: dateStr,
      数量: Math.floor(Math.random() * 5) + 1,
    };
  });

  const handleMarkAsRead = (id: string) => {
    markWarningAsRead(id);
  };

  const openHandleModal = (warning: WarningRecord) => {
    setSelectedWarning(warning);
    setShowHandleModal(true);
    setHandleNote('');
  };

  const handleResolve = () => {
    if (selectedWarning && handleNote.trim()) {
      updateWarningStatus(selectedWarning.id, 'resolved', handleNote);
      setShowHandleModal(false);
      setSelectedWarning(null);
    }
  };

  const columns: Column<WarningRecord & { levelText: string; typeText: string; statusText: string }>[] = [
    { 
      key: 'levelText', 
      title: '级别', 
      width: 80,
      render: (value, record) => (
        <StatusBadge 
          type={record.level === 'danger' ? 'danger' : record.level === 'warning' ? 'warning' : 'info'} 
          status={value as string}
        />
      ),
    },
    { 
      key: 'typeText', 
      title: '类型', 
      width: 100,
      render: (value) => (
        <span className="text-sm text-stone-700">{value}</span>
      ),
    },
    { key: 'title', title: '预警标题', width: 180 },
    { key: 'grottoName', title: '所属石窟', width: 120 },
    { key: 'message', title: '预警内容', width: 200 },
    { key: 'createTime', title: '创建时间', width: 150 },
    { 
      key: 'handler', 
      title: '处理人', 
      width: 100,
      render: (value) => value || '-',
    },
    { 
      key: 'statusText', 
      title: '状态', 
      width: 100,
      render: (value, record) => (
        <span className={`flex items-center gap-1 text-sm ${
          record.status === 'pending' ? 'text-heritage-brick' : record.status === 'processing' ? 'text-heritage-ochre' : 'text-heritage-sage'
        }`}>
          {record.status === 'pending' ? <Clock size={14} /> : record.status === 'processing' ? <AlertTriangle size={14} /> : <CheckCircle size={14} />}
          {value}
        </span>
      ),
    },
    { 
      key: 'action', 
      title: '操作', 
      width: 150,
      render: (_, record) => (
        <div className="flex gap-2">
          {record.status === 'pending' && (
            <button 
              onClick={() => handleMarkAsRead(record.id)}
              className="px-3 py-1 text-xs bg-stone-500 text-white rounded hover:bg-stone-600 transition-colors"
            >
              标记已读
            </button>
          )}
          {record.status !== 'resolved' && (
            <button 
              onClick={() => openHandleModal(record)}
              className="px-3 py-1 text-xs bg-grotto-600 text-white rounded hover:bg-grotto-700 transition-colors"
            >
              处理
            </button>
          )}
        </div>
      ),
    },
  ];

  const tableData = filteredWarnings.map(w => ({
    ...w,
    levelText: warningLevelText[w.level],
    typeText: warningTypeText[w.type],
    statusText: warningStatusText[w.status],
  }));

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-grotto-800 font-serif mb-2 flex items-center gap-3">
          <Bell className="text-grotto-600" size={28} />
          监测预警中心
        </h1>
        <p className="text-stone-600">实时监控各类预警信息，及时处理文物保护风险</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statData.map((stat, index) => (
          <div key={index} className="animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
            <StatCard {...stat} />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="grotto-card p-6">
          <h3 className="text-lg font-semibold text-grotto-800 mb-4 font-serif flex items-center gap-2">
            <AlertCircle className="text-grotto-600" size={20} />
            预警级别分布
          </h3>
          <PieChart 
            data={warningLevelData} 
            dataKey="value" 
            nameKey="name" 
            height={220}
            colors={['#556B2F', '#B8860B', '#CD5C5C']}
          />
        </div>

        <div className="grotto-card p-6">
          <h3 className="text-lg font-semibold text-grotto-800 mb-4 font-serif flex items-center gap-2">
            <Filter className="text-grotto-600" size={20} />
            预警类型分布
          </h3>
          <PieChart 
            data={warningTypeData} 
            dataKey="value" 
            nameKey="name" 
            height={220}
            innerRadius={50}
            outerRadius={80}
            colors={['#8B4513', '#556B2F', '#2F4F4F', '#B8860B']}
          />
        </div>

        <div className="grotto-card p-6">
          <h3 className="text-lg font-semibold text-grotto-800 mb-4 font-serif flex items-center gap-2">
            <TrendingUp className="text-grotto-600" size={20} />
            近7日预警趋势
          </h3>
          <BarChart 
            data={dailyWarningData} 
            xKey="date" 
            yKey="数量" 
            height={220}
            color="#8B4513"
          />
        </div>
      </div>

      <div className="grotto-card p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <h3 className="text-lg font-semibold text-grotto-800 font-serif">预警记录列表</h3>
          <div className="flex flex-wrap gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" size={16} />
              <input
                type="text"
                placeholder="搜索预警..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                className="grotto-input pl-9 w-48"
              />
            </div>
            <select 
              value={filterLevel} 
              onChange={(e) => setFilterLevel(e.target.value as WarningLevel | 'all')}
              className="grotto-input w-32"
            >
              <option value="all">全部级别</option>
              <option value="info">提示</option>
              <option value="warning">警告</option>
              <option value="danger">危险</option>
            </select>
            <select 
              value={filterType} 
              onChange={(e) => setFilterType(e.target.value as WarningType | 'all')}
              className="grotto-input w-32"
            >
              <option value="all">全部类型</option>
              <option value="disease">病害预警</option>
              <option value="environment">环境预警</option>
              <option value="structure">结构预警</option>
              <option value="visitor">客流预警</option>
            </select>
            <select 
              value={filterStatus} 
              onChange={(e) => setFilterStatus(e.target.value as WarningStatus | 'all')}
              className="grotto-input w-32"
            >
              <option value="all">全部状态</option>
              <option value="pending">待处理</option>
              <option value="processing">处理中</option>
              <option value="resolved">已解决</option>
            </select>
          </div>
        </div>

        <DataTable 
          columns={columns} 
          data={tableData} 
          hoverable
          emptyText="暂无预警记录"
        />
      </div>

      {showHandleModal && selectedWarning && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 animate-fade-in">
          <div className="bg-white rounded-xl p-6 w-full max-w-lg shadow-2xl animate-slide-up">
            <h3 className="text-xl font-bold text-grotto-800 mb-4 font-serif">处理预警</h3>
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-stone-600 mb-1">预警标题</label>
                <p className="text-grotto-800">{selectedWarning.title}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-600 mb-1">预警内容</label>
                <p className="text-stone-700">{selectedWarning.message}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-600 mb-1">处理备注</label>
                <textarea
                  value={handleNote}
                  onChange={(e) => setHandleNote(e.target.value)}
                  placeholder="请输入处理措施和结果..."
                  className="grotto-input h-24 resize-none"
                />
              </div>
            </div>
            <div className="flex gap-3 justify-end">
              <button 
                onClick={() => setShowHandleModal(false)}
                className="grotto-btn-outline"
              >
                取消
              </button>
              <button 
                onClick={handleResolve}
                disabled={!handleNote.trim()}
                className="grotto-btn-primary"
              >
                确认解决
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WarningCenter;
