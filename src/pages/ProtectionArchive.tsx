import { useState } from 'react';
import { Archive, FileText, Calendar, Download, Eye, BookOpen, Shield, Award, User, BarChart3 } from 'lucide-react';
import { StatCard } from '@/components/ui/StatCard';
import { DataTable } from '@/components/ui/DataTable';
import { StatusBadge } from '@/components/ui/StatusBadge';
import PieChart from '@/components/charts/PieChart';
import BarChart from '@/components/charts/BarChart';
import type { Column } from '@/components/ui/DataTable';

const ProtectionArchive = () => {
  const [activeTab, setActiveTab] = useState<'work-record' | 'policy' | 'annual' | 'standard'>('work-record');

  const statData = [
    { title: '保护工作记录', value: 156, unit: '份', icon: Archive, color: 'grotto' as const },
    { title: '政策文件', value: 48, unit: '份', icon: FileText, color: 'stone' as const },
    { title: '年度报告', value: 12, unit: '份', icon: BookOpen, color: 'heritage' as const },
    { title: '标准规范', value: 23, unit: '份', icon: Shield, color: 'primary' as const },
  ];

  const workTypeData = [
    { name: '日常监测', value: 68 },
    { name: '病害调查', value: 35 },
    { name: '修复工程', value: 24 },
    { name: '学术研究', value: 18 },
    { name: '保护规划', value: 11 },
  ];

  const annualWorkData = Array.from({ length: 5 }, (_, i) => ({
    year: `${2021 + i}年`,
    保护项目: Math.floor(Math.random() * 15) + 8,
    修复文物: Math.floor(Math.random() * 30) + 20,
  }));

  const workRecords = Array.from({ length: 15 }, (_, i) => ({
    id: `wr${i + 1}`,
    title: [
      '莫高窟第17窟日常监测记录',
      '云冈石窟第20窟病害调查报告',
      '龙门石窟卢舍那大佛修复工程验收记录',
      '麦积山石窟东崖加固工程档案',
      '大足石刻宝顶山防水工程记录',
    ][i % 5],
    type: ['日常监测', '病害调查', '修复工程', '学术研究', '保护规划'][i % 5],
    grottoName: ['莫高窟', '云冈石窟', '龙门石窟', '麦积山石窟', '大足石刻'][i % 5],
    date: `2024-${(Math.floor(Math.random() * 12) + 1).toString().padStart(2, '0')}-${(Math.floor(Math.random() * 28) + 1).toString().padStart(2, '0')}`,
    operator: ['张教授', '李工程师', '王研究员', '赵技师', '陈专家'][i % 5],
    status: ['已归档', '已归档', '已归档', '审核中', '已归档'][i % 5],
  }));

  const policyFiles = [
    { id: 'p001', name: '石窟寺保护利用专项规划', type: '国家级规划', date: '2023-06-15', publisher: '国家文物局' },
    { id: 'p002', name: '文物保护工程管理办法', type: '部门规章', date: '2022-11-20', publisher: '文化和旅游部' },
    { id: 'p003', name: '石窟寺安全防范工程技术规范', type: '技术标准', date: '2023-03-08', publisher: '国家标准委' },
    { id: 'p004', name: '数字化保护技术导则', type: '行业规范', date: '2024-01-12', publisher: '中国文化遗产研究院' },
    { id: 'p005', name: '石窟寺开放管理办法', type: '管理规定', date: '2023-09-25', publisher: '国家文物局' },
  ];

  const annualReports = [
    { id: 'a001', year: '2024年度', title: '石窟寺文物保护年度工作报告', date: '2025-01-15', author: '保护研究中心' },
    { id: 'a002', year: '2023年度', title: '石窟寺文物保护年度工作报告', date: '2024-01-20', author: '保护研究中心' },
    { id: 'a003', year: '2022年度', title: '石窟寺文物保护年度工作报告', date: '2023-01-18', author: '保护研究中心' },
    { id: 'a004', year: '2021年度', title: '石窟寺文物保护年度工作报告', date: '2022-01-22', author: '保护研究中心' },
  ];

  const standards = [
    { id: 's001', name: '石窟寺保护技术规范', code: 'GB/T 30238-2013', type: '国家标准', date: '2013-12-31' },
    { id: 's002', name: '文物保护修复档案记录规范', code: 'WW/T 0035-2012', type: '行业标准', date: '2012-08-20' },
    { id: 's003', name: '石质文物保护技术规范', code: 'GB/T 22528-2008', type: '国家标准', date: '2008-11-20' },
    { id: 's004', name: '壁画保护修复技术规范', code: 'WW/T 0047-2014', type: '行业标准', date: '2014-04-24' },
    { id: 's005', name: '彩塑保护修复技术规范', code: 'WW/T 0062-2015', type: '行业标准', date: '2015-07-01' },
  ];

  const workColumns: Column<typeof workRecords[0]>[] = [
    { key: 'title', title: '工作记录标题', width: 200 },
    { 
      key: 'type', 
      title: '记录类型', 
      width: 100,
      render: (value) => (
        <StatusBadge type="info" status={value as string} />
      ),
    },
    { key: 'grottoName', title: '所属石窟', width: 100 },
    { 
      key: 'date', 
      title: '记录日期', 
      width: 120,
      render: (value) => (
        <span className="flex items-center gap-1 text-sm text-stone-600">
          <Calendar size={14} />
          {value}
        </span>
      ),
    },
    { 
      key: 'operator', 
      title: '记录人', 
      width: 100,
      render: (value) => (
        <span className="flex items-center gap-1 text-sm text-stone-600">
          <User size={14} />
          {value}
        </span>
      ),
    },
    { 
      key: 'status', 
      title: '状态', 
      width: 100,
      render: (value) => (
        <StatusBadge 
          type={value === '已归档' ? 'success' : 'warning'} 
          status={value as string} 
        />
      ),
    },
    { 
      key: 'action', 
      title: '操作', 
      width: 120,
      render: () => (
        <div className="flex gap-2">
          <button className="p-1.5 text-stone-500 hover:text-grotto-600 transition-colors" title="查看">
            <Eye size={16} />
          </button>
          <button className="p-1.5 text-stone-500 hover:text-grotto-600 transition-colors" title="下载">
            <Download size={16} />
          </button>
        </div>
      ),
    },
  ];

  const fileColumns: Column<typeof policyFiles[0]>[] = [
    { key: 'name', title: '文件名称', width: 250 },
    { key: 'type', title: '文件类型', width: 120 },
    { key: 'publisher', title: '发布单位', width: 150 },
    { key: 'date', title: '发布日期', width: 120 },
    { 
      key: 'action', 
      title: '操作', 
      width: 100,
      render: () => (
        <div className="flex gap-2">
          <button className="p-1.5 text-stone-500 hover:text-grotto-600 transition-colors" title="查看">
            <Eye size={16} />
          </button>
          <button className="p-1.5 text-stone-500 hover:text-grotto-600 transition-colors" title="下载">
            <Download size={16} />
          </button>
        </div>
      ),
    },
  ];

  const standardColumns: Column<typeof standards[0]>[] = [
    { key: 'name', title: '标准名称', width: 250 },
    { key: 'code', title: '标准编号', width: 150 },
    { key: 'type', title: '标准类型', width: 100 },
    { key: 'date', title: '实施日期', width: 120 },
    { 
      key: 'action', 
      title: '操作', 
      width: 100,
      render: () => (
        <div className="flex gap-2">
          <button className="p-1.5 text-stone-500 hover:text-grotto-600 transition-colors" title="查看">
            <Eye size={16} />
          </button>
          <button className="p-1.5 text-stone-500 hover:text-grotto-600 transition-colors" title="下载">
            <Download size={16} />
          </button>
        </div>
      ),
    },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'work-record':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="grotto-card p-6">
                <h3 className="text-lg font-semibold text-grotto-800 mb-4 font-serif flex items-center gap-2">
                  <Award className="text-grotto-600" size={20} />
                  工作类型分布
                </h3>
                <PieChart 
                  data={workTypeData} 
                  dataKey="value" 
                  nameKey="name" 
                  height={250}
                  colors={['#8B4513', '#B8860B', '#556B2F', '#CD5C5C', '#2F4F4F']}
                />
              </div>
              <div className="grotto-card p-6">
                <h3 className="text-lg font-semibold text-grotto-800 mb-4 font-serif flex items-center gap-2">
                  <BarChart3 className="text-grotto-600" size={20} />
                  年度工作量统计
                </h3>
                <BarChart 
                  data={annualWorkData} 
                  xKey="year" 
                  yKey="保护项目" 
                  height={250}
                  color="#8B4513"
                />
              </div>
            </div>
            <div className="grotto-card p-6">
              <h3 className="text-lg font-semibold text-grotto-800 mb-4 font-serif">保护工作记录</h3>
              <DataTable columns={workColumns} data={workRecords} hoverable />
            </div>
          </div>
        );
      case 'policy':
        return (
          <div className="grotto-card p-6">
            <h3 className="text-lg font-semibold text-grotto-800 mb-4 font-serif">政策文件</h3>
            <DataTable columns={fileColumns} data={policyFiles} hoverable />
          </div>
        );
      case 'annual':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {annualReports.map((report, index) => (
              <div key={report.id} className="grotto-card p-6 animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-grotto-100 rounded-lg flex items-center justify-center">
                      <BookOpen className="text-grotto-600" size={24} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-grotto-800 font-serif">{report.year}</h4>
                      <p className="text-sm text-stone-500">{report.title}</p>
                    </div>
                  </div>
                  <StatusBadge type="success" status="已发布" />
                </div>
                <div className="flex items-center gap-4 text-sm text-stone-600 mb-4">
                  <span className="flex items-center gap-1">
                    <User size={14} />
                    {report.author}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar size={14} />
                    {report.date}
                  </span>
                </div>
                <div className="flex gap-2">
                  <button className="flex-1 grotto-btn-outline text-sm">
                    <Eye size={14} className="inline mr-1" />
                    查看
                  </button>
                  <button className="flex-1 grotto-btn-primary text-sm">
                    <Download size={14} className="inline mr-1" />
                    下载
                  </button>
                </div>
              </div>
            ))}
          </div>
        );
      case 'standard':
        return (
          <div className="grotto-card p-6">
            <h3 className="text-lg font-semibold text-grotto-800 mb-4 font-serif">保护标准规范</h3>
            <DataTable columns={standardColumns} data={standards} hoverable />
          </div>
        );
      default:
        return null;
    }
  };

  const tabs = [
    { key: 'work-record' as const, label: '工作记录', icon: FileText },
    { key: 'policy' as const, label: '政策文件', icon: Archive },
    { key: 'annual' as const, label: '年度报告', icon: BookOpen },
    { key: 'standard' as const, label: '标准规范', icon: Shield },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-grotto-800 font-serif mb-2 flex items-center gap-3">
          <Archive className="text-grotto-600" size={28} />
          保护档案
        </h1>
        <p className="text-stone-600">完整记录石窟寺保护工作历程，存档珍贵历史资料</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statData.map((stat, index) => (
          <div key={index} className="animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
            <StatCard {...stat} />
          </div>
        ))}
      </div>

      <div className="grotto-card">
        <div className="border-b border-grotto-100">
          <nav className="flex gap-1 p-2">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium transition-all duration-200 ${
                  activeTab === tab.key
                    ? 'bg-grotto-600 text-white shadow-md'
                    : 'text-stone-600 hover:bg-grotto-50 hover:text-grotto-600'
                }`}
              >
                <tab.icon size={18} />
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
        <div className="p-6">
          {renderTabContent()}
        </div>
      </div>
    </div>
  );
};

export default ProtectionArchive;
