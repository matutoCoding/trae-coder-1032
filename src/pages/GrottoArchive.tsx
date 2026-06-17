import { useState, useMemo } from 'react';
import { Search, Filter, Archive, Landmark, MapPin, Calendar, AlertTriangle, CheckCircle, Wrench, ChevronRight } from 'lucide-react';
import { DataTable } from '@/components/ui/DataTable';
import { StatusBadge as StatusBadgeComponent } from '@/components/ui/StatusBadge';
import { mockGrottoes, mockCulturalRelics, levelText, relicTypeText, relicLevelText, conditionText } from '@/mock';
import GrottoDetailDrawer from '@/components/grotto/GrottoDetailDrawer';
import type { Grotto, CulturalRelic } from '@/types';
import type { Column } from '@/components/ui/DataTable';
import { cn } from '@/lib/utils';

const statusConfig: Record<string, { type: 'success' | 'warning' | 'danger'; text: string; icon: typeof CheckCircle }> = {
  normal: { type: 'success', text: '正常', icon: CheckCircle },
  warning: { type: 'warning', text: '预警', icon: AlertTriangle },
  repairing: { type: 'danger', text: '修复中', icon: Wrench },
};

const relicLevelOptions = [
  { key: 'first', value: '一级文物' },
  { key: 'second', value: '二级文物' },
  { key: 'third', value: '三级文物' },
  { key: 'ordinary', value: '一般文物' },
];

