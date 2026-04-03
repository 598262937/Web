import { subMonths, eachMonthOfInterval, subDays, eachDayOfInterval, format, getWeek } from 'date-fns';

export const PROCESSES = [
  '铣面', '粗轧', '厚剪', '厚洗', '气垫炉', '四辊', '六辊', 
  '2#洗', '3#洗', '4#洗', '拉矫', '剪切', 
  '熔铸1#', '熔铸2#', '熔铸3#', '熔铸4#', '熔铸5#'
];

export const GRADES = [
  'BZN12-24', 'C7521', 'CUSn6', 'C7701', 
  'QSn6.5-0.1', 'QSn4-0.3', 'QSn2.5-0.1', 'QSn2.0-0.1', 
  'C5210', 'C5191', 'C5111', 'C51100', 'C5102', 'C5100'
];

export const RAW_MATERIAL_GRADES = ['C5210', 'C5191', 'C7701', 'C7521'];

export const RAW_MATERIALS = ['生产回料', '铣面屑', '购买角料', '加工角料'];

export const MINOR_METALS = [
  '铜镍复合带', '阴极铜', '铜镁合金', '电解锰', '磷铜合金', 
  '锡锭', '镍板', '锌锭', '镀锡紫铜', '镀镍紫铜'
];

export const CATEGORIES = ['青铜', '白铜'];

export interface ProductionRecord {
  date: Date;
  process: string;
  grade: string;
  capacity: number;
}

export interface RawMaterialRecord {
  date: Date;
  type: 'raw' | 'minor';
  name: string;
  category: string;
  grade?: string;
  amount: number;
  inbound?: number;
  inventory?: number;
}

export interface InboundRecord {
  date: Date;
  type: '青铜' | '白铜';
  grade: string;
  thickness: string;
  productionMonth: string;
  amount: number;
}

export interface InventoryRecord {
  id: string;
  type: '青铜' | '白铜';
  grade: string;
  productionMonth: string;
  region: string;
  salesperson: string;
  amount: number;
  inboundDate: Date;
}

export interface YieldRecord {
  date: Date;
  process: string;
  passedCoils: number;
  inputCoils: number;
}

export interface MaterialYieldRecord {
  date: Date;
  grade: string;
  passedCoils: number;
  inputCoils: number;
}

export interface MaterialComprehensiveYieldRecord {
  date: Date;
  grade: string;
  yieldRate: number;
}

export interface ProcessReviewRecord {
  date: Date;
  type: '重工' | '改制' | '报废';
  reason: '表面' | '操作' | '设备' | '性能' | '公差' | '板形';
  count: number;
  weight: number;
}

export interface MaterialScrapRecord {
  date: Date;
  grade: string;
  weight: number;
}

export interface AuxiliaryMaterialRecord {
  date: Date;
  name: string;
  department: string;
  workshop: string;
  process: string;
  amount: number;
}

export interface SparePartRecord {
  date: Date;
  name: string;
  department: string;
  workshop: string;
  process: string;
  amount: number;
}

export interface OrderRecord {
  date: Date;
  grade: string;
  region: string;
  salesperson: string;
  weight: number;
}

export interface SalesRecord {
  date: Date;
  grade: string;
  region: string;
  salesperson: string;
  thickness: string;
  weight: number;
}

export interface ReturnRecord {
  date: Date;
  region: string;
  salesperson: string;
  weight: number;
}

export interface CollectionRecord {
  date: Date;
  region: string;
  salesperson: string;
  amount: number;
}

export interface ReceivableRecord {
  date: Date;
  region: string;
  salesperson: string;
  amount: number;
}

export interface OverdueRecord {
  date: Date;
  region: string;
  salesperson: string;
  amount: number;
}

export const REVIEW_TYPES = ['重工', '改制', '报废'] as const;
export const REVIEW_REASONS = ['表面', '操作', '设备', '性能', '公差', '板形'] as const;

