## 1. 架构设计

```mermaid
graph TD
    subgraph "前端展示层"
        A["React SPA"]
        A1["路由管理 React Router"]
        A2["状态管理 Zustand"]
        A3["UI组件库 自定义+Tailwind"]
        A4["数据可视化 Recharts"]
    end
    
    subgraph "服务层"
        B["Mock数据服务"]
        B1["API接口模拟"]
        B2["静态数据文件"]
    end
    
    subgraph "数据层"
        C["本地数据存储"]
        C1["JSON模拟数据"]
        C2["LocalStorage缓存"]
    end
    
    A --> A1
    A --> A2
    A --> A3
    A --> A4
    A --> B
    B --> C
```

## 2. 技术描述

- **前端框架**：React@18 + TypeScript
- **构建工具**：Vite@5
- **路由管理**：react-router-dom@6
- **状态管理**：zustand@4
- **样式方案**：Tailwind CSS@3 + PostCSS
- **图表组件**：Recharts@2
- **图标库**：lucide-react@0.400
- **数据模拟**：本地JSON数据 + 自定义Mock服务
- **代码规范**：ESLint + Prettier
- **类型检查**：TypeScript Strict Mode

## 3. 路由定义

| 路由 | 页面组件 | 功能描述 |
|------|----------|----------|
| / | Dashboard | 系统首页，数据概览 |
| /grottoes | GrottoArchive | 窟龛档案 |
| /grottoes/:id | GrottoDetail | 窟龛详情 |
| /disease | DiseaseMonitor | 病害监测 |
| /environment | EnvironmentMonitor | 环境监测 |
| /restoration | RestorationManagement | 修复管理 |
| /visitors | VisitorControl | 游客调控 |
| /digital | DigitalArchive | 数字化 |
| /research | ResearchArchive | 科研档案 |
| /warning | WarningCenter | 监测预警 |
| /archive | ProtectionArchive | 保护档案 |

## 4. 目录结构

```
src/
├── components/          # 公共组件
│   ├── layout/         # 布局组件
│   │   ├── Sidebar.tsx
│   │   ├── Header.tsx
│   │   └── MainLayout.tsx
│   ├── charts/         # 图表组件
│   ├── ui/             # 基础UI组件
│   └── common/         # 通用业务组件
├── pages/              # 页面组件
│   ├── Dashboard.tsx
│   ├── GrottoArchive.tsx
│   ├── DiseaseMonitor.tsx
│   ├── EnvironmentMonitor.tsx
│   ├── RestorationManagement.tsx
│   ├── VisitorControl.tsx
│   ├── DigitalArchive.tsx
│   └── ResearchArchive.tsx
├── store/              # 状态管理
│   └── useAppStore.ts
├── mock/               # 模拟数据
│   ├── grottoes.ts
│   ├── disease.ts
│   ├── environment.ts
│   └── index.ts
├── types/              # TypeScript类型定义
│   └── index.ts
├── utils/              # 工具函数
│   ├── format.ts
│   └── date.ts
├── App.tsx
├── main.tsx
└── index.css
```

## 5. 数据模型定义

### 5.1 实体关系图

```mermaid
erDiagram
    GROTTO ||--o{ CULTURAL_RELIC : contains
    GROTTO ||--o{ DISEASE_RECORD : has
    GROTTO ||--o{ ENV_DATA : generates
    GROTTO ||--o{ RESTORATION_PROJECT : undergoes
    DISEASE_RECORD ||--o{ RESTORATION_PROJECT : treated_by
    RESTORATION_PROJECT ||--o{ RESTORATION_RECORD : has
    VISITOR_RESERVATION ||--o{ GROTTO : visits
    RESEARCH_PROJECT ||--o{ GROTTO : studies
    GROTTO ||--o{ DIGITAL_ASSET : has
    
    GROTTO {
        string id PK
        string name
        string location
        string era
        string level
        string description
        number area
    }
    
    CULTURAL_RELIC {
        string id PK
        string grottoId FK
        string name
        string type
        string era
        string level
        string description
    }
    
    DISEASE_RECORD {
        string id PK
        string grottoId FK
        string type
        string level
        string location
        date discoverDate
        string status
    }
    
    ENV_DATA {
        string id PK
        string grottoId FK
        number temperature
        number humidity
        number light
        number co2
        datetime timestamp
    }
    
    RESTORATION_PROJECT {
        string id PK
        string grottoId FK
        string diseaseId FK
        string name
        date startDate
        date endDate
        string status
        number progress
    }
    
    VISITOR_RESERVATION {
        string id PK
        string visitorName
        string phone
        date visitDate
        string timeSlot
        string status
    }
    
    RESEARCH_PROJECT {
        string id PK
        string name
        string researcher
        date startDate
        date endDate
        string status
    }
    
    DIGITAL_ASSET {
        string id PK
        string grottoId FK
        string type
        string url
        string description
        date createDate
    }
```

### 5.2 核心数据类型

```typescript
interface Grotto {
  id: string;
  name: string;
  location: string;
  era: string;
  level: 'national' | 'provincial' | 'municipal';
  description: string;
  area: number;
  imageUrl: string;
  relicCount: number;
  diseaseCount: number;
}

interface DiseaseRecord {
  id: string;
  grottoId: string;
  grottoName: string;
  type: 'weathering' | 'crack' | 'water' | 'biological';
  level: 'mild' | 'moderate' | 'severe';
  location: string;
  discoverDate: string;
  status: 'monitoring' | 'restoring' | 'resolved';
  description: string;
}

interface EnvironmentData {
  id: string;
  grottoId: string;
  temperature: number;
  humidity: number;
  light: number;
  co2: number;
  timestamp: string;
}

interface RestorationProject {
  id: string;
  grottoId: string;
  grottoName: string;
  name: string;
  startDate: string;
  endDate: string;
  status: 'planning' | 'ongoing' | 'completed';
  progress: number;
  manager: string;
  budget: number;
}

interface MonitorPoint {
  id: string;
  grottoId: string;
  name: string;
  type: 'crack' | 'displacement' | 'stress';
  status: 'normal' | 'warning' | 'alarm';
  latestValue: number;
  unit: string;
  threshold: {
    warning: number;
    alarm: number;
  };
}
```

## 6. 状态管理设计

### 6.1 全局状态

```typescript
interface AppState {
  currentUser: User | null;
  sidebarCollapsed: boolean;
  warningCount: number;
  theme: 'light' | 'dark';
}
```

### 6.2 业务状态

- 窟龛数据状态：窟龛列表、当前选中窟龛、筛选条件
- 监测数据状态：实时环境数据、历史数据、监测点状态
- 预警状态：预警列表、已处理预警、未处理预警
- 统计状态：各类统计数据、图表数据

## 7. 性能优化策略

1. **代码分割**：按路由进行代码分割，懒加载非首屏页面
2. **数据缓存**：使用React Query缓存API数据，减少重复请求
3. **虚拟滚动**：长列表使用虚拟滚动，提升渲染性能
4. **图表优化**：大数据量图表使用采样算法，减少渲染点
5. **资源优化**：图片使用WebP格式，按需加载
6. **Bundle优化**：Tree Shaking移除未使用代码，压缩资源

## 8. 安全策略

1. **路由守卫**：未登录用户自动跳转登录页
2. **权限控制**：基于角色的页面和功能访问控制
3. **数据脱敏**：敏感信息展示时进行脱敏处理
4. **XSS防护**：对用户输入进行转义处理
5. **CSRF防护**：接口请求添加CSRF Token
