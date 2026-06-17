import { useState } from 'react';
import { X, MapPin, Calendar, Landmark, AlertTriangle, Thermometer, Wrench, Monitor, Archive, ChevronRight } from 'lucide-react';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { mockGrottoes, mockCulturalRelics, levelText, relicTypeText, relicLevelText, conditionText, diseaseTypeText, diseaseLevelText, diseaseStatusText } from '@/mock';
import { getDiseaseByGrottoId, getMonitorPointsByGrottoId } from '@/mock/disease';
import { getLatestEnvData } from '@/mock/environment';
import { getProjectsByGrottoId } from '@/mock/restoration';
import { getAssetsByGrottoId } from '@/mock/digital';
import { restorationStatusText, assetTypeText } from '@/mock';
import type { Grotto } from '@/types';
import { cn } from '@/lib/utils';

interface GrottoDetailDrawerProps {
  grottoId: string | null;
  open: boolean;
  onClose: () => void;
}

const statusConfig: Record<string, { type: 'success' | 'warning' | 'danger'; text: string }> = {
  normal: { type: 'success', text: '正常' },
  warning: { type: 'warning', text: '预警' },
  repairing: { type: 'danger', text: '修复中' },
};

type TabKey = 'basic' | 'relics' | 'disease' | 'environment' | 'restoration' | 'digital';