export const THICKNESS_RANGES = ['0.08-0.199', '0.2', '0.201-0.3', '0.3厚以上'];
export const REGIONS = ['北方', '备库', '华东', '华南'];
export const SALESPEOPLE = ['A', 'B', 'C', 'D', 'E'];

export const DEPARTMENTS = ['生产部', '设备部', '质检部', '物流部'];
export const WORKSHOPS = ['熔铸车间', '轧制车间', '精整车间'];

export const AUXILIARY_MATERIALS = [
  '润滑油', '液压油', '清洁剂', '包装膜', '胶带', 
  '手套', '砂轮', '切削液', '焊丝', '工业盐'
];

export const SPARE_PARTS = [
  '轴承', '皮带', '密封圈', '齿轮', '链条', 
  '传感器', '电机', '阀门'
];

export const generateMockData = (): { 
  production: ProductionRecord[], 
  rawMaterials: RawMaterialRecord[],
  inbound: InboundRecord[],
  inventory: InventoryRecord[],
  yieldRates: YieldRecord[],
  materialYieldRates: MaterialYieldRecord[],
  materialComprehensiveYieldRates: MaterialComprehensiveYieldRecord[],
  processReviews: ProcessReviewRecord[],
  materialScrap: MaterialScrapRecord[],
  auxiliaryMaterials: AuxiliaryMaterialRecord[],
  spareParts: SparePartRecord[],
  orders: OrderRecord[],
  sales: SalesRecord[],
  returns: ReturnRecord[],
  collections: CollectionRecord[],
  receivables: ReceivableRecord[],
  overdue: OverdueRecord[]
} => {
  const production: ProductionRecord[] = [];
  const rawMaterials: RawMaterialRecord[] = [];
  const inbound: InboundRecord[] = [];
  const inventory: InventoryRecord[] = [];
  const yieldRates: YieldRecord[] = [];
  const materialYieldRates: MaterialYieldRecord[] = [];
  const materialComprehensiveYieldRates: MaterialComprehensiveYieldRecord[] = [];
  const processReviews: ProcessReviewRecord[] = [];
  const materialScrap: MaterialScrapRecord[] = [];
  const auxiliaryMaterials: AuxiliaryMaterialRecord[] = [];
  const spareParts: SparePartRecord[] = [];
  const orders: OrderRecord[] = [];
  const sales: SalesRecord[] = [];
  const returns: ReturnRecord[] = [];
  const collections: CollectionRecord[] = [];
  const receivables: ReceivableRecord[] = [];
  const overdue: OverdueRecord[] = [];
  const now = new Date();
  
  const dailyStartDate = subDays(now, 90);
  const days = eachDayOfInterval({ start: dailyStartDate, end: now });
  
  days.forEach(day => {
    // Yield Rate Data
    PROCESSES.forEach(process => {
      const inputCoils = Math.round(50 + Math.random() * 50);
      const passedCoils = Math.round(inputCoils * (0.85 + Math.random() * 0.12));
      yieldRates.push({ date: day, process, passedCoils, inputCoils });
    });

    // Material Yield Rate Data
    GRADES.forEach(grade => {
      const inputCoils = Math.round(30 + Math.random() * 40);
      const passedCoils = Math.round(inputCoils * (0.82 + Math.random() * 0.15));
      materialYieldRates.push({ date: day, grade, passedCoils, inputCoils });
    });

    // Material Comprehensive Yield Rate Data
    GRADES.forEach(grade => {
      const yieldRate = 75 + Math.random() * 15; // 75% to 90%
      materialComprehensiveYieldRates.push({ date: day, grade, yieldRate });
    });

    // Process Review Data (Daily)
    REVIEW_TYPES.forEach(type => {
      REVIEW_REASONS.forEach(reason => {
        if (Math.random() > 0.6) {
          processReviews.push({
            date: day,
            type,
            reason,
            count: Math.floor(Math.random() * 5) + 1,
            weight: Math.round(1 + Math.random() * 10)
          });
        }
      });
    });

    // Material Scrap Data
    GRADES.forEach(grade => {
      if (Math.random() > 0.7) {
        materialScrap.push({ date: day, grade, weight: Math.round(1 + Math.random() * 5) });
      }
    });

    // Auxiliary Materials Data
    AUXILIARY_MATERIALS.forEach(name => {
      if (Math.random() > 0.5) {
        auxiliaryMaterials.push({
          date: day,
          name,
          department: DEPARTMENTS[Math.floor(Math.random() * DEPARTMENTS.length)],
          workshop: WORKSHOPS[Math.floor(Math.random() * WORKSHOPS.length)],
          process: PROCESSES[Math.floor(Math.random() * PROCESSES.length)],
          amount: Math.round(100 + Math.random() * 900)
        });
      }
    });

    // Spare Parts Data
    SPARE_PARTS.forEach(name => {
      if (Math.random() > 0.8) {
        spareParts.push({
          date: day,
          name,
          department: DEPARTMENTS[Math.floor(Math.random() * DEPARTMENTS.length)],
          workshop: WORKSHOPS[Math.floor(Math.random() * WORKSHOPS.length)],
          process: PROCESSES[Math.floor(Math.random() * PROCESSES.length)],
          amount: Math.round(500 + Math.random() * 4500)
        });
      }
    });

    // Orders, Sales, Returns, Collections, Receivables, Overdue
    REGIONS.forEach(region => {
      const salesperson = SALESPEOPLE[Math.floor(Math.random() * SALESPEOPLE.length)];
      
      // Orders
      GRADES.forEach(grade => {
        if (Math.random() > 0.6) {
          orders.push({ date: day, grade, region, salesperson, weight: Math.round(10 + Math.random() * 90) });
        }
      });

      // Sales
      GRADES.forEach(grade => {
        if (Math.random() > 0.5) {
          sales.push({
            date: day,
            grade,
            region,
            salesperson,
            thickness: THICKNESS_RANGES[Math.floor(Math.random() * THICKNESS_RANGES.length)],
            weight: Math.round(10 + Math.random() * 100)
          });
        }
      });

      // Returns
      if (Math.random() > 0.9) {
        returns.push({ date: day, region, salesperson, weight: Math.round(1 + Math.random() * 10) });
      }

      // Financials
      collections.push({ date: day, region, salesperson, amount: Math.round(1000 + Math.random() * 9000) });
      receivables.push({ date: day, region, salesperson, amount: Math.round(5000 + Math.random() * 15000) });
      overdue.push({ date: day, region, salesperson, amount: Math.round(500 + Math.random() * 4500) });
    });

    // ... (existing inventory, production, rawMaterials, inbound logic)
    // ... (existing production, rawMaterials, inbound logic)
    // Adding inventory generation (simulating current stock)
    if (Math.random() > 0.8) {
      const grade = GRADES[Math.floor(Math.random() * GRADES.length)];
      inventory.push({
        id: Math.random().toString(36).substr(2, 9),
        type: (grade.startsWith('C7') || grade.startsWith('BZN')) ? '白铜' : '青铜',
        grade,
        productionMonth: format(subDays(day, Math.floor(Math.random() * 60)), 'yyyy-MM'),
        region: REGIONS[Math.floor(Math.random() * REGIONS.length)],
        salesperson: SALESPEOPLE[Math.floor(Math.random() * SALESPEOPLE.length)],
        amount: Math.round(5 + Math.random() * 50),
        inboundDate: day
      });
    }

    // Production Data
    PROCESSES.forEach(process => {
      GRADES.forEach(grade => {
        const isHighVolume = ['C5210', 'C5191', 'C7701', 'C7521'].includes(grade);
        const base = isHighVolume ? (200 + Math.random() * 100) : (20 + Math.random() * 30);
        const capacity = Math.round(base + (Math.random() * 10 - 5));
        
        if (isHighVolume || Math.random() > 0.7) {
          production.push({ date: day, process, grade, capacity });
        }
      });
    });

    // Raw Material Data
    RAW_MATERIALS.forEach(name => {
      RAW_MATERIAL_GRADES.forEach(grade => {
        rawMaterials.push({
          date: day,
          type: 'raw',
          name,
          category: Math.random() > 0.5 ? '青铜' : '白铜',
          grade,
          amount: Math.round(50 + Math.random() * 100)
        });
      });
    });

    MINOR_METALS.forEach(name => {
      rawMaterials.push({
        date: day,
        type: 'minor',
        name,
        category: '其他',
        amount: Math.round(10 + Math.random() * 50),
        inbound: Math.round(20 + Math.random() * 80),
        inventory: Math.round(100 + Math.random() * 500)
      });
    });

    // Inbound Data
    GRADES.forEach(grade => {
      const type = (grade.startsWith('C7') || grade.startsWith('BZN')) ? '白铜' : '青铜';
      THICKNESS_RANGES.forEach(thickness => {
        inbound.push({
          date: day,
          type,
          grade,
          thickness,
          productionMonth: format(day, 'yyyy-MM'),
          amount: Math.round(10 + Math.random() * 100)
        });
      });
    });
  });

  // Monthly historical data
  const monthlyStartDate = subMonths(now, 24);
  const months = eachMonthOfInterval({ start: monthlyStartDate, end: subDays(dailyStartDate, 1) });

  months.forEach(month => {
    PROCESSES.forEach(process => {
      GRADES.forEach(grade => {
        const isHighVolume = ['C5210', 'C5191', 'C7701', 'C7521'].includes(grade);
        const base = isHighVolume ? (5000 + Math.random() * 2000) : (500 + Math.random() * 500);
        const capacity = Math.round(base + (Math.random() * 200 - 100));
        production.push({ date: month, process, grade, capacity });
      });
    });

    RAW_MATERIALS.forEach(name => {
      RAW_MATERIAL_GRADES.forEach(grade => {
        rawMaterials.push({
          date: month,
          type: 'raw',
          name,
          category: Math.random() > 0.5 ? '青铜' : '白铜',
          grade,
          amount: Math.round(1500 + Math.random() * 3000)
        });
      });
    });

    MINOR_METALS.forEach(name => {
      rawMaterials.push({
        date: month,
        type: 'minor',
        name,
        category: '其他',
        amount: Math.round(300 + Math.random() * 1500),
        inbound: Math.round(500 + Math.random() * 2000),
        inventory: Math.round(2000 + Math.random() * 10000)
      });
    });

    // Inbound Data (Monthly)
    GRADES.forEach(grade => {
      const type = (grade.startsWith('C7') || grade.startsWith('BZN')) ? '白铜' : '青铜';
      THICKNESS_RANGES.forEach(thickness => {
        inbound.push({
          date: month,
          type,
          grade,
          thickness,
          productionMonth: format(month, 'yyyy-MM'),
          amount: Math.round(1000 + Math.random() * 5000)
        });
      });
    });

    // Yield Rate Data (Monthly)
    PROCESSES.forEach(process => {
      const inputCoils = Math.round(1500 + Math.random() * 1000);
      const passedCoils = Math.round(inputCoils * (0.88 + Math.random() * 0.1));
      yieldRates.push({ date: month, process, passedCoils, inputCoils });
    });

    // Material Yield Rate Data (Monthly)
    GRADES.forEach(grade => {
      const inputCoils = Math.round(1000 + Math.random() * 800);
      const passedCoils = Math.round(inputCoils * (0.85 + Math.random() * 0.12));
      materialYieldRates.push({ date: month, grade, passedCoils, inputCoils });
    });

    // Material Comprehensive Yield Rate Data (Monthly)
    GRADES.forEach(grade => {
      const yieldRate = 78 + Math.random() * 12; // 78% to 90%
      materialComprehensiveYieldRates.push({ date: month, grade, yieldRate });
    });

    // Process Review Data (Monthly)
    REVIEW_TYPES.forEach(type => {
      REVIEW_REASONS.forEach(reason => {
        processReviews.push({
          date: month,
          type,
          reason,
          count: Math.floor(Math.random() * 50) + 20,
          weight: Math.round(50 + Math.random() * 200)
        });
      });
    });
  });

  // Monthly historical data for new sets
  months.forEach(month => {
    GRADES.forEach(grade => {
      materialScrap.push({ date: month, grade, weight: Math.round(20 + Math.random() * 100) });
    });

    AUXILIARY_MATERIALS.forEach(name => {
      auxiliaryMaterials.push({
        date: month,
        name,
        department: DEPARTMENTS[Math.floor(Math.random() * DEPARTMENTS.length)],
        workshop: WORKSHOPS[Math.floor(Math.random() * WORKSHOPS.length)],
        process: PROCESSES[Math.floor(Math.random() * PROCESSES.length)],
        amount: Math.round(5000 + Math.random() * 15000)
      });
    });

    SPARE_PARTS.forEach(name => {
      spareParts.push({
        date: month,
        name,
        department: DEPARTMENTS[Math.floor(Math.random() * DEPARTMENTS.length)],
        workshop: WORKSHOPS[Math.floor(Math.random() * WORKSHOPS.length)],
        process: PROCESSES[Math.floor(Math.random() * PROCESSES.length)],
        amount: Math.round(10000 + Math.random() * 50000)
      });
    });

    REGIONS.forEach(region => {
      const salesperson = SALESPEOPLE[Math.floor(Math.random() * SALESPEOPLE.length)];
      
      GRADES.forEach(grade => {
        // Use a slightly lower base for historical data to ensure growth (positive MoM/YoY)
        orders.push({ date: month, grade, region, salesperson, weight: Math.round(400 + Math.random() * 1500) });
        sales.push({
          date: month,
          grade,
          region,
          salesperson,
          thickness: THICKNESS_RANGES[Math.floor(Math.random() * THICKNESS_RANGES.length)],
          weight: Math.round(400 + Math.random() * 2000)
        });
      });
      returns.push({ date: month, region, salesperson, weight: Math.round(5 + Math.random() * 80) });
      collections.push({ date: month, region, salesperson, amount: Math.round(40000 + Math.random() * 150000) });
      receivables.push({ date: month, region, salesperson, amount: Math.round(150000 + Math.random() * 400000) });
      overdue.push({ date: month, region, salesperson, amount: Math.round(15000 + Math.random() * 80000) });
    });
  });

  return { 
    production, rawMaterials, inbound, inventory, yieldRates, 
    materialYieldRates, materialComprehensiveYieldRates, processReviews,
    materialScrap, auxiliaryMaterials, spareParts, orders, sales, returns,
    collections, receivables, overdue
  };
};

const allData = generateMockData();
export const PRODUCTION_DATA = allData.production;
export const RAW_MATERIAL_DATA = allData.rawMaterials;
export const INBOUND_DATA = allData.inbound;
export const INVENTORY_DATA = allData.inventory;
export const YIELD_RATE_DATA = allData.yieldRates;
export const MATERIAL_YIELD_RATE_DATA = allData.materialYieldRates;
export const MATERIAL_COMPREHENSIVE_YIELD_RATE_DATA = allData.materialComprehensiveYieldRates;
export const PROCESS_REVIEW_DATA = allData.processReviews;
export const MATERIAL_SCRAP_DATA = allData.materialScrap;
export const AUXILIARY_MATERIAL_DATA = allData.auxiliaryMaterials;
export const SPARE_PART_DATA = allData.spareParts;
export const ORDER_DATA = allData.orders;
export const SALES_DATA = allData.sales;
export const RETURN_DATA = allData.returns;
export const COLLECTION_DATA = allData.collections;
export const RECEIVABLE_DATA = allData.receivables;
export const OVERDUE_DATA = allData.overdue;