const GrottoArchive = () => {
  const [activeTab, setActiveTab] = useState<'grottoes' | 'relics'>('grottoes');
  const [searchKeyword, setSearchKeyword] = useState('');
  const [eraFilter, setEraFilter] = useState<string>('');
  const [levelFilter, setLevelFilter] = useState<string>('');
  const [relicLevelFilter, setRelicLevelFilter] = useState<string>('');
  const [drawerGrottoId, setDrawerGrottoId] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const eras = useMemo(() => {
    return [...new Set(mockGrottoes.map(g => g.era))];
  }, []);

  const grottoLevels = useMemo(() => {
    return Object.entries(levelText).map(([key, value]) => ({ key, value }));
  }, []);

  const filteredGrottoes = useMemo(() => {
    return mockGrottoes.filter(grotto => {
      const matchKeyword = searchKeyword === '' || 
        grotto.name.includes(searchKeyword) || 
        grotto.location.includes(searchKeyword);
      const matchEra = eraFilter === '' || grotto.era === eraFilter;
      const matchLevel = levelFilter === '' || grotto.level === levelFilter;
      return matchKeyword && matchEra && matchLevel;
    });
  }, [searchKeyword, eraFilter, levelFilter]);

  const filteredRelics = useMemo(() => {
    return mockCulturalRelics.filter(relic => {
      const matchKeyword = searchKeyword === '' || 
        relic.name.includes(searchKeyword) ||
        relic.era.includes(searchKeyword);
      const matchLevel = relicLevelFilter === '' || relic.level === relicLevelFilter;
      return matchKeyword && matchLevel;
    });
  }, [searchKeyword, relicLevelFilter]);

  const relicColumns: Column<CulturalRelic & { typeText: string; levelText: string; conditionText: string }>[] = [
    {
      key: 'name',
      title: '文物名称',
      width: '180px',
      render: (value, row) => (
        <div className="flex items-center gap-3">
          <img 
            src={row.imageUrl} 
            alt={row.name} 
            className="w-10 h-10 rounded-lg object-cover"
          />
          <span className="font-medium text-stone-800">{value as string}</span>
        </div>
      ),
    },
    {
      key: 'typeText',
      title: '类型',
      width: '80px',
      render: (value) => (
        <span className="grotto-badge bg-grotto-100 text-grotto-700">
          {value as string}
        </span>
      ),
    },
    {
      key: 'levelText',
      title: '级别',
      width: '80px',
      render: (value, row) => (
        <StatusBadgeComponent
          status={value as string}
          type={row.level === 'first' ? 'danger' : row.level === 'second' ? 'warning' : row.level === 'third' ? 'info' : 'default'}
          showIcon={false}
        />
      ),
    },
    { key: 'era', title: '朝代', width: '100px' },
    {
      key: 'conditionText',
      title: '状态',
      width: '80px',
      render: (value, row) => (
        <StatusBadgeComponent
          status={value as string}
          type={row.condition === 'good' ? 'success' : row.condition === 'fair' ? 'warning' : 'danger'}
          showIcon={false}
        />
      ),
    },
    {
      key: 'description',
      title: '描述',
      render: (value) => (
        <span className="text-stone-500 text-sm line-clamp-1">{value as string}</span>
      ),
    },
  ];

  const relicTableData = filteredRelics.map(r => ({
    ...r,
    typeText: relicTypeText[r.type],
    levelText: relicLevelText[r.level],
    conditionText: conditionText[r.condition],
  }));

  const handleGrottoClick = (grotto: Grotto) => {
    setDrawerGrottoId(grotto.id);
    setDrawerOpen(true);
  };

  const handleDrawerClose = () => {
    setDrawerOpen(false);
    setDrawerGrottoId(null);
  };

  return (
    <div className="min-h-screen bg-pattern-grotto animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-grotto-800 font-serif mb-2 text-shadow">
            石窟档案
          </h1>
          <p className="text-stone-600">
            探索中国古代石窟艺术宝库，浏览珍贵文化遗产
          </p>
        </div>

        <div className="grotto-card p-6 mb-6 animate-slide-up">
          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
              <input
                type="text"
                placeholder={activeTab === 'grottoes' ? '搜索石窟名称或位置...' : '搜索文物名称或朝代...'}
                value={searchKeyword}
                onChange={(e) => setSearchKeyword(e.target.value)}
                className="grotto-input pl-10"
              />
            </div>

            <div className="flex flex-wrap gap-3 items-center">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-stone-500" />
                <span className="text-sm text-stone-500">筛选：</span>
              </div>

              {activeTab === 'grottoes' && (
                <>
                  <select
                    value={eraFilter}
                    onChange={(e) => setEraFilter(e.target.value)}
                    className="grotto-input w-32"
                  >
                    <option value="">全部朝代</option>
                    {eras.map(era => (
                      <option key={era} value={era}>{era}</option>
                    ))}
                  </select>
                  <select
                    value={levelFilter}
                    onChange={(e) => setLevelFilter(e.target.value)}
                    className="grotto-input w-32"
                  >
                    <option value="">全部级别</option>
                    {grottoLevels.map(level => (
                      <option key={level.key} value={level.key}>{level.value}</option>
                    ))}
                  </select>
                </>
              )}

              {activeTab === 'relics' && (
                <select
                  value={relicLevelFilter}
                  onChange={(e) => setRelicLevelFilter(e.target.value)}
                  className="grotto-input w-32"
                >
                  <option value="">全部级别</option>
                  {relicLevelOptions.map(level => (
                    <option key={level.key} value={level.key}>{level.value}</option>
                  ))}
                </select>
              )}

              {(searchKeyword || eraFilter || levelFilter || relicLevelFilter) && (
                <button
                  onClick={() => {
                    setSearchKeyword('');
                    setEraFilter('');
                    setLevelFilter('');
                    setRelicLevelFilter('');
                  }}
                  className="text-sm text-grotto-600 hover:text-grotto-800 transition-colors"
                >
                  重置筛选
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="flex gap-1 mb-6 bg-white rounded-xl p-1 shadow-card border border-grotto-100 w-fit">
          <button
            onClick={() => setActiveTab('grottoes')}
            className={cn(
              'flex items-center gap-2 px-6 py-2.5 rounded-lg font-medium transition-all duration-300',
              activeTab === 'grottoes'
                ? 'bg-grotto-600 text-white shadow-md'
                : 'text-stone-600 hover:bg-grotto-50'
            )}
          >
            <Landmark className="w-4 h-4" />
            石窟列表
            <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full">
              {filteredGrottoes.length}
            </span>
          </button>
          <button
            onClick={() => setActiveTab('relics')}
            className={cn(
              'flex items-center gap-2 px-6 py-2.5 rounded-lg font-medium transition-all duration-300',
              activeTab === 'relics'
                ? 'bg-grotto-600 text-white shadow-md'
                : 'text-stone-600 hover:bg-grotto-50'
            )}
          >
            <Archive className="w-4 h-4" />
            文物清单
            <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full">
              {filteredRelics.length}
            </span>
          </button>
        </div>

        {activeTab === 'grottoes' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredGrottoes.map((grotto, index) => {
              const status = statusConfig[grotto.status];
              const StatusIcon = status.icon;
              return (
                <div
                  key={grotto.id}
                  onClick={() => handleGrottoClick(grotto)}
                  className="grotto-card overflow-hidden cursor-pointer group animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={grotto.imageUrl}
                      alt={grotto.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute top-3 left-3 right-3 flex justify-between items-start">
                      <span className={cn(
                        'grotto-badge',
                        grotto.level === 'national' ? 'bg-heritage-brick text-white' :
                        grotto.level === 'provincial' ? 'bg-heritage-ochre text-white' :
                        'bg-heritage-sage text-white'
                      )}>
                        {levelText[grotto.level]}
                      </span>
                      <div className={cn(
                        'flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium',
                        grotto.status === 'normal' ? 'bg-green-500/90 text-white' :
                        grotto.status === 'warning' ? 'bg-yellow-500/90 text-white' :
                        'bg-red-500/90 text-white'
                      )}>
                        <StatusIcon className="w-3 h-3" />
                        {status.text}
                      </div>
                    </div>
                    <div className="absolute bottom-3 left-3 right-3">
                      <h3 className="text-white font-bold font-serif text-lg line-clamp-1 text-shadow">
                        {grotto.name}
                      </h3>
                    </div>
                  </div>

                  <div className="p-4">
                    <div className="flex items-center gap-1.5 text-sm text-stone-500 mb-3">
                      <MapPin className="w-4 h-4 text-grotto-400" />
                      <span className="line-clamp-1">{grotto.location}</span>
                    </div>

                    <div className="flex items-center gap-1.5 text-sm text-stone-500 mb-4">
                      <Calendar className="w-4 h-4 text-grotto-400" />
                      <span>{grotto.era}</span>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-grotto-100">
                      <div className="flex items-center gap-4">
                        <div className="text-center">
                          <div className="text-lg font-bold text-grotto-700">{grotto.relicCount}</div>
                          <div className="text-xs text-stone-500">文物数</div>
                        </div>
                        <div className="text-center">
                          <div className={cn(
                            'text-lg font-bold',
                            grotto.diseaseCount > 3 ? 'text-red-600' :
                            grotto.diseaseCount > 0 ? 'text-yellow-600' : 'text-green-600'
                          )}>
                            {grotto.diseaseCount}
                          </div>
                          <div className="text-xs text-stone-500">病害数</div>
                        </div>
                      </div>
                      <div className="w-8 h-8 rounded-full bg-grotto-100 flex items-center justify-center group-hover:bg-grotto-600 transition-colors duration-300">
                        <ChevronRight className="w-4 h-4 text-grotto-600 group-hover:text-white transition-colors duration-300" />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {activeTab === 'relics' && (
          <div className="animate-fade-in">
            <DataTable
              columns={relicColumns}
              data={relicTableData}
              hoverable
              striped
              emptyText="暂无符合条件的文物"
            />
          </div>
        )}

        {activeTab === 'grottoes' && filteredGrottoes.length === 0 && (
          <div className="text-center py-16 animate-fade-in">
            <Landmark className="w-16 h-16 text-stone-300 mx-auto mb-4" />
            <p className="text-stone-500 text-lg">暂无符合条件的石窟</p>
            <p className="text-stone-400 text-sm mt-1">请尝试调整筛选条件</p>
          </div>
        )}
      </div>

      <GrottoDetailDrawer
        grottoId={drawerGrottoId}
        open={drawerOpen}
        onClose={handleDrawerClose}
      />
    </div>
  );
};

export default GrottoArchive;