export default function GrottoDetailDrawer({ grottoId, open, onClose }: GrottoDetailDrawerProps) {
  const [activeTab, setActiveTab] = useState<TabKey>('basic');

  const grotto = grottoId ? mockGrottoes.find(g => g.id === grottoId) : null;
  const relics = grottoId ? mockCulturalRelics.filter(r => r.grottoId === grottoId) : [];
  const diseases = grottoId ? getDiseaseByGrottoId(grottoId) : [];
  const monitorPoints = grottoId ? getMonitorPointsByGrottoId(grottoId) : [];
  const envData = grottoId ? getLatestEnvData(grottoId) : null;
  const projects = grottoId ? getProjectsByGrottoId(grottoId) : [];
  const assets = grottoId ? getAssetsByGrottoId(grottoId) : [];

  if (!open || !grotto) return null;

  const status = statusConfig[grotto.status];

  const tabs: { key: TabKey; label: string; icon: typeof Landmark; count?: number }[] = [
    { key: 'basic', label: '基础档案', icon: Archive, count: undefined },
    { key: 'relics', label: '关联文物', icon: Landmark, count: relics.length },
    { key: 'disease', label: '病害记录', icon: AlertTriangle, count: diseases.length },
    { key: 'environment', label: '环境监测', icon: Thermometer, count: monitorPoints.length },
    { key: 'restoration', label: '修复项目', icon: Wrench, count: projects.length },
    { key: 'digital', label: '数字资产', icon: Monitor, count: assets.length },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'basic':
        return (
          <div className="space-y-6">
            <div className="rounded-xl overflow-hidden">
              <img src={grotto.imageUrl} alt={grotto.name} className="w-full h-48 object-cover" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-grotto-50 rounded-lg p-3">
                <p className="text-xs text-stone-500 mb-1">保护级别</p>
                <StatusBadge status={levelText[grotto.level]} type={grotto.level === 'national' ? 'danger' : grotto.level === 'provincial' ? 'warning' : 'info'} showIcon={false} />
              </div>
              <div className="bg-grotto-50 rounded-lg p-3">
                <p className="text-xs text-stone-500 mb-1">当前状态</p>
                <StatusBadge status={status.text} type={status.type} showIcon={false} />
              </div>
              <div className="bg-grotto-50 rounded-lg p-3">
                <p className="text-xs text-stone-500 mb-1">建造年代</p>
                <p className="text-sm font-medium text-grotto-800">{grotto.era}</p>
              </div>
              <div className="bg-grotto-50 rounded-lg p-3">
                <p className="text-xs text-stone-500 mb-1">面积</p>
                <p className="text-sm font-medium text-grotto-800">{grotto.area} m²</p>
              </div>
              <div className="bg-grotto-50 rounded-lg p-3">
                <p className="text-xs text-stone-500 mb-1">文物数量</p>
                <p className="text-sm font-medium text-grotto-800">{grotto.relicCount} 件</p>
              </div>
              <div className="bg-grotto-50 rounded-lg p-3">
                <p className="text-xs text-stone-500 mb-1">病害数量</p>
                <p className={cn('text-sm font-medium', grotto.diseaseCount > 3 ? 'text-red-600' : grotto.diseaseCount > 0 ? 'text-yellow-600' : 'text-green-600')}>
                  {grotto.diseaseCount} 处
                </p>
              </div>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-grotto-800 mb-2">详细描述</h4>
              <p className="text-sm text-stone-600 leading-relaxed">{grotto.description}</p>
            </div>
            <div className="flex items-center gap-2 text-sm text-stone-500">
              <MapPin size={14} />
              <span>{grotto.location}</span>
              <span className="text-stone-300">|</span>
              <span>经度: {grotto.coordinate.lng}°</span>
              <span>纬度: {grotto.coordinate.lat}°</span>
            </div>
          </div>
        );

      case 'relics':
        return (
          <div className="space-y-3">
            {relics.length === 0 ? (
              <div className="text-center py-8 text-stone-400">
                <Landmark className="w-8 h-8 mx-auto mb-2" />
                <p className="text-sm">暂无关联文物</p>
              </div>
            ) : (
              relics.map(relic => (
                <div key={relic.id} className="flex gap-3 p-3 rounded-lg border border-grotto-100 hover:bg-grotto-50 transition-colors">
                  <img src={relic.imageUrl} alt={relic.name} className="w-14 h-14 rounded-lg object-cover flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-medium text-grotto-800 truncate">{relic.name}</span>
                      <StatusBadge
                        status={relicLevelText[relic.level]}
                        type={relic.level === 'first' ? 'danger' : relic.level === 'second' ? 'warning' : relic.level === 'third' ? 'info' : 'default'}
                        showIcon={false}
                      />
                    </div>
                    <div className="flex items-center gap-3 text-xs text-stone-500">
                      <span>{relicTypeText[relic.type]}</span>
                      <span>{relic.era}</span>
                      <StatusBadge status={conditionText[relic.condition]} type={relic.condition === 'good' ? 'success' : relic.condition === 'fair' ? 'warning' : 'danger'} showIcon={false} />
                    </div>
                    <p className="text-xs text-stone-400 mt-1 line-clamp-1">{relic.description}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        );

      case 'disease':
        return (
          <div className="space-y-3">
            {diseases.length === 0 ? (
              <div className="text-center py-8 text-stone-400">
                <AlertTriangle className="w-8 h-8 mx-auto mb-2" />
                <p className="text-sm">暂无病害记录</p>
              </div>
            ) : (
              diseases.map(d => (
                <div key={d.id} className="p-3 rounded-lg border border-grotto-100">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <StatusBadge status={diseaseTypeText[d.type]} type="info" showIcon={false} />
                      <StatusBadge status={diseaseLevelText[d.level]} type={d.level === 'severe' ? 'danger' : d.level === 'moderate' ? 'warning' : 'success'} showIcon={false} />
                    </div>
                    <StatusBadge status={diseaseStatusText[d.status]} type={d.status === 'resolved' ? 'success' : d.status === 'restoring' ? 'warning' : 'info'} showIcon={false} />
                  </div>
                  <p className="text-sm text-grotto-800 font-medium mb-1">{d.location}</p>
                  <p className="text-xs text-stone-500 line-clamp-2">{d.description}</p>
                  <p className="text-xs text-stone-400 mt-1">发现日期: {d.discoverDate}</p>
                </div>
              ))
            )}
            {monitorPoints.length > 0 && (
              <div className="mt-4">
                <h4 className="text-sm font-semibold text-grotto-800 mb-3">监测点状态</h4>
                <div className="grid grid-cols-2 gap-2">
                  {monitorPoints.map(mp => (
                    <div key={mp.id} className={cn(
                      'p-2.5 rounded-lg border text-center',
                      mp.status === 'normal' ? 'bg-green-50 border-green-200' :
                      mp.status === 'warning' ? 'bg-yellow-50 border-yellow-200' :
                      'bg-red-50 border-red-200'
                    )}>
                      <p className="text-xs font-medium text-grotto-800 truncate">{mp.name}</p>
                      <p className="text-lg font-bold mt-1">{mp.latestValue} {mp.unit}</p>
                      <StatusBadge
                        status={mp.status === 'normal' ? '正常' : mp.status === 'warning' ? '预警' : '报警'}
                        type={mp.status === 'normal' ? 'success' : mp.status === 'warning' ? 'warning' : 'danger'}
                        showIcon={false}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        );

      case 'environment':
        return (
          <div className="space-y-4">
            {envData ? (
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-grotto-50 rounded-lg p-3 text-center">
                  <Thermometer className="w-5 h-5 text-red-500 mx-auto mb-1" />
                  <p className="text-xs text-stone-500">温度</p>
                  <p className={cn('text-xl font-bold', envData.temperature >= 15 && envData.temperature <= 25 ? 'text-green-600' : 'text-red-600')}>
                    {envData.temperature}°C
                  </p>
                </div>
                <div className="bg-grotto-50 rounded-lg p-3 text-center">
                  <div className="w-5 h-5 text-blue-500 mx-auto mb-1 flex items-center justify-center">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M12 2c-5.33 4.55-8 8.48-8 11.8 0 4.98 3.8 8.2 8 8.2s8-3.22 8-8.2c0-3.32-2.67-7.25-8-11.8z"/></svg>
                  </div>
                  <p className="text-xs text-stone-500">湿度</p>
                  <p className={cn('text-xl font-bold', envData.humidity >= 40 && envData.humidity <= 70 ? 'text-green-600' : 'text-red-600')}>
                    {envData.humidity}%
                  </p>
                </div>
                <div className="bg-grotto-50 rounded-lg p-3 text-center">
                  <div className="w-5 h-5 text-yellow-500 mx-auto mb-1 flex items-center justify-center">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" stroke="currentColor" strokeWidth="2" fill="none"/></svg>
                  </div>
                  <p className="text-xs text-stone-500">光照</p>
                  <p className={cn('text-xl font-bold', envData.light <= 3000 ? 'text-green-600' : 'text-red-600')}>
                    {envData.light} lux
                  </p>
                </div>
                <div className="bg-grotto-50 rounded-lg p-3 text-center">
                  <div className="w-5 h-5 text-purple-500 mx-auto mb-1 flex items-center justify-center">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/></svg>
                  </div>
                  <p className="text-xs text-stone-500">CO₂</p>
                  <p className={cn('text-xl font-bold', envData.co2 <= 1000 ? 'text-green-600' : 'text-red-600')}>
                    {envData.co2} ppm
                  </p>
                </div>
              </div>
            ) : (
              <div className="text-center py-8 text-stone-400">
                <Thermometer className="w-8 h-8 mx-auto mb-2" />
                <p className="text-sm">暂无环境数据</p>
              </div>
            )}
            <div>
              <h4 className="text-sm font-semibold text-grotto-800 mb-2">更新时间</h4>
              <p className="text-xs text-stone-500">{envData ? new Date(envData.timestamp).toLocaleString('zh-CN') : '-'}</p>
            </div>
          </div>
        );

      case 'restoration':
        return (
          <div className="space-y-3">
            {projects.length === 0 ? (
              <div className="text-center py-8 text-stone-400">
                <Wrench className="w-8 h-8 mx-auto mb-2" />
                <p className="text-sm">暂无修复项目</p>
              </div>
            ) : (
              projects.map(p => (
                <div key={p.id} className="p-3 rounded-lg border border-grotto-100">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-sm font-medium text-grotto-800">{p.name}</h4>
                    <StatusBadge status={restorationStatusText[p.status]} type={p.status === 'completed' ? 'success' : p.status === 'ongoing' ? 'info' : p.status === 'planning' ? 'warning' : 'danger'} showIcon={false} />
                  </div>
                  <ProgressBar value={p.progress} size="sm" showPercentage className="mb-2" />
                  <div className="flex items-center gap-3 text-xs text-stone-500">
                    <span>{p.manager}</span>
                    <span>{p.startDate} ~ {p.endDate}</span>
                  </div>
                  <p className="text-xs text-stone-400 mt-1">预算: ¥{p.budget.toLocaleString()}</p>
                </div>
              ))
            )}
          </div>
        );

      case 'digital':
        return (
          <div className="space-y-3">
            {assets.length === 0 ? (
              <div className="text-center py-8 text-stone-400">
                <Monitor className="w-8 h-8 mx-auto mb-2" />
                <p className="text-sm">暂无数字资产</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                {assets.map(a => (
                  <div key={a.id} className="rounded-lg border border-grotto-100 overflow-hidden">
                    <img src={a.thumbnail} alt={a.name} className="w-full h-20 object-cover" />
                    <div className="p-2">
                      <p className="text-xs font-medium text-grotto-800 truncate">{a.name}</p>
                      <div className="flex items-center gap-1 mt-1">
                        <StatusBadge status={assetTypeText[a.type]} type="info" showIcon={false} />
                      </div>
                      <p className="text-[10px] text-stone-400 mt-1">{a.fileSize} MB</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      <div className="relative w-full max-w-lg bg-white shadow-2xl animate-slide-up flex flex-col" style={{ animation: 'slideInRight 0.3s ease-out' }}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-grotto-100 bg-grotto-50">
          <div>
            <h2 className="text-lg font-bold text-grotto-800 font-serif">{grotto.name}</h2>
            <div className="flex items-center gap-2 mt-1">
              <MapPin size={12} className="text-stone-400" />
              <span className="text-xs text-stone-500">{grotto.location}</span>
              <StatusBadge status={status.text} type={status.type} showIcon={false} />
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-grotto-100 transition-colors">
            <X size={20} className="text-stone-500" />
          </button>
        </div>

        <div className="border-b border-grotto-100 px-4 py-2 flex gap-1 overflow-x-auto">
          {tabs.map(tab => {
            const TabIcon = tab.icon;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={cn(
                  'flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-colors',
                  activeTab === tab.key
                    ? 'bg-grotto-600 text-white'
                    : 'text-stone-600 hover:bg-grotto-50'
                )}
              >
                <TabIcon size={14} />
                {tab.label}
                {tab.count !== undefined && (
                  <span className={cn(
                    'px-1.5 py-0.5 rounded-full text-[10px]',
                    activeTab === tab.key ? 'bg-white/20' : 'bg-grotto-100 text-grotto-600'
                  )}>
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {renderTabContent()}
        </div>
      </div>
    </div>
  );
}
