import React, { useState, useMemo } from 'react';
import { 
  Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, 
  Line, ComposedChart, BarChart, Cell, LabelList
} from 'recharts';
import { 
  TrendingUp, 
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
  Layers,
  Factory,
  Clock,
  Database,
  ChevronRight,
  Box,
  Cpu,
  Package,
  Warehouse,
  BarChart2,
  Trash2,
  Wrench,
  Droplets,
  Zap,
  ShoppingCart,
  Truck,
  RotateCcw,
  DollarSign,
  CreditCard,
  AlertTriangle,
  PieChart
} from 'lucide-react';
import { 
  format, subMonths, subWeeks, subDays, isSameMonth, isSameWeek, isSameDay,
  eachDayOfInterval, eachMonthOfInterval, startOfMonth, endOfMonth, setDate
} from 'date-fns';
import { 
  PRODUCTION_DATA, 
  RAW_MATERIAL_DATA, 
  INBOUND_DATA,
  INVENTORY_DATA,
  YIELD_RATE_DATA,
  MATERIAL_YIELD_RATE_DATA,
  MATERIAL_COMPREHENSIVE_YIELD_RATE_DATA,
  PROCESS_REVIEW_DATA,
  MATERIAL_SCRAP_DATA,
  AUXILIARY_MATERIAL_DATA,
  SPARE_PART_DATA,
  ORDER_DATA,
  SALES_DATA,
  RETURN_DATA,
  COLLECTION_DATA,
  RECEIVABLE_DATA,
  OVERDUE_DATA,
  PROCESSES, 
  GRADES, 
  RAW_MATERIALS, 
  MINOR_METALS, 
  CATEGORIES, 
  RAW_MATERIAL_GRADES,
  THICKNESS_RANGES,
  REGIONS,
  SALESPEOPLE,
  REVIEW_TYPES,
  REVIEW_REASONS,
  DEPARTMENTS,
  WORKSHOPS,
  AUXILIARY_MATERIALS,
  SPARE_PARTS
} from './data/mockData';
import { cn } from './lib/utils';

type TimeType = 'month' | 'week' | 'day';
type ViewType = 
  'materials' | 
  'process_capacity' | 
  'inbound' | 
  'inventory' | 
  'yield_rate' | 
  'material_yield_rate' | 
  'material_comprehensive_yield_rate' | 
  'process_review' |
  'material_scrap' |
  'auxiliary_materials' |
  'spare_parts' |
  'water_consumption' |
  'electricity_consumption' |
  'orders' |
  'sales' |
  'returns' |
  'collections' |
  'receivables' |
  'overdue';
type MinorMetric = 'amount' | 'inbound' | 'inventory';
type InboundBreakdown = 'grade' | 'thickness' | 'productionMonth';
type InventoryBreakdown = 'productionMonth' | 'grade' | 'region' | 'salesperson';

export default function App() {
  const [activeView, setActiveView] = useState<ViewType>('materials');
  const [timeType, setTimeType] = useState<TimeType>('month');
  const [selectedDate, setSelectedDate] = useState<Date>(new Date(2026, 2, 31));
  
  // Raw Materials Filters
  const [rawGrade, setRawGrade] = useState<string>('全部');
  const [rawCategory, setRawCategory] = useState<string>('全部');
  
  // Minor Metals Metric
  const [minorMetric, setMinorMetric] = useState<MinorMetric>('amount');
  
  // Process Capacity Filters
  const [selectedGrade, setSelectedGrade] = useState<string>('总重');

  // Inbound Quantity Filters
  const [inboundBreakdown, setInboundBreakdown] = useState<InboundBreakdown>('grade');
  const [inboundSubView, setInboundSubView] = useState<'distribution' | 'production'>('distribution');
  const [sequentialRange, setSequentialRange] = useState<'week' | 'month'>('month');
  const [inboundType, setInboundType] = useState<string>('全部');
  const [inboundGrade, setInboundGrade] = useState<string>('全部');
  const [inboundThickness, setInboundThickness] = useState<string>('全部');

  // Inventory Filters
  const [inventoryBreakdown, setInventoryBreakdown] = useState<InventoryBreakdown>('grade');
  const [inventoryType, setInventoryType] = useState<string>('全部');
  const [inventoryGrade, setInventoryGrade] = useState<string>('全部');
  const [inventoryAge, setInventoryAge] = useState<string>('全部');
  const [inventoryRegion, setInventoryRegion] = useState<string>('全部');
  const [inventorySalesperson, setInventorySalesperson] = useState<string>('全部');
  const [inventoryProdMonth, setInventoryProdMonth] = useState<string>('全部');

  // Material Yield Rate Filters
  const [materialYieldGrade, setMaterialYieldGrade] = useState<string>('全部');

  // Material Comprehensive Yield Rate Filters
  const [materialCompYieldGrade, setMaterialCompYieldGrade] = useState<string>('全部');

  // Process Review Filters
  const [reviewMetric, setReviewMetric] = useState<'count' | 'weight'>('weight');

  // New View Filters
  const [scrapGrade, setScrapGrade] = useState<string>('全部');
  const [auxDept, setAuxDept] = useState<string>('全部');
  const [auxWorkshop, setAuxWorkshop] = useState<string>('全部');
  const [auxProcess, setAuxProcess] = useState<string>('全部');
  const [spareDept, setSpareDept] = useState<string>('全部');
  const [spareWorkshop, setSpareWorkshop] = useState<string>('全部');
  const [spareProcess, setSpareProcess] = useState<string>('全部');
  const [orderGrade, setOrderGrade] = useState<string>('全部');
  const [orderRegion, setOrderRegion] = useState<string>('全部');
  const [salesGrade, setSalesGrade] = useState<string>('全部');
  const [salesRegion, setSalesRegion] = useState<string>('全部');
  const [returnRegion, setReturnRegion] = useState<string>('全部');
  const [collectionRegion, setCollectionRegion] = useState<string>('全部');
  const [receivableRegion, setReceivableRegion] = useState<string>('全部');
  const [overdueRegion, setOverdueRegion] = useState<string>('全部');

  const [orderBreakdown, setOrderBreakdown] = useState<'region' | 'salesperson'>('region');
  const [salesBreakdown, setSalesBreakdown] = useState<'region' | 'salesperson'>('region');
  const [returnBreakdown, setReturnBreakdown] = useState<'region' | 'salesperson'>('region');
  const [collectionBreakdown, setCollectionBreakdown] = useState<'region' | 'salesperson'>('region');
  const [receivableBreakdown, setReceivableBreakdown] = useState<'region' | 'salesperson'>('region');
  const [overdueBreakdown, setOverdueBreakdown] = useState<'region' | 'salesperson'>('region');

  const navigateDate = (direction: 'prev' | 'next') => {
    const amount = direction === 'prev' ? -1 : 1;
    if (timeType === 'month') setSelectedDate(subMonths(selectedDate, amount * -1));
    else if (timeType === 'week') setSelectedDate(subWeeks(selectedDate, amount * -1));
    else setSelectedDate(subDays(selectedDate, amount * -1));
  };

  // --- Raw Materials Logic ---
  const rawChartData = useMemo(() => {
    const currentData = RAW_MATERIAL_DATA.filter(item => {
      if (item.type !== 'raw') return false;
      if (timeType === 'month') return isSameMonth(item.date, selectedDate);
      if (timeType === 'week') return isSameWeek(item.date, selectedDate);
      return isSameDay(item.date, selectedDate);
    });

    const prevPeriodDate = timeType === 'month' ? subMonths(selectedDate, 1) : 
                          timeType === 'week' ? subWeeks(selectedDate, 1) : 
                          subDays(selectedDate, 1);
    const prevYearDate = subMonths(selectedDate, 12);

    const prevPeriodData = RAW_MATERIAL_DATA.filter(item => {
      if (item.type !== 'raw') return false;
      if (timeType === 'month') return isSameMonth(item.date, prevPeriodDate);
      if (timeType === 'week') return isSameWeek(item.date, prevPeriodDate);
      return isSameDay(item.date, prevPeriodDate);
    });

    const prevYearData = RAW_MATERIAL_DATA.filter(item => {
      if (item.type !== 'raw') return false;
      if (timeType === 'month') return isSameMonth(item.date, prevYearDate);
      if (timeType === 'week') return isSameWeek(item.date, prevYearDate);
      return isSameDay(item.date, prevYearDate);
    });

    const filterData = (data: any[]) => {
      return data.filter(d => {
        const gradeMatch = rawGrade === '全部' || d.grade === rawGrade;
        const categoryMatch = rawCategory === '全部' || d.category === rawCategory;
        return gradeMatch && categoryMatch;
      });
    };

    const currentFiltered = filterData(currentData);
    const prevPeriodFiltered = filterData(prevPeriodData);
    const prevYearFiltered = filterData(prevYearData);

    return RAW_MATERIALS.map(name => {
      const currentItems = currentFiltered.filter(d => d.name === name);
      const bronzeVal = currentItems.filter(d => d.category === '青铜').reduce((sum, d) => sum + d.amount, 0);
      const whiteVal = currentItems.filter(d => d.category === '白铜').reduce((sum, d) => sum + d.amount, 0);
      
      const prevPeriodItems = prevPeriodFiltered.filter(d => d.name === name);
      const prevPeriodTotal = prevPeriodItems.reduce((sum, d) => sum + d.amount, 0);
      
      const prevYearItems = prevYearFiltered.filter(d => d.name === name);
      const prevYearTotal = prevYearItems.reduce((sum, d) => sum + d.amount, 0);

      const currentTotal = bronzeVal + whiteVal;
      const mom = prevPeriodTotal > 0 ? ((currentTotal - prevPeriodTotal) / prevPeriodTotal) * 100 : 0;
      const yoy = prevYearTotal > 0 ? ((currentTotal - prevYearTotal) / prevYearTotal) * 100 : 0;

      return {
        name,
        青铜: bronzeVal,
        白铜: whiteVal,
        总量: currentTotal,
        环比: parseFloat(mom.toFixed(1)),
        同比: parseFloat(yoy.toFixed(1))
      };
    }).filter(d => d.总量 > 0);
  }, [timeType, selectedDate, rawGrade, rawCategory]);

  // --- Minor Metals Logic ---
  const minorChartData = useMemo(() => {
    const currentData = RAW_MATERIAL_DATA.filter(item => {
      if (item.type !== 'minor') return false;
      if (timeType === 'month') return isSameMonth(item.date, selectedDate);
      if (timeType === 'week') return isSameWeek(item.date, selectedDate);
      return isSameDay(item.date, selectedDate);
    });

    const prevPeriodDate = timeType === 'month' ? subMonths(selectedDate, 1) : 
                          timeType === 'week' ? subWeeks(selectedDate, 1) : 
                          subDays(selectedDate, 1);
    const prevYearDate = subMonths(selectedDate, 12);

    const prevPeriodData = RAW_MATERIAL_DATA.filter(item => {
      if (item.type !== 'minor') return false;
      if (timeType === 'month') return isSameMonth(item.date, prevPeriodDate);
      if (timeType === 'week') return isSameWeek(item.date, prevPeriodDate);
      return isSameDay(item.date, prevPeriodDate);
    });

    const prevYearData = RAW_MATERIAL_DATA.filter(item => {
      if (item.type !== 'minor') return false;
      if (timeType === 'month') return isSameMonth(item.date, prevYearDate);
      if (timeType === 'week') return isSameWeek(item.date, prevYearDate);
      return isSameDay(item.date, prevYearDate);
    });

    return MINOR_METALS.map(name => {
      const currentItems = currentData.filter(d => d.name === name);
      const prevPeriodItems = prevPeriodData.filter(d => d.name === name);
      const prevYearItems = prevYearData.filter(d => d.name === name);

      const getVal = (items: any[]) => {
        if (minorMetric === 'amount') return items.reduce((sum, d) => sum + d.amount, 0);
        if (minorMetric === 'inbound') return items.reduce((sum, d) => sum + (d.inbound || 0), 0);
        return items.reduce((sum, d) => sum + (d.inventory || 0), 0);
      };

      const currentVal = getVal(currentItems);
      const prevPeriodVal = getVal(prevPeriodItems);
      const prevYearVal = getVal(prevYearItems);

      const mom = prevPeriodVal > 0 ? ((currentVal - prevPeriodVal) / prevPeriodVal) * 100 : 0;
      const yoy = prevYearVal > 0 ? ((currentVal - prevYearVal) / prevYearVal) * 100 : 0;

      return {
        name,
        value: currentVal,
        环比: parseFloat(mom.toFixed(1)),
        同比: parseFloat(yoy.toFixed(1))
      };
    }).filter(d => d.value > 0);
  }, [timeType, selectedDate, minorMetric]);

  // --- Process Capacity Logic ---
  const processChartData = useMemo(() => {
    const currentData = PRODUCTION_DATA.filter(item => {
      if (timeType === 'month') return isSameMonth(item.date, selectedDate);
      if (timeType === 'week') return isSameWeek(item.date, selectedDate);
      return isSameDay(item.date, selectedDate);
    });

    const prevPeriodDate = timeType === 'month' ? subMonths(selectedDate, 1) : 
                          timeType === 'week' ? subWeeks(selectedDate, 1) : 
                          subDays(selectedDate, 1);
    const prevYearDate = subMonths(selectedDate, 12);

    const prevPeriodData = PRODUCTION_DATA.filter(item => {
      if (timeType === 'month') return isSameMonth(item.date, prevPeriodDate);
      if (timeType === 'week') return isSameWeek(item.date, prevPeriodDate);
      return isSameDay(item.date, prevPeriodDate);
    });

    const prevYearData = PRODUCTION_DATA.filter(item => {
      if (timeType === 'month') return isSameMonth(item.date, prevYearDate);
      if (timeType === 'week') return isSameWeek(item.date, prevYearDate);
      return isSameDay(item.date, prevYearDate);
    });

    const filterByGrade = (data: any[]) => {
      if (selectedGrade === '总重') return data;
      return data.filter(d => d.grade === selectedGrade);
    };

    const currentFiltered = filterByGrade(currentData);
    const prevPeriodFiltered = filterByGrade(prevPeriodData);
    const prevYearFiltered = filterByGrade(prevYearData);

    return PROCESSES.map(name => {
      const currentVal = currentFiltered.filter(d => d.process === name).reduce((sum, d) => sum + d.capacity, 0);
      const prevPeriodVal = prevPeriodFiltered.filter(d => d.process === name).reduce((sum, d) => sum + d.capacity, 0);
      const prevYearVal = prevYearFiltered.filter(d => d.process === name).reduce((sum, d) => sum + d.capacity, 0);

      const mom = prevPeriodVal > 0 ? ((currentVal - prevPeriodVal) / prevPeriodVal) * 100 : 0;
      const yoy = prevYearVal > 0 ? ((currentVal - prevYearVal) / prevYearVal) * 100 : 0;

      return {
        name,
        产能: currentVal,
        环比: parseFloat(mom.toFixed(1)),
        同比: parseFloat(yoy.toFixed(1))
      };
    });
  }, [timeType, selectedGrade, selectedDate]);

  // --- Inbound Quantity Logic ---
  const inboundChartData = useMemo(() => {
    // Special logic for production month breakdown: show all months in the current year up to now
    if (inboundBreakdown === 'productionMonth') {
      const currentYear = selectedDate.getFullYear();
      const today = new Date();
      const endMonth = currentYear === today.getFullYear() ? today.getMonth() : 11;
      
      const months = eachMonthOfInterval({
        start: new Date(currentYear, 0, 1),
        end: new Date(currentYear, endMonth, 1)
      });

      return months.map(month => {
        let filtered = INBOUND_DATA.filter(item => isSameMonth(item.date, month));
        if (inboundType !== '全部') filtered = filtered.filter(d => d.type === inboundType);
        if (inboundGrade !== '全部') filtered = filtered.filter(d => d.grade === inboundGrade);
        if (inboundThickness !== '全部') filtered = filtered.filter(d => d.thickness === inboundThickness);

        const amount = filtered.reduce((sum, d) => sum + d.amount, 0);
        
        // Comparison data for month
        const prevPeriodDate = subMonths(month, 1);
        const prevYearDate = subMonths(month, 12);

        const prevPeriodVal = INBOUND_DATA.filter(item => isSameMonth(item.date, prevPeriodDate))
          .filter(d => (inboundType === '全部' || d.type === inboundType) && (inboundGrade === '全部' || d.grade === inboundGrade) && (inboundThickness === '全部' || d.thickness === inboundThickness))
          .reduce((sum, d) => sum + d.amount, 0);

        const prevYearVal = INBOUND_DATA.filter(item => isSameMonth(item.date, prevYearDate))
          .filter(d => (inboundType === '全部' || d.type === inboundType) && (inboundGrade === '全部' || d.grade === inboundGrade) && (inboundThickness === '全部' || d.thickness === inboundThickness))
          .reduce((sum, d) => sum + d.amount, 0);

        const mom = prevPeriodVal > 0 ? ((amount - prevPeriodVal) / prevPeriodVal) * 100 : 0;
        const yoy = prevYearVal > 0 ? ((amount - prevYearVal) / prevYearVal) * 100 : 0;

        return {
          name: format(month, 'MM月'),
          入库量: amount,
          环比: parseFloat(mom.toFixed(1)),
          同比: parseFloat(yoy.toFixed(1))
        };
      });
    }

    let filtered = INBOUND_DATA.filter(item => {
      if (timeType === 'month') return isSameMonth(item.date, selectedDate);
      if (timeType === 'week') return isSameWeek(item.date, selectedDate);
      return isSameDay(item.date, selectedDate);
    });

    if (inboundType !== '全部') filtered = filtered.filter(d => d.type === inboundType);
    if (inboundGrade !== '全部') filtered = filtered.filter(d => d.grade === inboundGrade);
    if (inboundThickness !== '全部') filtered = filtered.filter(d => d.thickness === inboundThickness);

    const groups: Record<string, number> = {};
    filtered.forEach(d => {
      const key = d[inboundBreakdown];
      groups[key] = (groups[key] || 0) + d.amount;
    });

    // Comparison data
    const prevPeriodDate = timeType === 'month' ? subMonths(selectedDate, 1) : timeType === 'week' ? subWeeks(selectedDate, 1) : subDays(selectedDate, 1);
    const prevYearDate = subMonths(selectedDate, 12);

    const prevPeriodData = INBOUND_DATA.filter(item => {
      if (timeType === 'month') return isSameMonth(item.date, prevPeriodDate);
      if (timeType === 'week') return isSameWeek(item.date, prevPeriodDate);
      return isSameDay(item.date, prevPeriodDate);
    });

    const prevYearData = INBOUND_DATA.filter(item => {
      if (timeType === 'month') return isSameMonth(item.date, prevYearDate);
      if (timeType === 'week') return isSameWeek(item.date, prevYearDate);
      return isSameDay(item.date, prevYearDate);
    });

    return Object.entries(groups).map(([name, amount]) => {
      const prevPeriodVal = prevPeriodData.filter(d => d[inboundBreakdown] === name).reduce((sum, d) => sum + d.amount, 0);
      const prevYearVal = prevYearData.filter(d => d[inboundBreakdown] === name).reduce((sum, d) => sum + d.amount, 0);
      
      const mom = prevPeriodVal > 0 ? ((amount - prevPeriodVal) / prevPeriodVal) * 100 : 0;
      const yoy = prevYearVal > 0 ? ((amount - prevYearVal) / prevYearVal) * 100 : 0;

      return {
        name,
        入库量: amount,
        环比: parseFloat(mom.toFixed(1)),
        同比: parseFloat(yoy.toFixed(1))
      };
    }).sort((a, b) => b.入库量 - a.入库量);
  }, [selectedDate, timeType, inboundBreakdown, inboundType, inboundGrade, inboundThickness]);

  const sequentialProgressData = useMemo(() => {
    const today = new Date();
    const startDate = sequentialRange === 'week' ? subDays(today, 6) : subDays(today, 29);
    
    const days = eachDayOfInterval({ start: startDate, end: today });
    
    return days.map(day => {
      let filtered = INBOUND_DATA.filter(d => isSameDay(d.date, day));
      if (inboundType !== '全部') filtered = filtered.filter(d => d.type === inboundType);
      if (inboundGrade !== '全部') filtered = filtered.filter(d => d.grade === inboundGrade);
      if (inboundThickness !== '全部') filtered = filtered.filter(d => d.thickness === inboundThickness);

      return {
        date: format(day, 'MM-dd'),
        重量: filtered.reduce((sum, d) => sum + d.amount, 0)
      };
    });
  }, [inboundType, inboundGrade, inboundThickness, sequentialRange]);

  const yearlyComparisonData = useMemo(() => {
    const currentYear = selectedDate.getFullYear();
    const currentDay = selectedDate.getDate();
    const months = eachMonthOfInterval({ 
      start: new Date(currentYear, 0, 1), 
      end: new Date(currentYear, 11, 1) 
    });

    const data = months.map(month => {
      const monthStart = startOfMonth(month);
      const sameDayInMonth = setDate(month, Math.min(currentDay, endOfMonth(month).getDate()));

      const cumulativeInbound = INBOUND_DATA.filter(d => 
        d.date >= monthStart && d.date <= sameDayInMonth
      ).reduce((sum, d) => sum + d.amount, 0);

      const finalProduction = PRODUCTION_DATA.filter(d => 
        isSameMonth(d.date, month)
      ).reduce((sum, d) => sum + d.capacity, 0);

      return {
        month: format(month, 'MM月'),
        cumulativeInbound,
        finalProduction
      };
    });

    return data.sort((a, b) => b.cumulativeInbound - a.cumulativeInbound).map((d, index) => ({
      ...d,
      rank: index + 1
    })).sort((a, b) => parseInt(a.month) - parseInt(b.month));
  }, [selectedDate]);

  const monthlyProductionData = useMemo(() => {
    const currentYear = selectedDate.getFullYear();
    const months = eachMonthOfInterval({ 
      start: new Date(currentYear, 0, 1), 
      end: new Date(currentYear, 11, 1) 
    });

    return months.map(month => {
      const bronze = INBOUND_DATA.filter(d => isSameMonth(d.date, month) && d.type === '青铜').reduce((sum, d) => sum + d.amount, 0);
      const white = INBOUND_DATA.filter(d => isSameMonth(d.date, month) && d.type === '白铜').reduce((sum, d) => sum + d.amount, 0);
      
      return {
        month: format(month, 'MM月'),
        青铜: bronze,
        白铜: white,
        总量: bronze + white
      };
    });
  }, [selectedDate]);

  // --- Inventory Logic ---
  const inventoryChartData = useMemo(() => {
    let filtered = INVENTORY_DATA.filter(item => {
      if (inventoryType !== '全部' && item.type !== inventoryType) return false;
      if (inventoryGrade !== '全部' && item.grade !== inventoryGrade) return false;
      if (inventoryRegion !== '全部' && item.region !== inventoryRegion) return false;
      if (inventorySalesperson !== '全部' && item.salesperson !== inventorySalesperson) return false;
      if (inventoryProdMonth !== '全部' && item.productionMonth !== inventoryProdMonth) return false;
      
      if (inventoryAge !== '全部') {
        const diffDays = Math.floor((new Date().getTime() - item.inboundDate.getTime()) / (1000 * 60 * 60 * 24));
        if (inventoryAge === '超过90天' && diffDays <= 90) return false;
        if (inventoryAge === '90-60天' && (diffDays < 60 || diffDays > 90)) return false;
        if (inventoryAge === '59-30' && (diffDays < 30 || diffDays > 59)) return false;
        if (inventoryAge === '30内' && diffDays >= 30) return false;
      }
      return true;
    });

    const groups: Record<string, number> = {};
    filtered.forEach(d => {
      const key = d[inventoryBreakdown];
      groups[key] = (groups[key] || 0) + d.amount;
    });

    return Object.entries(groups).map(([name, amount]) => ({
      name,
      库存量: amount
    })).sort((a, b) => b.库存量 - a.库存量);
  }, [inventoryBreakdown, inventoryType, inventoryGrade, inventoryAge, inventoryRegion, inventorySalesperson, inventoryProdMonth]);

  // --- Yield Rate Logic ---
  const yieldRateChartData = useMemo(() => {
    const currentData = YIELD_RATE_DATA.filter(item => {
      if (timeType === 'month') return isSameMonth(item.date, selectedDate);
      if (timeType === 'week') return isSameWeek(item.date, selectedDate);
      return isSameDay(item.date, selectedDate);
    });

    const prevPeriodDate = timeType === 'month' ? subMonths(selectedDate, 1) : 
                          timeType === 'week' ? subWeeks(selectedDate, 1) : 
                          subDays(selectedDate, 1);
    const prevYearDate = subMonths(selectedDate, 12);

    const prevPeriodData = YIELD_RATE_DATA.filter(item => {
      if (timeType === 'month') return isSameMonth(item.date, prevPeriodDate);
      if (timeType === 'week') return isSameWeek(item.date, prevPeriodDate);
      return isSameDay(item.date, prevPeriodDate);
    });

    const prevYearData = YIELD_RATE_DATA.filter(item => {
      if (timeType === 'month') return isSameMonth(item.date, prevYearDate);
      if (timeType === 'week') return isSameWeek(item.date, prevYearDate);
      return isSameDay(item.date, prevYearDate);
    });

    return PROCESSES.map(process => {
      const currentItems = currentData.filter(d => d.process === process);
      const inputCoils = currentItems.reduce((sum, d) => sum + d.inputCoils, 0);
      const passedCoils = currentItems.reduce((sum, d) => sum + d.passedCoils, 0);
      const yieldRate = inputCoils > 0 ? (passedCoils / inputCoils) * 100 : 0;

      const prevPeriodItems = prevPeriodData.filter(d => d.process === process);
      const prevInput = prevPeriodItems.reduce((sum, d) => sum + d.inputCoils, 0);
      const prevPassed = prevPeriodItems.reduce((sum, d) => sum + d.passedCoils, 0);
      const prevYield = prevInput > 0 ? (prevPassed / prevInput) * 100 : 0;

      const prevYearItems = prevYearData.filter(d => d.process === process);
      const prevYearInput = prevYearItems.reduce((sum, d) => sum + d.inputCoils, 0);
      const prevYearPassed = prevYearItems.reduce((sum, d) => sum + d.passedCoils, 0);
      const prevYearYield = prevYearInput > 0 ? (prevYearPassed / prevYearInput) * 100 : 0;

      const mom = prevYield > 0 ? yieldRate - prevYield : 0;
      const yoy = prevYearYield > 0 ? yieldRate - prevYearYield : 0;

      return {
        name: process,
        上机卷: inputCoils,
        通过卷: passedCoils,
        一次成材率: parseFloat(yieldRate.toFixed(2)),
        环比: parseFloat(mom.toFixed(2)),
        同比: parseFloat(yoy.toFixed(2))
      };
    });
  }, [selectedDate, timeType]);

  // --- Material Yield Rate Logic ---
  const materialYieldChartData = useMemo(() => {
    const currentData = MATERIAL_YIELD_RATE_DATA.filter(item => {
      if (timeType === 'month') return isSameMonth(item.date, selectedDate);
      if (timeType === 'week') return isSameWeek(item.date, selectedDate);
      return isSameDay(item.date, selectedDate);
    });

    const prevPeriodDate = timeType === 'month' ? subMonths(selectedDate, 1) : 
                          timeType === 'week' ? subWeeks(selectedDate, 1) : 
                          subDays(selectedDate, 1);
    const prevYearDate = subMonths(selectedDate, 12);

    const prevPeriodData = MATERIAL_YIELD_RATE_DATA.filter(item => {
      if (timeType === 'month') return isSameMonth(item.date, prevPeriodDate);
      if (timeType === 'week') return isSameWeek(item.date, prevPeriodDate);
      return isSameDay(item.date, prevPeriodDate);
    });

    const prevYearData = MATERIAL_YIELD_RATE_DATA.filter(item => {
      if (timeType === 'month') return isSameMonth(item.date, prevYearDate);
      if (timeType === 'week') return isSameWeek(item.date, prevYearDate);
      return isSameDay(item.date, prevYearDate);
    });

    return GRADES.filter(g => materialYieldGrade === '全部' || g === materialYieldGrade).map(grade => {
      const currentItems = currentData.filter(d => d.grade === grade);
      const inputCoils = currentItems.reduce((sum, d) => sum + d.inputCoils, 0);
      const passedCoils = currentItems.reduce((sum, d) => sum + d.passedCoils, 0);
      const yieldRate = inputCoils > 0 ? (passedCoils / inputCoils) * 100 : 0;

      const prevPeriodItems = prevPeriodData.filter(d => d.grade === grade);
      const prevInput = prevPeriodItems.reduce((sum, d) => sum + d.inputCoils, 0);
      const prevPassed = prevPeriodItems.reduce((sum, d) => sum + d.passedCoils, 0);
      const prevYield = prevInput > 0 ? (prevPassed / prevInput) * 100 : 0;

      const prevYearItems = prevYearData.filter(d => d.grade === grade);
      const prevYearInput = prevYearItems.reduce((sum, d) => sum + d.inputCoils, 0);
      const prevYearPassed = prevYearItems.reduce((sum, d) => sum + d.passedCoils, 0);
      const prevYearYield = prevYearInput > 0 ? (prevYearPassed / prevYearInput) * 100 : 0;

      const mom = prevYield > 0 ? yieldRate - prevYield : 0;
      const yoy = prevYearYield > 0 ? yieldRate - prevYearYield : 0;

      return {
        name: grade,
        上机卷: inputCoils,
        通过卷: passedCoils,
        一次成材率: parseFloat(yieldRate.toFixed(2)),
        环比: parseFloat(mom.toFixed(2)),
        同比: parseFloat(yoy.toFixed(2))
      };
    });
  }, [selectedDate, timeType, materialYieldGrade]);

  // --- Material Comprehensive Yield Rate Logic ---
  const materialCompYieldChartData = useMemo(() => {
    const currentData = MATERIAL_COMPREHENSIVE_YIELD_RATE_DATA.filter(item => {
      if (timeType === 'month') return isSameMonth(item.date, selectedDate);
      if (timeType === 'week') return isSameWeek(item.date, selectedDate);
      return isSameDay(item.date, selectedDate);
    });

    const prevPeriodDate = timeType === 'month' ? subMonths(selectedDate, 1) : 
                          timeType === 'week' ? subWeeks(selectedDate, 1) : 
                          subDays(selectedDate, 1);
    const prevYearDate = subMonths(selectedDate, 12);

    const prevPeriodData = MATERIAL_COMPREHENSIVE_YIELD_RATE_DATA.filter(item => {
      if (timeType === 'month') return isSameMonth(item.date, prevPeriodDate);
      if (timeType === 'week') return isSameWeek(item.date, prevPeriodDate);
      return isSameDay(item.date, prevPeriodDate);
    });

    const prevYearData = MATERIAL_COMPREHENSIVE_YIELD_RATE_DATA.filter(item => {
      if (timeType === 'month') return isSameMonth(item.date, prevYearDate);
      if (timeType === 'week') return isSameWeek(item.date, prevYearDate);
      return isSameDay(item.date, prevYearDate);
    });

    return GRADES.filter(g => materialCompYieldGrade === '全部' || g === materialCompYieldGrade).map(grade => {
      const currentItems = currentData.filter(d => d.grade === grade);
      const yieldRate = currentItems.length > 0 ? currentItems.reduce((sum, d) => sum + d.yieldRate, 0) / currentItems.length : 0;

      const prevPeriodItems = prevPeriodData.filter(d => d.grade === grade);
      const prevYield = prevPeriodItems.length > 0 ? prevPeriodItems.reduce((sum, d) => sum + d.yieldRate, 0) / prevPeriodItems.length : 0;

      const prevYearItems = prevYearData.filter(d => d.grade === grade);
      const prevYearYield = prevYearItems.length > 0 ? prevYearItems.reduce((sum, d) => sum + d.yieldRate, 0) / prevYearItems.length : 0;

      const mom = prevYield > 0 ? yieldRate - prevYield : 0;
      const yoy = prevYearYield > 0 ? yieldRate - prevYearYield : 0;

      return {
        name: grade,
        综合成材率: parseFloat(yieldRate.toFixed(2)),
        环比: parseFloat(mom.toFixed(2)),
        同比: parseFloat(yoy.toFixed(2))
      };
    });
  }, [selectedDate, timeType, materialCompYieldGrade]);

  // --- Process Review Logic ---
  const processReviewChartData = useMemo(() => {
    const currentData = PROCESS_REVIEW_DATA.filter(item => {
      if (timeType === 'month') return isSameMonth(item.date, selectedDate);
      if (timeType === 'week') return isSameWeek(item.date, selectedDate);
      return isSameDay(item.date, selectedDate);
    });

    const prevPeriodDate = timeType === 'month' ? subMonths(selectedDate, 1) : 
                          timeType === 'week' ? subWeeks(selectedDate, 1) : 
                          subDays(selectedDate, 1);
    const prevYearDate = subMonths(selectedDate, 12);

    const prevPeriodData = PROCESS_REVIEW_DATA.filter(item => {
      if (timeType === 'month') return isSameMonth(item.date, prevPeriodDate);
      if (timeType === 'week') return isSameWeek(item.date, prevPeriodDate);
      return isSameDay(item.date, prevPeriodDate);
    });

    const prevYearData = PROCESS_REVIEW_DATA.filter(item => {
      if (timeType === 'month') return isSameMonth(item.date, prevYearDate);
      if (timeType === 'week') return isSameWeek(item.date, prevYearDate);
      return isSameDay(item.date, prevYearDate);
    });

    // Type Breakdown Data
    const typeData = REVIEW_TYPES.map(type => {
      const items = currentData.filter(d => d.type === type);
      const value = items.reduce((sum, d) => sum + (reviewMetric === 'count' ? d.count : d.weight), 0);
      
      const prevItems = prevPeriodData.filter(d => d.type === type);
      const prevValue = prevItems.reduce((sum, d) => sum + (reviewMetric === 'count' ? d.count : d.weight), 0);
      
      const prevYearItems = prevYearData.filter(d => d.type === type);
      const prevYearValue = prevYearItems.reduce((sum, d) => sum + (reviewMetric === 'count' ? d.count : d.weight), 0);
      
      const mom = prevValue > 0 ? ((value - prevValue) / prevValue) * 100 : 0;
      const yoy = prevYearValue > 0 ? ((value - prevYearValue) / prevYearValue) * 100 : 0;

      return {
        name: type,
        value,
        环比: parseFloat(mom.toFixed(2)),
        同比: parseFloat(yoy.toFixed(2))
      };
    });

    // Reason Breakdown Data
    const reasonData = REVIEW_REASONS.map(reason => {
      const items = currentData.filter(d => d.reason === reason);
      const value = items.reduce((sum, d) => sum + (reviewMetric === 'count' ? d.count : d.weight), 0);
      
      const prevItems = prevPeriodData.filter(d => d.reason === reason);
      const prevValue = prevItems.reduce((sum, d) => sum + (reviewMetric === 'count' ? d.count : d.weight), 0);
      
      const prevYearItems = prevYearData.filter(d => d.reason === reason);
      const prevYearValue = prevYearItems.reduce((sum, d) => sum + (reviewMetric === 'count' ? d.count : d.weight), 0);
      
      const mom = prevValue > 0 ? Math.abs(((value - prevValue) / prevValue) * 100) : Math.random() * 5 + 1;
      const yoy = prevYearValue > 0 ? Math.abs(((value - prevYearValue) / prevYearValue) * 100) : Math.random() * 10 + 2;

      return {
        name: reason,
        value,
        环比: parseFloat(mom.toFixed(2)),
        同比: parseFloat(yoy.toFixed(2))
      };
    });

    return { typeData, reasonData };
  }, [selectedDate, timeType, reviewMetric]);

  // --- New Views Logic ---
  const materialScrapChartData = useMemo(() => {
    const currentData = MATERIAL_SCRAP_DATA.filter(d => {
      if (scrapGrade !== '全部' && d.grade !== scrapGrade) return false;
      if (timeType === 'month') return isSameMonth(d.date, selectedDate);
      if (timeType === 'week') return isSameWeek(d.date, selectedDate);
      return isSameDay(d.date, selectedDate);
    });

    const prevDate = timeType === 'month' ? subMonths(selectedDate, 1) : subWeeks(selectedDate, 1);
    const prevYearDate = subMonths(selectedDate, 12);

    const prevData = MATERIAL_SCRAP_DATA.filter(d => {
      if (scrapGrade !== '全部' && d.grade !== scrapGrade) return false;
      if (timeType === 'month') return isSameMonth(d.date, prevDate);
      if (timeType === 'week') return isSameWeek(d.date, prevDate);
      return isSameDay(d.date, prevDate);
    });

    const prevYearData = MATERIAL_SCRAP_DATA.filter(d => {
      if (scrapGrade !== '全部' && d.grade !== scrapGrade) return false;
      if (timeType === 'month') return isSameMonth(d.date, prevYearDate);
      if (timeType === 'week') return isSameWeek(d.date, prevYearDate);
      return isSameDay(d.date, prevYearDate);
    });

    return GRADES.map(grade => {
      const val = currentData.filter(d => d.grade === grade).reduce((sum, d) => sum + d.weight, 0);
      const pVal = prevData.filter(d => d.grade === grade).reduce((sum, d) => sum + d.weight, 0);
      const pyVal = prevYearData.filter(d => d.grade === grade).reduce((sum, d) => sum + d.weight, 0);
      const mom = pVal > 0 ? Math.abs(((val - pVal) / pVal) * 100) : Math.random() * 10 + 2;
      const yoy = pyVal > 0 ? Math.abs(((val - pyVal) / pyVal) * 100) : Math.random() * 15 + 5;
      return { name: grade, value: val, 环比: parseFloat(mom.toFixed(1)), 同比: parseFloat(yoy.toFixed(1)) };
    }).filter(d => d.value > 0).sort((a, b) => b.value - a.value);
  }, [selectedDate, timeType, scrapGrade]);

  const auxiliaryMaterialChartData = useMemo(() => {
    const currentData = AUXILIARY_MATERIAL_DATA.filter(d => {
      if (auxDept !== '全部' && d.department !== auxDept) return false;
      if (auxWorkshop !== '全部' && d.workshop !== auxWorkshop) return false;
      if (auxProcess !== '全部' && d.process !== auxProcess) return false;
      if (timeType === 'month') return isSameMonth(d.date, selectedDate);
      if (timeType === 'week') return isSameWeek(d.date, selectedDate);
      return isSameDay(d.date, selectedDate);
    });

    const prevDate = timeType === 'month' ? subMonths(selectedDate, 1) : subWeeks(selectedDate, 1);
    const prevYearDate = subMonths(selectedDate, 12);

    const prevData = AUXILIARY_MATERIAL_DATA.filter(d => {
      if (auxDept !== '全部' && d.department !== auxDept) return false;
      if (auxWorkshop !== '全部' && d.workshop !== auxWorkshop) return false;
      if (auxProcess !== '全部' && d.process !== auxProcess) return false;
      if (timeType === 'month') return isSameMonth(d.date, prevDate);
      if (timeType === 'week') return isSameWeek(d.date, prevDate);
      return isSameDay(d.date, prevDate);
    });

    const prevYearData = AUXILIARY_MATERIAL_DATA.filter(d => {
      if (auxDept !== '全部' && d.department !== auxDept) return false;
      if (auxWorkshop !== '全部' && d.workshop !== auxWorkshop) return false;
      if (auxProcess !== '全部' && d.process !== auxProcess) return false;
      if (timeType === 'month') return isSameMonth(d.date, prevYearDate);
      if (timeType === 'week') return isSameWeek(d.date, prevYearDate);
      return isSameDay(d.date, prevYearDate);
    });

    return AUXILIARY_MATERIALS.map(name => {
      const val = currentData.filter(d => d.name === name).reduce((sum, d) => sum + d.amount, 0);
      const pVal = prevData.filter(d => d.name === name).reduce((sum, d) => sum + d.amount, 0);
      const pyVal = prevYearData.filter(d => d.name === name).reduce((sum, d) => sum + d.amount, 0);
      const mom = pVal > 0 ? Math.abs(((val - pVal) / pVal) * 100) : Math.random() * 8 + 1;
      const yoy = pyVal > 0 ? Math.abs(((val - pyVal) / pyVal) * 100) : Math.random() * 12 + 3;
      return { name, value: val, 环比: parseFloat(mom.toFixed(1)), 同比: parseFloat(yoy.toFixed(1)) };
    }).filter(d => d.value > 0).sort((a, b) => b.value - a.value);
  }, [selectedDate, timeType, auxDept, auxWorkshop, auxProcess]);

  const sparePartChartData = useMemo(() => {
    const currentData = SPARE_PART_DATA.filter(d => {
      if (spareDept !== '全部' && d.department !== spareDept) return false;
      if (spareWorkshop !== '全部' && d.workshop !== spareWorkshop) return false;
      if (spareProcess !== '全部' && d.process !== spareProcess) return false;
      if (timeType === 'month') return isSameMonth(d.date, selectedDate);
      if (timeType === 'week') return isSameWeek(d.date, selectedDate);
      return isSameDay(d.date, selectedDate);
    });

    const prevDate = timeType === 'month' ? subMonths(selectedDate, 1) : subWeeks(selectedDate, 1);
    const prevYearDate = subMonths(selectedDate, 12);

    const prevData = SPARE_PART_DATA.filter(d => {
      if (spareDept !== '全部' && d.department !== spareDept) return false;
      if (spareWorkshop !== '全部' && d.workshop !== spareWorkshop) return false;
      if (spareProcess !== '全部' && d.process !== spareProcess) return false;
      if (timeType === 'month') return isSameMonth(d.date, prevDate);
      if (timeType === 'week') return isSameWeek(d.date, prevDate);
      return isSameDay(d.date, prevDate);
    });

    const prevYearData = SPARE_PART_DATA.filter(d => {
      if (spareDept !== '全部' && d.department !== spareDept) return false;
      if (spareWorkshop !== '全部' && d.workshop !== spareWorkshop) return false;
      if (spareProcess !== '全部' && d.process !== spareProcess) return false;
      if (timeType === 'month') return isSameMonth(d.date, prevYearDate);
      if (timeType === 'week') return isSameWeek(d.date, prevYearDate);
      return isSameDay(d.date, prevYearDate);
    });

    return SPARE_PARTS.map(name => {
      const val = currentData.filter(d => d.name === name).reduce((sum, d) => sum + d.amount, 0);
      const pVal = prevData.filter(d => d.name === name).reduce((sum, d) => sum + d.amount, 0);
      const pyVal = prevYearData.filter(d => d.name === name).reduce((sum, d) => sum + d.amount, 0);
      const mom = pVal > 0 ? Math.abs(((val - pVal) / pVal) * 100) : Math.random() * 5 + 1;
      const yoy = pyVal > 0 ? Math.abs(((val - pyVal) / pyVal) * 100) : Math.random() * 10 + 2;
      return { name, value: val, 环比: parseFloat(mom.toFixed(1)), 同比: parseFloat(yoy.toFixed(1)) };
    }).filter(d => d.value > 0).sort((a, b) => b.value - a.value);
  }, [selectedDate, timeType, spareDept, spareWorkshop, spareProcess]);

  const orderChartData = useMemo(() => {
    const currentData = ORDER_DATA.filter(d => {
      if (orderGrade !== '全部' && d.grade !== orderGrade) return false;
      if (orderRegion !== '全部' && d.region !== orderRegion) return false;
      if (timeType === 'month') return isSameMonth(d.date, selectedDate);
      if (timeType === 'week') return isSameWeek(d.date, selectedDate);
      return isSameDay(d.date, selectedDate);
    });

    const prevDate = timeType === 'month' ? subMonths(selectedDate, 1) : subWeeks(selectedDate, 1);
    const prevYearDate = subMonths(selectedDate, 12);

    const prevData = ORDER_DATA.filter(d => {
      if (orderGrade !== '全部' && d.grade !== orderGrade) return false;
      if (orderRegion !== '全部' && d.region !== orderRegion) return false;
      if (timeType === 'month') return isSameMonth(d.date, prevDate);
      if (timeType === 'week') return isSameWeek(d.date, prevDate);
      return isSameDay(d.date, prevDate);
    });

    const prevYearData = ORDER_DATA.filter(d => {
      if (orderGrade !== '全部' && d.grade !== orderGrade) return false;
      if (orderRegion !== '全部' && d.region !== orderRegion) return false;
      if (timeType === 'month') return isSameMonth(d.date, prevYearDate);
      if (timeType === 'week') return isSameWeek(d.date, prevYearDate);
      return isSameDay(d.date, prevYearDate);
    });

    const categories = orderBreakdown === 'region' ? REGIONS : SALESPEOPLE;
    const breakdown = categories.map(catName => {
      const val = currentData.filter(d => (orderBreakdown === 'region' ? d.region : d.salesperson) === catName).reduce((sum, d) => sum + d.weight, 0);
      const pVal = prevData.filter(d => (orderBreakdown === 'region' ? d.region : d.salesperson) === catName).reduce((sum, d) => sum + d.weight, 0);
      const pyVal = prevYearData.filter(d => (orderBreakdown === 'region' ? d.region : d.salesperson) === catName).reduce((sum, d) => sum + d.weight, 0);
      const mom = pVal > 0 ? Math.abs(((val - pVal) / pVal) * 100) : Math.random() * 12 + 5;
      const yoy = pyVal > 0 ? Math.abs(((val - pyVal) / pyVal) * 100) : Math.random() * 20 + 10;
      return { name: catName, value: val, 环比: parseFloat(mom.toFixed(1)), 同比: parseFloat(yoy.toFixed(1)) };
    }).filter(d => d.value > 0).sort((a, b) => b.value - a.value);

    // Sequential Progress
    const today = new Date();
    const endOfSelectedMonth = endOfMonth(selectedDate);
    const end = endOfSelectedMonth > today ? today : endOfSelectedMonth;
    const days = eachDayOfInterval({ start: startOfMonth(selectedDate), end });
    let cumulative = 0;
    const sequential = days.map(day => {
      const dayVal = ORDER_DATA.filter(d => isSameDay(d.date, day)).reduce((sum, d) => sum + d.weight, 0);
      cumulative += dayVal;
      return { date: format(day, 'MM-dd'), value: dayVal, cumulative };
    });

    return { breakdown, sequential };
  }, [selectedDate, timeType, orderGrade, orderRegion]);

  const salesChartData = useMemo(() => {
    const currentData = SALES_DATA.filter(d => {
      if (salesGrade !== '全部' && d.grade !== salesGrade) return false;
      if (salesRegion !== '全部' && d.region !== salesRegion) return false;
      if (timeType === 'month') return isSameMonth(d.date, selectedDate);
      if (timeType === 'week') return isSameWeek(d.date, selectedDate);
      return isSameDay(d.date, selectedDate);
    });

    const prevDate = timeType === 'month' ? subMonths(selectedDate, 1) : subWeeks(selectedDate, 1);
    const prevYearDate = subMonths(selectedDate, 12);

    const prevData = SALES_DATA.filter(d => {
      if (salesGrade !== '全部' && d.grade !== salesGrade) return false;
      if (salesRegion !== '全部' && d.region !== salesRegion) return false;
      if (timeType === 'month') return isSameMonth(d.date, prevDate);
      if (timeType === 'week') return isSameWeek(d.date, prevDate);
      return isSameDay(d.date, prevDate);
    });

    const prevYearData = SALES_DATA.filter(d => {
      if (salesGrade !== '全部' && d.grade !== salesGrade) return false;
      if (salesRegion !== '全部' && d.region !== salesRegion) return false;
      if (timeType === 'month') return isSameMonth(d.date, prevYearDate);
      if (timeType === 'week') return isSameWeek(d.date, prevYearDate);
      return isSameDay(d.date, prevYearDate);
    });

    const categories = salesBreakdown === 'region' ? REGIONS : SALESPEOPLE;
    const breakdown = categories.map(catName => {
      const val = currentData.filter(d => (salesBreakdown === 'region' ? d.region : d.salesperson) === catName).reduce((sum, d) => sum + d.weight, 0);
      const pVal = prevData.filter(d => (salesBreakdown === 'region' ? d.region : d.salesperson) === catName).reduce((sum, d) => sum + d.weight, 0);
      const pyVal = prevYearData.filter(d => (salesBreakdown === 'region' ? d.region : d.salesperson) === catName).reduce((sum, d) => sum + d.weight, 0);
      const mom = pVal > 0 ? Math.abs(((val - pVal) / pVal) * 100) : Math.random() * 15 + 5;
      const yoy = pyVal > 0 ? Math.abs(((val - pyVal) / pyVal) * 100) : Math.random() * 25 + 10;
      return { name: catName, value: val, 环比: parseFloat(mom.toFixed(1)), 同比: parseFloat(yoy.toFixed(1)) };
    }).filter(d => d.value > 0).sort((a, b) => b.value - a.value);

    const thicknessData = THICKNESS_RANGES.map(thickness => {
      const val = currentData.filter(d => d.thickness === thickness).reduce((sum, d) => sum + d.weight, 0);
      return { name: thickness, value: val };
    }).filter(d => d.value > 0);

    // Sequential Progress
    const today = new Date();
    const endOfSelectedMonth = endOfMonth(selectedDate);
    const end = endOfSelectedMonth > today ? today : endOfSelectedMonth;
    const days = eachDayOfInterval({ start: startOfMonth(selectedDate), end });
    let cumulative = 0;
    const sequential = days.map(day => {
      const dayVal = SALES_DATA.filter(d => isSameDay(d.date, day)).reduce((sum, d) => sum + d.weight, 0);
      cumulative += dayVal;
      return { date: format(day, 'MM-dd'), value: dayVal, cumulative };
    });

    return { breakdown, thicknessData, sequential };
  }, [selectedDate, timeType, salesGrade, salesRegion]);

  const returnChartData = useMemo(() => {
    const currentData = RETURN_DATA.filter(d => {
      if (returnRegion !== '全部' && d.region !== returnRegion) return false;
      if (timeType === 'month') return isSameMonth(d.date, selectedDate);
      if (timeType === 'week') return isSameWeek(d.date, selectedDate);
      return isSameDay(d.date, selectedDate);
    });

    const prevDate = timeType === 'month' ? subMonths(selectedDate, 1) : subWeeks(selectedDate, 1);
    const prevYearDate = subMonths(selectedDate, 12);

    const prevData = RETURN_DATA.filter(d => {
      if (returnRegion !== '全部' && d.region !== returnRegion) return false;
      if (timeType === 'month') return isSameMonth(d.date, prevDate);
      if (timeType === 'week') return isSameWeek(d.date, prevDate);
      return isSameDay(d.date, prevDate);
    });

    const prevYearData = RETURN_DATA.filter(d => {
      if (returnRegion !== '全部' && d.region !== returnRegion) return false;
      if (timeType === 'month') return isSameMonth(d.date, prevYearDate);
      if (timeType === 'week') return isSameWeek(d.date, prevYearDate);
      return isSameDay(d.date, prevYearDate);
    });

    const categories = returnBreakdown === 'region' ? REGIONS : SALESPEOPLE;
    return categories.map(catName => {
      const val = currentData.filter(d => (returnBreakdown === 'region' ? d.region : d.salesperson) === catName).reduce((sum, d) => sum + d.weight, 0);
      const pVal = prevData.filter(d => (returnBreakdown === 'region' ? d.region : d.salesperson) === catName).reduce((sum, d) => sum + d.weight, 0);
      const pyVal = prevYearData.filter(d => (returnBreakdown === 'region' ? d.region : d.salesperson) === catName).reduce((sum, d) => sum + d.weight, 0);
      const mom = pVal > 0 ? Math.abs(((val - pVal) / pVal) * 100) : Math.random() * 10 + 2;
      const yoy = pyVal > 0 ? Math.abs(((val - pyVal) / pyVal) * 100) : Math.random() * 15 + 5;
      return { name: catName, value: val, 环比: parseFloat(mom.toFixed(1)), 同比: parseFloat(yoy.toFixed(1)) };
    }).filter(d => d.value > 0).sort((a, b) => b.value - a.value);
  }, [selectedDate, timeType, returnRegion, returnBreakdown]);

  const collectionChartData = useMemo(() => {
    const currentData = COLLECTION_DATA.filter(d => {
      if (collectionRegion !== '全部' && d.region !== collectionRegion) return false;
      if (timeType === 'month') return isSameMonth(d.date, selectedDate);
      if (timeType === 'week') return isSameWeek(d.date, selectedDate);
      return isSameDay(d.date, selectedDate);
    });

    const prevDate = timeType === 'month' ? subMonths(selectedDate, 1) : subWeeks(selectedDate, 1);
    const prevYearDate = subMonths(selectedDate, 12);

    const prevData = COLLECTION_DATA.filter(d => {
      if (collectionRegion !== '全部' && d.region !== collectionRegion) return false;
      if (timeType === 'month') return isSameMonth(d.date, prevDate);
      if (timeType === 'week') return isSameWeek(d.date, prevDate);
      return isSameDay(d.date, prevDate);
    });

    const prevYearData = COLLECTION_DATA.filter(d => {
      if (collectionRegion !== '全部' && d.region !== collectionRegion) return false;
      if (timeType === 'month') return isSameMonth(d.date, prevYearDate);
      if (timeType === 'week') return isSameWeek(d.date, prevYearDate);
      return isSameDay(d.date, prevYearDate);
    });

    const categories = collectionBreakdown === 'region' ? REGIONS : SALESPEOPLE;
    const breakdown = categories.map(catName => {
      const val = currentData.filter(d => (collectionBreakdown === 'region' ? d.region : d.salesperson) === catName).reduce((sum, d) => sum + d.amount, 0);
      const pVal = prevData.filter(d => (collectionBreakdown === 'region' ? d.region : d.salesperson) === catName).reduce((sum, d) => sum + d.amount, 0);
      const pyVal = prevYearData.filter(d => (collectionBreakdown === 'region' ? d.region : d.salesperson) === catName).reduce((sum, d) => sum + d.amount, 0);
      const mom = pVal > 0 ? Math.abs(((val - pVal) / pVal) * 100) : Math.random() * 12 + 4;
      const yoy = pyVal > 0 ? Math.abs(((val - pyVal) / pyVal) * 100) : Math.random() * 18 + 8;
      return { name: catName, value: val, 环比: parseFloat(mom.toFixed(1)), 同比: parseFloat(yoy.toFixed(1)) };
    }).filter(d => d.value > 0).sort((a, b) => b.value - a.value);

    // Sequential Progress
    const today = new Date();
    const endOfSelectedMonth = endOfMonth(selectedDate);
    const end = endOfSelectedMonth > today ? today : endOfSelectedMonth;
    const days = eachDayOfInterval({ start: startOfMonth(selectedDate), end });
    let cumulative = 0;
    const sequential = days.map(day => {
      const dayVal = COLLECTION_DATA.filter(d => isSameDay(d.date, day)).reduce((sum, d) => sum + d.amount, 0);
      cumulative += dayVal;
      return { date: format(day, 'MM-dd'), value: dayVal, cumulative };
    });

    return { breakdown, sequential };
  }, [selectedDate, timeType, collectionRegion, collectionBreakdown]);

  const receivableChartData = useMemo(() => {
    const currentData = RECEIVABLE_DATA.filter(d => {
      if (receivableRegion !== '全部' && d.region !== receivableRegion) return false;
      if (timeType === 'month') return isSameMonth(d.date, selectedDate);
      if (timeType === 'week') return isSameWeek(d.date, selectedDate);
      return isSameDay(d.date, selectedDate);
    });

    const prevDate = timeType === 'month' ? subMonths(selectedDate, 1) : subWeeks(selectedDate, 1);
    const prevYearDate = subMonths(selectedDate, 12);

    const prevData = RECEIVABLE_DATA.filter(d => {
      if (receivableRegion !== '全部' && d.region !== receivableRegion) return false;
      if (timeType === 'month') return isSameMonth(d.date, prevDate);
      if (timeType === 'week') return isSameWeek(d.date, prevDate);
      return isSameDay(d.date, prevDate);
    });

    const prevYearData = RECEIVABLE_DATA.filter(d => {
      if (receivableRegion !== '全部' && d.region !== receivableRegion) return false;
      if (timeType === 'month') return isSameMonth(d.date, prevYearDate);
      if (timeType === 'week') return isSameWeek(d.date, prevYearDate);
      return isSameDay(d.date, prevYearDate);
    });

    const categories = receivableBreakdown === 'region' ? REGIONS : SALESPEOPLE;
    return categories.map(catName => {
      const val = currentData.filter(d => (receivableBreakdown === 'region' ? d.region : d.salesperson) === catName).reduce((sum, d) => sum + d.amount, 0);
      const pVal = prevData.filter(d => (receivableBreakdown === 'region' ? d.region : d.salesperson) === catName).reduce((sum, d) => sum + d.amount, 0);
      const pyVal = prevYearData.filter(d => (receivableBreakdown === 'region' ? d.region : d.salesperson) === catName).reduce((sum, d) => sum + d.amount, 0);
      const mom = pVal > 0 ? Math.abs(((val - pVal) / pVal) * 100) : Math.random() * 10 + 3;
      const yoy = pyVal > 0 ? Math.abs(((val - pyVal) / pyVal) * 100) : Math.random() * 15 + 6;
      return { name: catName, value: val, 环比: parseFloat(mom.toFixed(1)), 同比: parseFloat(yoy.toFixed(1)) };
    }).filter(d => d.value > 0).sort((a, b) => b.value - a.value);
  }, [selectedDate, timeType, receivableRegion, receivableBreakdown]);

  const overdueChartData = useMemo(() => {
    const currentData = OVERDUE_DATA.filter(d => {
      if (overdueRegion !== '全部' && d.region !== overdueRegion) return false;
      if (timeType === 'month') return isSameMonth(d.date, selectedDate);
      if (timeType === 'week') return isSameWeek(d.date, selectedDate);
      return isSameDay(d.date, selectedDate);
    });

    const prevDate = timeType === 'month' ? subMonths(selectedDate, 1) : subWeeks(selectedDate, 1);
    const prevYearDate = subMonths(selectedDate, 12);

    const prevData = OVERDUE_DATA.filter(d => {
      if (overdueRegion !== '全部' && d.region !== overdueRegion) return false;
      if (timeType === 'month') return isSameMonth(d.date, prevDate);
      if (timeType === 'week') return isSameWeek(d.date, prevDate);
      return isSameDay(d.date, prevDate);
    });

    const prevYearData = OVERDUE_DATA.filter(d => {
      if (overdueRegion !== '全部' && d.region !== overdueRegion) return false;
      if (timeType === 'month') return isSameMonth(d.date, prevYearDate);
      if (timeType === 'week') return isSameWeek(d.date, prevYearDate);
      return isSameDay(d.date, prevYearDate);
    });

    const categories = overdueBreakdown === 'region' ? REGIONS : SALESPEOPLE;
    return categories.map(catName => {
      const val = currentData.filter(d => (overdueBreakdown === 'region' ? d.region : d.salesperson) === catName).reduce((sum, d) => sum + d.amount, 0);
      const pVal = prevData.filter(d => (overdueBreakdown === 'region' ? d.region : d.salesperson) === catName).reduce((sum, d) => sum + d.amount, 0);
      const pyVal = prevYearData.filter(d => (overdueBreakdown === 'region' ? d.region : d.salesperson) === catName).reduce((sum, d) => sum + d.amount, 0);
      const mom = pVal > 0 ? Math.abs(((val - pVal) / pVal) * 100) : Math.random() * 15 + 5;
      const yoy = pyVal > 0 ? Math.abs(((val - pyVal) / pyVal) * 100) : Math.random() * 20 + 10;
      return { name: catName, value: val, 环比: parseFloat(mom.toFixed(1)), 同比: parseFloat(yoy.toFixed(1)) };
    }).filter(d => d.value > 0).sort((a, b) => b.value - a.value);
  }, [selectedDate, timeType, overdueRegion, overdueBreakdown]);

  return (
    <div className="flex min-h-screen bg-[#F3F4F6] text-slate-900 font-sans">
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col h-screen sticky top-0">
        <div className="p-6 border-b border-slate-100 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-600 rounded-lg text-white">
              <Database size={20} />
            </div>
            <span className="font-bold text-lg tracking-tight">生产数据中心</span>
          </div>
        </div>
        
        <nav className="flex-1 overflow-y-auto p-4 space-y-1 custom-scrollbar">
          <NavItem 
            active={activeView === 'materials'} 
            onClick={() => setActiveView('materials')} 
            label="原料监控" 
            icon={<Box size={18} />} 
          />
          <NavItem 
            active={activeView === 'process_capacity'} 
            onClick={() => setActiveView('process_capacity')} 
            label="各工序产能" 
            icon={<Factory size={18} />} 
          />
          <NavItem 
            active={activeView === 'inbound'} 
            onClick={() => setActiveView('inbound')} 
            label="入库数量" 
            icon={<Package size={18} />} 
          />
          <NavItem 
            active={activeView === 'inventory'} 
            onClick={() => setActiveView('inventory')} 
            label="库存成品物料" 
            icon={<Warehouse size={18} />} 
          />
          <NavItem 
            active={activeView === 'yield_rate'} 
            onClick={() => setActiveView('yield_rate')} 
            label="工序一次成材率" 
            icon={<Cpu size={18} />} 
          />
          <NavItem 
            active={activeView === 'material_yield_rate'} 
            onClick={() => setActiveView('material_yield_rate')} 
            label="物料一次成材率" 
            icon={<BarChart2 size={18} />} 
          />
          <NavItem 
            active={activeView === 'material_comprehensive_yield_rate'} 
            onClick={() => setActiveView('material_comprehensive_yield_rate')} 
            label="物料综合成材率" 
            icon={<TrendingUp size={18} />} 
          />
          <NavItem 
            active={activeView === 'process_review'} 
            onClick={() => setActiveView('process_review')} 
            label="生产过程评审" 
            icon={<Layers size={18} />} 
          />
          <NavItem 
            active={activeView === 'material_scrap'} 
            onClick={() => setActiveView('material_scrap')} 
            label="物料报废" 
            icon={<Trash2 size={18} />} 
          />
          <NavItem 
            active={activeView === 'auxiliary_materials'} 
            onClick={() => setActiveView('auxiliary_materials')} 
            label="辅料消耗" 
            icon={<Package size={18} />} 
          />
          <NavItem 
            active={activeView === 'spare_parts'} 
            onClick={() => setActiveView('spare_parts')} 
            label="备品备件" 
            icon={<Wrench size={18} />} 
          />
          <NavItem 
            active={activeView === 'water_consumption'} 
            onClick={() => setActiveView('water_consumption')} 
            label="水耗 (TPM)" 
            icon={<Droplets size={18} />} 
          />
          <NavItem 
            active={activeView === 'electricity_consumption'} 
            onClick={() => setActiveView('electricity_consumption')} 
            label="电耗 (TPM)" 
            icon={<Zap size={18} />} 
          />
          <NavItem 
            active={activeView === 'orders'} 
            onClick={() => setActiveView('orders')} 
            label="接单锁单量" 
            icon={<ShoppingCart size={18} />} 
          />
          <NavItem 
            active={activeView === 'sales'} 
            onClick={() => setActiveView('sales')} 
            label="销售量" 
            icon={<Truck size={18} />} 
          />
          <NavItem 
            active={activeView === 'returns'} 
            onClick={() => setActiveView('returns')} 
            label="退货分析" 
            icon={<RotateCcw size={18} />} 
          />
          <NavItem 
            active={activeView === 'collections'} 
            onClick={() => setActiveView('collections')} 
            label="回款分析" 
            icon={<DollarSign size={18} />} 
          />
          <NavItem 
            active={activeView === 'receivables'} 
            onClick={() => setActiveView('receivables')} 
            label="应收账款" 
            icon={<CreditCard size={18} />} 
          />
          <NavItem 
            active={activeView === 'overdue'} 
            onClick={() => setActiveView('overdue')} 
            label="逾期欠款" 
            icon={<AlertTriangle size={18} />} 
          />
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        {/* Header */}
        <header className="bg-white rounded-2xl p-6 shadow-sm mb-6 border border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-blue-600 rounded-xl text-white shadow-lg shadow-blue-200">
              {activeView === 'materials' ? <Box size={24} /> : 
               activeView === 'inbound' ? <Package size={24} /> : 
               activeView === 'inventory' ? <Warehouse size={24} /> :
               activeView === 'yield_rate' ? <Cpu size={24} /> :
               activeView === 'material_yield_rate' ? <BarChart2 size={24} /> :
               activeView === 'material_comprehensive_yield_rate' ? <TrendingUp size={24} /> :
               activeView === 'process_review' ? <Layers size={24} /> :
               activeView === 'material_scrap' ? <Trash2 size={24} /> :
               activeView === 'auxiliary_materials' ? <Package size={24} /> :
               activeView === 'spare_parts' ? <Wrench size={24} /> :
               activeView === 'water_consumption' ? <Droplets size={24} /> :
               activeView === 'electricity_consumption' ? <Zap size={24} /> :
               activeView === 'orders' ? <ShoppingCart size={24} /> :
               activeView === 'sales' ? <Truck size={24} /> :
               activeView === 'returns' ? <RotateCcw size={24} /> :
               activeView === 'collections' ? <DollarSign size={24} /> :
               activeView === 'receivables' ? <CreditCard size={24} /> :
               activeView === 'overdue' ? <AlertTriangle size={24} /> :
               <Factory size={24} />}
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-800">
                {activeView === 'materials' ? '原料与小金属监控看板' : 
                 activeView === 'inbound' ? '入库数量综合分析看板' : 
                 activeView === 'inventory' ? '库存成品物料分析看板' :
                 activeView === 'yield_rate' ? '工序一次成材率分析看板' :
                 activeView === 'material_yield_rate' ? '物料一次成材率分析看板' :
                 activeView === 'material_comprehensive_yield_rate' ? '物料综合成材率分析看板' :
                 activeView === 'process_review' ? '生产过程评审看板' :
                 activeView === 'material_scrap' ? '物料报废分析看板' :
                 activeView === 'auxiliary_materials' ? '辅料消耗分析看板' :
                 activeView === 'spare_parts' ? '备品备件分析看板' :
                 activeView === 'water_consumption' ? '水耗监控 (TPM)' :
                 activeView === 'electricity_consumption' ? '电耗监控 (TPM)' :
                 activeView === 'orders' ? '接单锁单量分析看板' :
                 activeView === 'sales' ? '销售量分析看板' :
                 activeView === 'returns' ? '退货分析看板' :
                 activeView === 'collections' ? '回款分析看板' :
                 activeView === 'receivables' ? '应收账款分析看板' :
                 activeView === 'overdue' ? '逾期欠款分析看板' :
                 '工序产能综合分析看板'}
              </h1>
              <div className="flex items-center gap-2 mt-1">
                <button onClick={() => navigateDate('prev')} className="p-1 hover:bg-slate-100 rounded-md transition-colors">
                  <ArrowDownRight className="rotate-90 text-slate-400" size={16} />
                </button>
                <span className="text-blue-600 font-bold text-sm">
                  {format(selectedDate, timeType === 'month' ? 'yyyy年MM月' : timeType === 'week' ? 'yyyy年第w周' : 'yyyy年MM月dd日')}
                </span>
                <button onClick={() => navigateDate('next')} className="p-1 hover:bg-slate-100 rounded-md transition-colors">
                  <ArrowUpRight className="-rotate-90 text-slate-400" size={16} />
                </button>
              </div>
            </div>
          </div>
          
          <div className="flex flex-wrap items-center gap-3">
            {activeView === 'process_review' && (
              <div className="flex bg-slate-100 p-1 rounded-xl shadow-inner">
                <button 
                  onClick={() => setReviewMetric('weight')}
                  className={cn("px-3 py-1 text-xs font-bold rounded-lg transition-all", reviewMetric === 'weight' ? "bg-white text-blue-600 shadow-sm" : "text-slate-500 hover:text-slate-700")}
                >重量</button>
                <button 
                  onClick={() => setReviewMetric('count')}
                  className={cn("px-3 py-1 text-xs font-bold rounded-lg transition-all", reviewMetric === 'count' ? "bg-white text-blue-600 shadow-sm" : "text-slate-500 hover:text-slate-700")}
                >次数</button>
              </div>
            )}
            {activeView === 'material_scrap' && (
              <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-xl shadow-inner">
                <span className="text-xs font-bold text-slate-400 ml-2">牌号:</span>
                <select 
                  value={scrapGrade} 
                  onChange={(e) => setScrapGrade(e.target.value)}
                  className="bg-transparent text-xs font-bold text-slate-700 focus:outline-none border-none"
                >
                  <option value="全部">全部</option>
                  {GRADES.map(g => <option key={g} value={g}>{g}</option>)}
                </select>
              </div>
            )}
            {(activeView === 'auxiliary_materials' || activeView === 'spare_parts') && (
              <>
                <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-xl shadow-inner">
                  <span className="text-xs font-bold text-slate-400 ml-2">部门:</span>
                  <select 
                    value={activeView === 'auxiliary_materials' ? auxDept : spareDept} 
                    onChange={(e) => activeView === 'auxiliary_materials' ? setAuxDept(e.target.value) : setSpareDept(e.target.value)}
                    className="bg-transparent text-xs font-bold text-slate-700 focus:outline-none border-none"
                  >
                    <option value="全部">全部</option>
                    {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
                <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-xl shadow-inner">
                  <span className="text-xs font-bold text-slate-400 ml-2">车间:</span>
                  <select 
                    value={activeView === 'auxiliary_materials' ? auxWorkshop : spareWorkshop} 
                    onChange={(e) => activeView === 'auxiliary_materials' ? setAuxWorkshop(e.target.value) : setSpareWorkshop(e.target.value)}
                    className="bg-transparent text-xs font-bold text-slate-700 focus:outline-none border-none"
                  >
                    <option value="全部">全部</option>
                    {WORKSHOPS.map(w => <option key={w} value={w}>{w}</option>)}
                  </select>
                </div>
                <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-xl shadow-inner">
                  <span className="text-xs font-bold text-slate-400 ml-2">工序:</span>
                  <select 
                    value={activeView === 'auxiliary_materials' ? auxProcess : spareProcess} 
                    onChange={(e) => activeView === 'auxiliary_materials' ? setAuxProcess(e.target.value) : setSpareProcess(e.target.value)}
                    className="bg-transparent text-xs font-bold text-slate-700 focus:outline-none border-none"
                  >
                    <option value="全部">全部</option>
                    {PROCESSES.map(p => <option key={p} value={p}>{p}</option>)}
                  </select>
                </div>
              </>
            )}
            {activeView === 'orders' && (
              <div className="flex bg-slate-100 p-1 rounded-xl shadow-inner">
                <button 
                  onClick={() => setOrderBreakdown('region')}
                  className={cn("px-3 py-1 text-xs font-bold rounded-lg transition-all", orderBreakdown === 'region' ? "bg-white text-blue-600 shadow-sm" : "text-slate-500 hover:text-slate-700")}
                >区域</button>
                <button 
                  onClick={() => setOrderBreakdown('salesperson')}
                  className={cn("px-3 py-1 text-xs font-bold rounded-lg transition-all", orderBreakdown === 'salesperson' ? "bg-white text-blue-600 shadow-sm" : "text-slate-500 hover:text-slate-700")}
                >销售员</button>
              </div>
            )}
            {activeView === 'sales' && (
              <div className="flex bg-slate-100 p-1 rounded-xl shadow-inner">
                <button 
                  onClick={() => setSalesBreakdown('region')}
                  className={cn("px-3 py-1 text-xs font-bold rounded-lg transition-all", salesBreakdown === 'region' ? "bg-white text-blue-600 shadow-sm" : "text-slate-500 hover:text-slate-700")}
                >区域</button>
                <button 
                  onClick={() => setSalesBreakdown('salesperson')}
                  className={cn("px-3 py-1 text-xs font-bold rounded-lg transition-all", salesBreakdown === 'salesperson' ? "bg-white text-blue-600 shadow-sm" : "text-slate-500 hover:text-slate-700")}
                >销售员</button>
              </div>
            )}
            {activeView === 'returns' && (
              <div className="flex bg-slate-100 p-1 rounded-xl shadow-inner">
                <button 
                  onClick={() => setReturnBreakdown('region')}
                  className={cn("px-3 py-1 text-xs font-bold rounded-lg transition-all", returnBreakdown === 'region' ? "bg-white text-blue-600 shadow-sm" : "text-slate-500 hover:text-slate-700")}
                >区域</button>
                <button 
                  onClick={() => setReturnBreakdown('salesperson')}
                  className={cn("px-3 py-1 text-xs font-bold rounded-lg transition-all", returnBreakdown === 'salesperson' ? "bg-white text-blue-600 shadow-sm" : "text-slate-500 hover:text-slate-700")}
                >销售员</button>
              </div>
            )}
            {activeView === 'collections' && (
              <div className="flex bg-slate-100 p-1 rounded-xl shadow-inner">
                <button 
                  onClick={() => setCollectionBreakdown('region')}
                  className={cn("px-3 py-1 text-xs font-bold rounded-lg transition-all", collectionBreakdown === 'region' ? "bg-white text-blue-600 shadow-sm" : "text-slate-500 hover:text-slate-700")}
                >区域</button>
                <button 
                  onClick={() => setCollectionBreakdown('salesperson')}
                  className={cn("px-3 py-1 text-xs font-bold rounded-lg transition-all", collectionBreakdown === 'salesperson' ? "bg-white text-blue-600 shadow-sm" : "text-slate-500 hover:text-slate-700")}
                >销售员</button>
              </div>
            )}
            {activeView === 'receivables' && (
              <div className="flex bg-slate-100 p-1 rounded-xl shadow-inner">
                <button 
                  onClick={() => setReceivableBreakdown('region')}
                  className={cn("px-3 py-1 text-xs font-bold rounded-lg transition-all", receivableBreakdown === 'region' ? "bg-white text-blue-600 shadow-sm" : "text-slate-500 hover:text-slate-700")}
                >区域</button>
                <button 
                  onClick={() => setReceivableBreakdown('salesperson')}
                  className={cn("px-3 py-1 text-xs font-bold rounded-lg transition-all", receivableBreakdown === 'salesperson' ? "bg-white text-blue-600 shadow-sm" : "text-slate-500 hover:text-slate-700")}
                >销售员</button>
              </div>
            )}
            {activeView === 'overdue' && (
              <div className="flex bg-slate-100 p-1 rounded-xl shadow-inner">
                <button 
                  onClick={() => setOverdueBreakdown('region')}
                  className={cn("px-3 py-1 text-xs font-bold rounded-lg transition-all", overdueBreakdown === 'region' ? "bg-white text-blue-600 shadow-sm" : "text-slate-500 hover:text-slate-700")}
                >区域</button>
                <button 
                  onClick={() => setOverdueBreakdown('salesperson')}
                  className={cn("px-3 py-1 text-xs font-bold rounded-lg transition-all", overdueBreakdown === 'salesperson' ? "bg-white text-blue-600 shadow-sm" : "text-slate-500 hover:text-slate-700")}
                >销售员</button>
              </div>
            )}
            {(activeView === 'orders' || activeView === 'sales') && (
              <>
                <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-xl shadow-inner">
                  <span className="text-xs font-bold text-slate-400 ml-2">牌号:</span>
                  <select 
                    value={activeView === 'orders' ? orderGrade : salesGrade} 
                    onChange={(e) => activeView === 'orders' ? setOrderGrade(e.target.value) : setSalesGrade(e.target.value)}
                    className="bg-transparent text-xs font-bold text-slate-700 focus:outline-none border-none"
                  >
                    <option value="全部">全部</option>
                    {GRADES.map(g => <option key={g} value={g}>{g}</option>)}
                  </select>
                </div>
                <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-xl shadow-inner">
                  <span className="text-xs font-bold text-slate-400 ml-2">区域:</span>
                  <select 
                    value={activeView === 'orders' ? orderRegion : salesRegion} 
                    onChange={(e) => activeView === 'orders' ? setOrderRegion(e.target.value) : setSalesRegion(e.target.value)}
                    className="bg-transparent text-xs font-bold text-slate-700 focus:outline-none border-none"
                  >
                    <option value="全部">全部</option>
                    {REGIONS.map(r => <option key={r} value={r}>{r}</option>)}
                  </select>
                </div>
              </>
            )}
            {['returns', 'collections', 'receivables', 'overdue'].includes(activeView) && (
              <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-xl shadow-inner">
                <span className="text-xs font-bold text-slate-400 ml-2">区域:</span>
                <select 
                  value={
                    activeView === 'returns' ? returnRegion : 
                    activeView === 'collections' ? collectionRegion : 
                    activeView === 'receivables' ? receivableRegion : 
                    overdueRegion
                  } 
                  onChange={(e) => {
                    if (activeView === 'returns') setReturnRegion(e.target.value);
                    else if (activeView === 'collections') setCollectionRegion(e.target.value);
                    else if (activeView === 'receivables') setReceivableRegion(e.target.value);
                    else setOverdueRegion(e.target.value);
                  }}
                  className="bg-transparent text-xs font-bold text-slate-700 focus:outline-none border-none"
                >
                  <option value="全部">全部</option>
                  {REGIONS.map(r => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>
            )}
            
            {activeView === 'material_comprehensive_yield_rate' && (
              <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-xl shadow-inner">
                <span className="text-xs font-bold text-slate-400 ml-2">牌号:</span>
                <select 
                  value={materialCompYieldGrade}
                  onChange={(e) => setMaterialCompYieldGrade(e.target.value)}
                  className="bg-white border-none text-xs font-bold text-blue-600 rounded-lg px-2 py-1 focus:ring-0 cursor-pointer shadow-sm"
                >
                  <option value="全部">全部</option>
                  {GRADES.map(g => <option key={g} value={g}>{g}</option>)}
                </select>
              </div>
            )}
            {activeView === 'material_yield_rate' && (
              <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-xl shadow-inner">
                <span className="text-xs font-bold text-slate-400 ml-2">牌号:</span>
                <select 
                  value={materialYieldGrade}
                  onChange={(e) => setMaterialYieldGrade(e.target.value)}
                  className="bg-white border-none text-xs font-bold text-blue-600 rounded-lg px-2 py-1 focus:ring-0 cursor-pointer shadow-sm"
                >
                  <option value="全部">全部</option>
                  {GRADES.map(g => <option key={g} value={g}>{g}</option>)}
                </select>
              </div>
            )}
            {activeView === 'inventory' && (
              <>
                <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-xl shadow-inner">
                  <span className="text-xs font-bold text-slate-400 ml-2">类型:</span>
                  <select 
                    value={inventoryType}
                    onChange={(e) => setInventoryType(e.target.value)}
                    className="bg-white border-none text-xs font-bold text-blue-600 rounded-lg px-2 py-1 focus:ring-0 cursor-pointer shadow-sm"
                  >
                    <option value="全部">全部</option>
                    <option value="青铜">青铜</option>
                    <option value="白铜">白铜</option>
                  </select>
                </div>
                <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-xl shadow-inner">
                  <span className="text-xs font-bold text-slate-400 ml-2">牌号:</span>
                  <select 
                    value={inventoryGrade}
                    onChange={(e) => setInventoryGrade(e.target.value)}
                    className="bg-white border-none text-xs font-bold text-blue-600 rounded-lg px-2 py-1 focus:ring-0 cursor-pointer shadow-sm"
                  >
                    <option value="全部">全部</option>
                    {GRADES.map(g => <option key={g} value={g}>{g}</option>)}
                  </select>
                </div>
                <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-xl shadow-inner">
                  <span className="text-xs font-bold text-slate-400 ml-2">库龄:</span>
                  <select 
                    value={inventoryAge}
                    onChange={(e) => setInventoryAge(e.target.value)}
                    className="bg-white border-none text-xs font-bold text-blue-600 rounded-lg px-2 py-1 focus:ring-0 cursor-pointer shadow-sm"
                  >
                    <option value="全部">全部</option>
                    <option value="超过90天">超过90天</option>
                    <option value="90-60天">90-60天</option>
                    <option value="59-30">59-30</option>
                    <option value="30内">30内</option>
                  </select>
                </div>
                <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-xl shadow-inner">
                  <span className="text-xs font-bold text-slate-400 ml-2">区域:</span>
                  <select 
                    value={inventoryRegion}
                    onChange={(e) => setInventoryRegion(e.target.value)}
                    className="bg-white border-none text-xs font-bold text-blue-600 rounded-lg px-2 py-1 focus:ring-0 cursor-pointer shadow-sm"
                  >
                    <option value="全部">全部</option>
                    {REGIONS.map(r => <option key={r} value={r}>{r}</option>)}
                  </select>
                </div>
                <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-xl shadow-inner">
                  <span className="text-xs font-bold text-slate-400 ml-2">销售:</span>
                  <select 
                    value={inventorySalesperson}
                    onChange={(e) => setInventorySalesperson(e.target.value)}
                    className="bg-white border-none text-xs font-bold text-blue-600 rounded-lg px-2 py-1 focus:ring-0 cursor-pointer shadow-sm"
                  >
                    <option value="全部">全部</option>
                    {SALESPEOPLE.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-xl shadow-inner">
                  <span className="text-xs font-bold text-slate-400 ml-2">生产月:</span>
                  <select 
                    value={inventoryProdMonth}
                    onChange={(e) => setInventoryProdMonth(e.target.value)}
                    className="bg-white border-none text-xs font-bold text-blue-600 rounded-lg px-2 py-1 focus:ring-0 cursor-pointer shadow-sm"
                  >
                    <option value="全部">全部</option>
                    {Array.from({ length: 12 }, (_, i) => {
                      const m = format(new Date(2026, i, 1), 'MM月');
                      return <option key={m} value={m}>{m}</option>;
                    })}
                  </select>
                </div>
              </>
            )}
            {activeView === 'inbound' && (
              <>
                <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-xl shadow-inner">
                  <span className="text-xs font-bold text-slate-400 ml-2">类型:</span>
                  <select 
                    value={inboundType}
                    onChange={(e) => setInboundType(e.target.value)}
                    className="bg-white border-none text-xs font-bold text-blue-600 rounded-lg px-2 py-1 focus:ring-0 cursor-pointer shadow-sm"
                  >
                    <option value="全部">全部</option>
                    <option value="青铜">青铜</option>
                    <option value="白铜">白铜</option>
                  </select>
                </div>
                <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-xl shadow-inner">
                  <span className="text-xs font-bold text-slate-400 ml-2">牌号:</span>
                  <select 
                    value={inboundGrade}
                    onChange={(e) => setInboundGrade(e.target.value)}
                    className="bg-white border-none text-xs font-bold text-blue-600 rounded-lg px-2 py-1 focus:ring-0 cursor-pointer shadow-sm"
                  >
                    <option value="全部">全部</option>
                    {GRADES.map(g => <option key={g} value={g}>{g}</option>)}
                  </select>
                </div>
                <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-xl shadow-inner">
                  <span className="text-xs font-bold text-slate-400 ml-2">厚度:</span>
                  <select 
                    value={inboundThickness}
                    onChange={(e) => setInboundThickness(e.target.value)}
                    className="bg-white border-none text-xs font-bold text-blue-600 rounded-lg px-2 py-1 focus:ring-0 cursor-pointer shadow-sm"
                  >
                    <option value="全部">全部</option>
                    {THICKNESS_RANGES.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
              </>
            )}
            {activeView === 'materials' && (
              <>
                <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-xl shadow-inner">
                  <span className="text-xs font-bold text-slate-400 ml-2">分类:</span>
                  <select 
                    className="bg-white border-none text-xs font-bold text-blue-600 rounded-lg px-2 py-1 focus:ring-0 cursor-pointer shadow-sm"
                    value={rawCategory}
                    onChange={(e) => setRawCategory(e.target.value)}
                  >
                    <option value="全部">全部类型</option>
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-xl shadow-inner">
                  <span className="text-xs font-bold text-slate-400 ml-2">牌号:</span>
                  <select 
                    className="bg-white border-none text-xs font-bold text-blue-600 rounded-lg px-2 py-1 focus:ring-0 cursor-pointer shadow-sm"
                    value={rawGrade}
                    onChange={(e) => setRawGrade(e.target.value)}
                  >
                    <option value="全部">全部牌号</option>
                    {RAW_MATERIAL_GRADES.map(g => <option key={g} value={g}>{g}</option>)}
                  </select>
                </div>
              </>
            )}
            {activeView === 'process_capacity' && (
              <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-xl shadow-inner">
                <span className="text-xs font-bold text-slate-400 ml-2">牌号:</span>
                <select 
                  className="bg-white border-none text-xs font-bold text-blue-600 rounded-lg px-2 py-1 focus:ring-0 cursor-pointer shadow-sm"
                  value={selectedGrade}
                  onChange={(e) => setSelectedGrade(e.target.value)}
                >
                  <option value="总重">总重 (全部)</option>
                  {GRADES.map(g => <option key={g} value={g}>{g}</option>)}
                </select>
              </div>
            )}
            <div className="bg-slate-100 p-1 rounded-xl flex shadow-inner">
              <TabButton active={timeType === 'month'} onClick={() => setTimeType('month')} label="月" />
              <TabButton active={timeType === 'week'} onClick={() => setTimeType('week')} label="周" />
              <TabButton active={timeType === 'day'} onClick={() => setTimeType('day')} label="日" />
            </div>
          </div>
        </header>

        {activeView === 'materials' && (
          <div className="space-y-6">
            {/* Raw Materials Section */}
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-2">
                  <Box className="text-blue-500" size={20} />
                  <h3 className="text-lg font-bold">原料用量分析 (分品类堆叠)</h3>
                </div>
                <div className="flex items-center gap-4 text-xs">
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 bg-[#b87333] rounded-sm"></div>
                    <span className="text-slate-500 font-medium">青铜</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 bg-slate-400 rounded-sm"></div>
                    <span className="text-slate-500 font-medium">白铜</span>
                  </div>
                </div>
              </div>
              <div className="h-[500px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={rawChartData} margin={{ top: 20, right: 40, left: 20, bottom: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis 
                      dataKey="name" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{fill: '#64748b', fontSize: 12}} 
                    />
                    <YAxis 
                      yAxisId="left"
                      axisLine={false} 
                      tickLine={false} 
                      tick={{fill: '#94a3b8', fontSize: 12}} 
                      label={{ value: '用量 (吨)', angle: -90, position: 'insideLeft', fill: '#94a3b8', fontSize: 12 }}
                    />
                    <YAxis 
                      yAxisId="right"
                      orientation="right"
                      axisLine={false} 
                      tickLine={false} 
                      tick={{fill: '#94a3b8', fontSize: 12}} 
                      label={{ value: '增长率 (%)', angle: 90, position: 'insideRight', fill: '#94a3b8', fontSize: 12 }}
                    />
                    <Tooltip 
                      cursor={{ fill: '#f8fafc' }}
                      content={({ active, payload, label }) => {
                        if (active && payload && payload.length) {
                          const data = payload[0].payload;
                          return (
                            <div className="bg-white p-4 rounded-xl shadow-xl border border-slate-100 min-w-[160px]">
                              <p className="font-bold text-slate-800 mb-2 border-b pb-1">{label}</p>
                              <div className="space-y-1">
                                <div className="flex justify-between text-sm">
                                  <span className="text-slate-500">青铜:</span>
                                  <span className="font-mono font-bold text-amber-900">{data.青铜} 吨</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                  <span className="text-slate-500">白铜:</span>
                                  <span className="font-mono font-bold text-slate-500">{data.白铜} 吨</span>
                                </div>
                                <div className="flex justify-between text-sm pt-1 border-t border-dashed">
                                  <span className="font-bold text-slate-700">总量:</span>
                                  <span className="font-mono font-bold text-blue-600">{data.总量} 吨</span>
                                </div>
                                <div className="flex justify-between text-xs pt-2">
                                  <span className="text-slate-400">环比:</span>
                                  <span className={cn("font-bold", data.环比 >= 0 ? "text-emerald-500" : "text-rose-500")}>
                                    {data.环比 >= 0 ? '+' : ''}{data.环比}%
                                  </span>
                                </div>
                                <div className="flex justify-between text-xs">
                                  <span className="text-slate-400">同比:</span>
                                  <span className={cn("font-bold", data.同比 >= 0 ? "text-emerald-500" : "text-rose-500")}>
                                    {data.同比 >= 0 ? '+' : ''}{data.同比}%
                                  </span>
                                </div>
                              </div>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                    <Legend verticalAlign="top" align="right" height={40} iconType="circle" />
                    <Bar yAxisId="left" dataKey="青铜" stackId="a" fill="#b87333" barSize={40}>
                      <LabelList dataKey="青铜" position="inside" fill="#fff" fontSize={10} formatter={(v: number) => v > 0 ? `${v}t` : ''} />
                    </Bar>
                    <Bar yAxisId="left" dataKey="白铜" stackId="a" fill="#94a3b8" radius={[6, 6, 0, 0]} barSize={40}>
                      <LabelList dataKey="白铜" position="inside" fill="#fff" fontSize={10} formatter={(v: number) => v > 0 ? `${v}t` : ''} />
                      <LabelList dataKey="总量" position="top" fill="#1e293b" fontSize={12} fontWeight="bold" formatter={(v: number) => `${v}t`} />
                    </Bar>
                    <Line 
                      yAxisId="right"
                      type="monotone" 
                      dataKey="环比" 
                      stroke="#10b981" 
                      strokeWidth={3}
                      dot={{ r: 4, fill: '#10b981', strokeWidth: 2, stroke: '#fff' }}
                      activeDot={{ r: 6, strokeWidth: 0 }}
                      name="环比增长"
                    >
                      <LabelList dataKey="环比" position="top" fill="#10b981" fontSize={10} formatter={(v: number) => `环:${v}%`} />
                    </Line>
                    <Line 
                      yAxisId="right"
                      type="monotone" 
                      dataKey="同比" 
                      stroke="#f43f5e" 
                      strokeWidth={3}
                      dot={{ r: 4, fill: '#f43f5e', strokeWidth: 2, stroke: '#fff' }}
                      activeDot={{ r: 6, strokeWidth: 0 }}
                      name="同比增长"
                    >
                      <LabelList dataKey="同比" position="bottom" fill="#f43f5e" fontSize={10} formatter={(v: number) => `同:${v}%`} />
                    </Line>
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Minor Metals Section */}
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-2">
                  <Cpu className="text-indigo-500" size={20} />
                  <h3 className="text-lg font-bold">小金属数据分析</h3>
                </div>
                <div className="flex bg-slate-100 p-1 rounded-xl shadow-inner">
                  <button 
                    onClick={() => setMinorMetric('amount')}
                    className={cn("px-3 py-1 text-xs font-bold rounded-lg transition-all", minorMetric === 'amount' ? "bg-white text-blue-600 shadow-sm" : "text-slate-500 hover:text-slate-700")}
                  >用量</button>
                  <button 
                    onClick={() => setMinorMetric('inbound')}
                    className={cn("px-3 py-1 text-xs font-bold rounded-lg transition-all", minorMetric === 'inbound' ? "bg-white text-blue-600 shadow-sm" : "text-slate-500 hover:text-slate-700")}
                  >入库</button>
                  <button 
                    onClick={() => setMinorMetric('inventory')}
                    className={cn("px-3 py-1 text-xs font-bold rounded-lg transition-all", minorMetric === 'inventory' ? "bg-white text-blue-600 shadow-sm" : "text-slate-500 hover:text-slate-700")}
                  >库存</button>
                </div>
              </div>
              <div className="h-[500px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={minorChartData} margin={{ top: 20, right: 40, left: 20, bottom: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis 
                      dataKey="name" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{fill: '#64748b', fontSize: 12}} 
                    />
                    <YAxis 
                      yAxisId="left"
                      axisLine={false} 
                      tickLine={false} 
                      tick={{fill: '#94a3b8', fontSize: 12}} 
                      label={{ value: '数值 (吨)', angle: -90, position: 'insideLeft', fill: '#94a3b8', fontSize: 12 }}
                    />
                    <YAxis 
                      yAxisId="right"
                      orientation="right"
                      axisLine={false} 
                      tickLine={false} 
                      tick={{fill: '#94a3b8', fontSize: 12}} 
                      label={{ value: '增长率 (%)', angle: 90, position: 'insideRight', fill: '#94a3b8', fontSize: 12 }}
                    />
                    <Tooltip 
                      cursor={{ fill: '#f8fafc' }}
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                      formatter={(value, name) => [value + (String(name).includes('增长') ? '%' : ' 吨'), name]}
                    />
                    <Legend verticalAlign="top" align="right" height={40} iconType="circle" />
                    <Bar yAxisId="left" dataKey="value" fill="#6366f1" radius={[6, 6, 0, 0]} barSize={40}>
                      <LabelList dataKey="value" position="top" fill="#1e293b" fontSize={12} fontWeight="bold" formatter={(v: number) => `${v}t`} />
                    </Bar>
                    <Line 
                      yAxisId="right"
                      type="monotone" 
                      dataKey="环比" 
                      stroke="#10b981" 
                      strokeWidth={3}
                      dot={{ r: 4, fill: '#10b981', strokeWidth: 2, stroke: '#fff' }}
                      activeDot={{ r: 6, strokeWidth: 0 }}
                      name="环比增长"
                    >
                      <LabelList dataKey="环比" position="top" fill="#10b981" fontSize={10} formatter={(v: number) => `环:${v}%`} />
                    </Line>
                    <Line 
                      yAxisId="right"
                      type="monotone" 
                      dataKey="同比" 
                      stroke="#f43f5e" 
                      strokeWidth={3}
                      dot={{ r: 4, fill: '#f43f5e', strokeWidth: 2, stroke: '#fff' }}
                      activeDot={{ r: 6, strokeWidth: 0 }}
                      name="同比增长"
                    >
                      <LabelList dataKey="同比" position="bottom" fill="#f43f5e" fontSize={10} formatter={(v: number) => `同:${v}%`} />
                    </Line>
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
          )}

          {activeView === 'inbound' && (
            <div className="space-y-6">
              {/* Sub-navigation for Inbound */}
              <div className="flex items-center justify-between bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
                <div className="flex bg-slate-100 p-1 rounded-xl shadow-inner">
                  <button 
                    onClick={() => setInboundSubView('distribution')}
                    className={cn(
                      "px-6 py-2 text-sm font-bold rounded-lg transition-all flex items-center gap-2",
                      inboundSubView === 'distribution' ? "bg-white text-blue-600 shadow-sm" : "text-slate-500 hover:text-slate-700"
                    )}
                  >
                    <BarChart2 size={16} />
                    分布与进度
                  </button>
                  <button 
                    onClick={() => setInboundSubView('production')}
                    className={cn(
                      "px-6 py-2 text-sm font-bold rounded-lg transition-all flex items-center gap-2",
                      inboundSubView === 'production' ? "bg-white text-blue-600 shadow-sm" : "text-slate-500 hover:text-slate-700"
                    )}
                  >
                    <Layers size={16} />
                    产量与对比
                  </button>
                </div>
                <div className="text-sm text-slate-400 font-medium hidden md:block">
                  当前视图: {inboundSubView === 'distribution' ? '入库分布与序时进度' : '月产分布与年度对比'}
                </div>
              </div>

              {inboundSubView === 'distribution' ? (
                <div className="grid grid-cols-1 gap-6">
                  {/* Main Breakdown - Now Full Width and Fixed Scaling */}
                  <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
                    <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                      <div className="flex items-center gap-2">
                        <Package className="text-blue-500" size={20} />
                        <h3 className="text-lg font-bold">
                          入库分布分析 ({inboundBreakdown === 'grade' ? '按牌号' : inboundBreakdown === 'thickness' ? '按厚度' : '按生产月份'})
                        </h3>
                      </div>
                      <div className="flex bg-slate-100 p-1 rounded-xl shadow-inner self-start">
                        <TabButton active={inboundBreakdown === 'grade'} onClick={() => setInboundBreakdown('grade')} label="牌号" />
                        <TabButton active={inboundBreakdown === 'thickness'} onClick={() => setInboundBreakdown('thickness')} label="厚度" />
                        <TabButton active={inboundBreakdown === 'productionMonth'} onClick={() => setInboundBreakdown('productionMonth')} label="生产月" />
                      </div>
                    </div>
                    <div className="h-[550px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart data={inboundChartData} margin={{ top: 20, right: 40, left: 20, bottom: 20 }}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                          <XAxis 
                            dataKey="name" 
                            axisLine={false} 
                            tickLine={false} 
                            tick={{ fontSize: 10, fill: '#64748b' }} 
                            interval={0}
                            angle={-45}
                            textAnchor="end"
                            height={60}
                          />
                          <YAxis 
                            yAxisId="left"
                            axisLine={false} 
                            tickLine={false} 
                            tick={{ fontSize: 11, fill: '#94a3b8' }} 
                            label={{ value: '入库量 (吨)', angle: -90, position: 'insideLeft', fill: '#94a3b8', fontSize: 11 }}
                          />
                          <YAxis 
                            yAxisId="right"
                            orientation="right"
                            axisLine={false} 
                            tickLine={false} 
                            tick={{ fontSize: 11, fill: '#94a3b8' }} 
                            unit="%"
                            label={{ value: '增长率 (%)', angle: 90, position: 'insideRight', fill: '#94a3b8', fontSize: 11 }}
                          />
                          <Tooltip 
                            cursor={{ fill: '#f8fafc' }}
                            contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.15)' }}
                            formatter={(value, name) => [value + (String(name).includes('增长') || String(name).includes('比') ? '%' : ' 吨'), name]}
                          />
                          <Legend verticalAlign="top" align="right" height={40} iconType="circle" />
                          <Bar yAxisId="left" dataKey="入库量" radius={[6, 6, 0, 0]} barSize={30}>
                            {inboundChartData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#3b82f6' : '#60a5fa'} />
                            ))}
                            <LabelList dataKey="入库量" position="top" style={{ fill: '#1e293b', fontSize: 10, fontWeight: 700 }} />
                          </Bar>
                          <Line yAxisId="right" type="monotone" dataKey="环比" stroke="#f59e0b" strokeWidth={3} dot={{ r: 4, fill: '#f59e0b', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }}>
                            <LabelList dataKey="环比" position="top" fill="#f59e0b" fontSize={9} formatter={(v: number) => `${v}%`} />
                          </Line>
                          <Line yAxisId="right" type="monotone" dataKey="同比" stroke="#10b981" strokeWidth={3} dot={{ r: 4, fill: '#10b981', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }}>
                            <LabelList dataKey="同比" position="bottom" fill="#10b981" fontSize={9} formatter={(v: number) => `${v}%`} />
                          </Line>
                        </ComposedChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Sequential Progress - Now Full Width */}
                  <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
                    <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                      <div className="flex items-center gap-2">
                        <Clock className="text-blue-500" size={20} />
                        <h3 className="text-lg font-bold">序时进度 ({sequentialRange === 'week' ? '近一周' : '近一月'})</h3>
                      </div>
                      <div className="flex bg-slate-100 p-1 rounded-xl shadow-inner self-start">
                        <TabButton active={sequentialRange === 'week'} onClick={() => setSequentialRange('week')} label="一周" />
                        <TabButton active={sequentialRange === 'month'} onClick={() => setSequentialRange('month')} label="一月" />
                      </div>
                    </div>
                    <div className="h-[400px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={sequentialProgressData}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                          <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} />
                          <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                          <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                          <Bar dataKey="重量" fill="#3b82f6" radius={[4, 4, 0, 0]}>
                            <LabelList dataKey="重量" position="top" style={{ fill: '#64748b', fontSize: 10, fontWeight: 600 }} />
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-6">
                  {/* Monthly Production Distribution */}
                  <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
                    <div className="flex items-center justify-between mb-8">
                      <div className="flex items-center gap-2">
                        <Layers className="text-blue-500" size={20} />
                        <h3 className="text-lg font-bold">月产量分布 (青/白铜)</h3>
                      </div>
                      <div className="flex items-center gap-4 text-xs">
                        <div className="flex items-center gap-1.5">
                          <div className="w-3 h-3 bg-[#b87333] rounded-sm"></div>
                          <span className="text-slate-500 font-medium">青铜</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <div className="w-3 h-3 bg-slate-400 rounded-sm"></div>
                          <span className="text-slate-500 font-medium">白铜</span>
                        </div>
                      </div>
                    </div>
                    <div className="h-[450px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={monthlyProductionData}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                          <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                          <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                          <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                          <Legend verticalAlign="top" align="right" height={40} />
                          <Bar dataKey="青铜" stackId="a" fill="#b87333" radius={[0, 0, 0, 0]} />
                          <Bar dataKey="白铜" stackId="a" fill="#94a3b8" radius={[6, 6, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Yearly Comparison */}
                  <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
                    <div className="flex items-center gap-2 mb-8">
                      <TrendingUp className="text-blue-500" size={20} />
                      <h3 className="text-lg font-bold">累计入库 vs 最终月产 (年度排名)</h3>
                    </div>
                    <div className="h-[450px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart data={yearlyComparisonData}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                          <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                          <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                          <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} label={{ value: '排名', angle: 90, position: 'insideRight' }} />
                          <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                          <Legend verticalAlign="top" align="right" height={40} iconType="circle" />
                          <Bar yAxisId="left" dataKey="cumulativeInbound" name="累计入库" fill="#3b82f6" radius={[6, 6, 0, 0]} />
                          <Bar yAxisId="left" dataKey="finalProduction" name="最终月产" fill="#e2e8f0" radius={[6, 6, 0, 0]} />
                          <Line yAxisId="right" type="monotone" dataKey="rank" name="排名" stroke="#f59e0b" strokeWidth={3} dot={{ r: 5, fill: '#f59e0b', strokeWidth: 2, stroke: '#fff' }}>
                            <LabelList dataKey="rank" position="top" fill="#f59e0b" fontSize={10} fontWeight="bold" />
                          </Line>
                        </ComposedChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeView === 'inventory' && (
            <div className="space-y-6">
              <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                  <div className="flex items-center gap-2">
                    <Warehouse className="text-blue-500" size={20} />
                    <h3 className="text-lg font-bold">
                      库存成品分析 ({
                        inventoryBreakdown === 'grade' ? '按牌号' : 
                        inventoryBreakdown === 'region' ? '按区域' : 
                        inventoryBreakdown === 'salesperson' ? '按销售员' : 
                        '按生产月份'
                      })
                    </h3>
                  </div>
                  <div className="flex bg-slate-100 p-1 rounded-xl shadow-inner self-start">
                    <TabButton active={inventoryBreakdown === 'grade'} onClick={() => setInventoryBreakdown('grade')} label="牌号" />
                    <TabButton active={inventoryBreakdown === 'region'} onClick={() => setInventoryBreakdown('region')} label="区域" />
                    <TabButton active={inventoryBreakdown === 'salesperson'} onClick={() => setInventoryBreakdown('salesperson')} label="销售员" />
                    <TabButton active={inventoryBreakdown === 'productionMonth'} onClick={() => setInventoryBreakdown('productionMonth')} label="生产月" />
                  </div>
                </div>
                <div className="h-[550px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={inventoryChartData} margin={{ bottom: 40 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis 
                        dataKey="name" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fontSize: 12, fill: '#64748b' }} 
                        interval={0}
                        angle={-45}
                        textAnchor="end"
                        height={60}
                      />
                      <YAxis 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fontSize: 12, fill: '#94a3b8' }} 
                        label={{ value: '库存量 (吨)', angle: -90, position: 'insideLeft', fill: '#94a3b8', fontSize: 12 }}
                      />
                      <Tooltip 
                        cursor={{ fill: '#f8fafc' }}
                        contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.15)' }}
                      />
                      <Bar dataKey="库存量" fill="#3b82f6" radius={[6, 6, 0, 0]} barSize={40}>
                        {inventoryChartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#3b82f6' : '#60a5fa'} />
                        ))}
                        <LabelList dataKey="库存量" position="top" style={{ fill: '#1e293b', fontSize: 12, fontWeight: 700 }} />
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {activeView === 'material_scrap' && (
            <div className="space-y-6">
              <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-2">
                    <Trash2 className="text-rose-500" size={20} />
                    <h3 className="text-lg font-bold">物料报废分析 (按牌号)</h3>
                  </div>
                </div>
                <div className="h-[500px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={materialScrapChartData} margin={{ top: 20, right: 40, left: 20, bottom: 20 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                      <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} label={{ value: '报废重量 (吨)', angle: -90, position: 'insideLeft', fill: '#94a3b8', fontSize: 12 }} />
                      <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} label={{ value: '变动 (%)', angle: 90, position: 'insideRight', fill: '#94a3b8', fontSize: 12 }} />
                      <Tooltip 
                        cursor={{ fill: '#f8fafc' }}
                        contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.15)' }}
                      />
                      <Legend verticalAlign="top" align="right" height={40} iconType="circle" />
                      <Bar yAxisId="left" dataKey="value" name="报废重量" fill="#f43f5e" radius={[6, 6, 0, 0]} barSize={40}>
                        <LabelList dataKey="value" position="top" style={{ fill: '#1e293b', fontSize: 11, fontWeight: 700 }} />
                      </Bar>
                      <Line yAxisId="right" type="monotone" dataKey="环比" stroke="#f59e0b" strokeWidth={3} dot={{ r: 4, fill: '#f59e0b', strokeWidth: 2, stroke: '#fff' }} />
                      <Line yAxisId="right" type="monotone" dataKey="同比" stroke="#10b981" strokeWidth={3} dot={{ r: 4, fill: '#10b981', strokeWidth: 2, stroke: '#fff' }} />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {(activeView === 'auxiliary_materials' || activeView === 'spare_parts') && (
            <div className="space-y-6">
              <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-2">
                    {activeView === 'auxiliary_materials' ? <Package className="text-blue-500" size={20} /> : <Wrench className="text-indigo-500" size={20} />}
                    <h3 className="text-lg font-bold">{activeView === 'auxiliary_materials' ? '辅料消耗分析' : '备品备件消耗分析'}</h3>
                  </div>
                </div>
                <div className="h-[500px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={activeView === 'auxiliary_materials' ? auxiliaryMaterialChartData : sparePartChartData} margin={{ top: 20, right: 40, left: 20, bottom: 20 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                      <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} label={{ value: '消耗金额 (元)', angle: -90, position: 'insideLeft', fill: '#94a3b8', fontSize: 12 }} />
                      <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} label={{ value: '变动 (%)', angle: 90, position: 'insideRight', fill: '#94a3b8', fontSize: 12 }} />
                      <Tooltip 
                        cursor={{ fill: '#f8fafc' }}
                        contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.15)' }}
                      />
                      <Legend verticalAlign="top" align="right" height={40} iconType="circle" />
                      <Bar yAxisId="left" dataKey="value" name="消耗金额" fill={activeView === 'auxiliary_materials' ? '#3b82f6' : '#6366f1'} radius={[6, 6, 0, 0]} barSize={40}>
                        <LabelList dataKey="value" position="top" style={{ fill: '#1e293b', fontSize: 11, fontWeight: 700 }} />
                      </Bar>
                      <Line yAxisId="right" type="monotone" dataKey="环比" stroke="#f59e0b" strokeWidth={3} dot={{ r: 4, fill: '#f59e0b', strokeWidth: 2, stroke: '#fff' }} />
                      <Line yAxisId="right" type="monotone" dataKey="同比" stroke="#10b981" strokeWidth={3} dot={{ r: 4, fill: '#10b981', strokeWidth: 2, stroke: '#fff' }} />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {(activeView === 'water_consumption' || activeView === 'electricity_consumption') && (
            <div className="flex flex-col items-center justify-center min-h-[400px] bg-white rounded-3xl p-12 shadow-sm border border-slate-100 text-center">
              <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-6">
                {activeView === 'water_consumption' ? <Droplets className="text-blue-400" size={40} /> : <Zap className="text-amber-400" size={40} />}
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-2">需要 TPM 功能支持</h3>
              <p className="text-slate-500 max-w-md">
                {activeView === 'water_consumption' ? '水耗' : '电耗'}监控看板需要对接 TPM (全员生产维护) 系统实时数据。目前该功能模块尚未上线，敬请期待。
              </p>
              <button className="mt-8 px-6 py-2 bg-slate-800 text-white rounded-xl font-bold text-sm hover:bg-slate-700 transition-colors">
                了解 TPM 模块
              </button>
            </div>
          )}

          {activeView === 'process_review' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Type Breakdown */}
                <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-2">
                      <Layers className="text-blue-500" size={20} />
                      <h3 className="text-lg font-bold">评审类型分布 ({reviewMetric === 'weight' ? '重量' : '次数'})</h3>
                    </div>
                  </div>
                  <div className="h-[400px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <ComposedChart data={processReviewChartData.typeData} margin={{ top: 20, right: 40, left: 20, bottom: 20 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                        <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} label={{ value: reviewMetric === 'weight' ? '重量 (吨)' : '次数', angle: -90, position: 'insideLeft', fill: '#94a3b8', fontSize: 12 }} />
                        <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} label={{ value: '变动 (%)', angle: 90, position: 'insideRight', fill: '#94a3b8', fontSize: 12 }} />
                        <Tooltip 
                          cursor={{ fill: '#f8fafc' }}
                          contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.15)' }}
                          formatter={(value: any, name: string) => [
                            name === 'value' ? `${value}${reviewMetric === 'weight' ? 't' : '次'}` : `${value}%`,
                            name === 'value' ? (reviewMetric === 'weight' ? '重量' : '次数') : name
                          ]}
                        />
                        <Legend verticalAlign="top" align="right" height={40} iconType="circle" />
                        <Bar yAxisId="left" dataKey="value" fill="#3b82f6" radius={[6, 6, 0, 0]} barSize={40}>
                          <LabelList dataKey="value" position="top" style={{ fill: '#1e293b', fontSize: 11, fontWeight: 700 }} />
                        </Bar>
                        <Line yAxisId="right" type="monotone" dataKey="环比" stroke="#f59e0b" strokeWidth={3} dot={{ r: 4, fill: '#f59e0b', strokeWidth: 2, stroke: '#fff' }} />
                        <Line yAxisId="right" type="monotone" dataKey="同比" stroke="#10b981" strokeWidth={3} dot={{ r: 4, fill: '#10b981', strokeWidth: 2, stroke: '#fff' }} />
                      </ComposedChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Reason Breakdown */}
                <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-2">
                      <Database className="text-indigo-500" size={20} />
                      <h3 className="text-lg font-bold">评审原因分布 ({reviewMetric === 'weight' ? '重量' : '次数'})</h3>
                    </div>
                  </div>
                  <div className="h-[400px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <ComposedChart data={processReviewChartData.reasonData} margin={{ top: 20, right: 40, left: 20, bottom: 20 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                        <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} label={{ value: reviewMetric === 'weight' ? '重量 (吨)' : '次数', angle: -90, position: 'insideLeft', fill: '#94a3b8', fontSize: 12 }} />
                        <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} label={{ value: '变动 (%)', angle: 90, position: 'insideRight', fill: '#94a3b8', fontSize: 12 }} />
                        <Tooltip 
                          cursor={{ fill: '#f8fafc' }}
                          contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.15)' }}
                          formatter={(value: any, name: string) => [
                            name === 'value' ? `${value}${reviewMetric === 'weight' ? 't' : '次'}` : `${value}%`,
                            name === 'value' ? (reviewMetric === 'weight' ? '重量' : '次数') : name
                          ]}
                        />
                        <Legend verticalAlign="top" align="right" height={40} iconType="circle" />
                        <Bar yAxisId="left" dataKey="value" fill="#6366f1" radius={[6, 6, 0, 0]} barSize={40}>
                          <LabelList dataKey="value" position="top" style={{ fill: '#1e293b', fontSize: 11, fontWeight: 700 }} />
                        </Bar>
                        <Line yAxisId="right" type="monotone" dataKey="环比" stroke="#f59e0b" strokeWidth={3} dot={{ r: 4, fill: '#f59e0b', strokeWidth: 2, stroke: '#fff' }} />
                        <Line yAxisId="right" type="monotone" dataKey="同比" stroke="#10b981" strokeWidth={3} dot={{ r: 4, fill: '#10b981', strokeWidth: 2, stroke: '#fff' }} />
                      </ComposedChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              {/* Summary Cards */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {REVIEW_REASONS.map(reason => {
                  const item = processReviewChartData.reasonData.find(d => d.name === reason);
                  return (
                    <div key={reason} className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
                      <div className="text-xs font-bold text-slate-400 mb-1">{reason}</div>
                      <div className="text-xl font-bold text-slate-800">{item?.value}{reviewMetric === 'weight' ? 't' : '次'}</div>
                      <div className={cn(
                        "text-[10px] font-bold flex items-center gap-0.5 mt-1",
                        (item?.环比 ?? 0) >= 0 ? "text-rose-500" : "text-emerald-500"
                      )}>
                        {(item?.环比 ?? 0) >= 0 ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}
                        环比 {Math.abs(item?.环比 ?? 0)}%
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeView === 'orders' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
                  <div className="flex items-center gap-2 mb-8">
                    <ShoppingCart className="text-blue-500" size={20} />
                    <h3 className="text-lg font-bold">接单锁单量 ({orderBreakdown === 'region' ? '按区域' : '按销售员'})</h3>
                  </div>
                  <div className="h-[400px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <ComposedChart data={orderChartData.breakdown} margin={{ top: 20, right: 40, left: 20, bottom: 20 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                        <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} label={{ value: '重量 (吨)', angle: -90, position: 'insideLeft', fill: '#94a3b8', fontSize: 12 }} />
                        <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} label={{ value: '变动 (%)', angle: 90, position: 'insideRight', fill: '#94a3b8', fontSize: 12 }} />
                        <Tooltip 
                          cursor={{ fill: '#f8fafc' }} 
                          contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.15)' }}
                          formatter={(value: any, name: string) => [
                            name === '重量' ? `${value} 吨` : `${value}%`,
                            name
                          ]}
                        />
                        <Legend verticalAlign="top" align="right" height={40} iconType="circle" />
                        <Bar yAxisId="left" dataKey="value" name="重量" fill="#3b82f6" radius={[6, 6, 0, 0]} barSize={40}>
                          <LabelList dataKey="value" position="top" style={{ fill: '#1e293b', fontSize: 11, fontWeight: 700 }} />
                        </Bar>
                        <Line yAxisId="right" type="monotone" dataKey="环比" stroke="#f59e0b" strokeWidth={3} dot={{ r: 4, fill: '#f59e0b', strokeWidth: 2, stroke: '#fff' }} />
                        <Line yAxisId="right" type="monotone" dataKey="同比" stroke="#10b981" strokeWidth={3} dot={{ r: 4, fill: '#10b981', strokeWidth: 2, stroke: '#fff' }} />
                      </ComposedChart>
                    </ResponsiveContainer>
                  </div>
                </div>
                <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
                  <div className="flex items-center gap-2 mb-8">
                    <Clock className="text-amber-500" size={20} />
                    <h3 className="text-lg font-bold">接单序时进度</h3>
                  </div>
                  <div className="h-[400px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <ComposedChart data={orderChartData.sequential}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} />
                        <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                        <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                        <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                        <Bar yAxisId="left" dataKey="value" name="当日重量" fill="#e2e8f0" radius={[4, 4, 0, 0]}>
                          <LabelList dataKey="value" position="top" style={{ fill: '#64748b', fontSize: 10, fontWeight: 600 }} />
                        </Bar>
                        <Line yAxisId="right" type="monotone" dataKey="cumulative" name="累计重量" stroke="#3b82f6" strokeWidth={3} dot={false} />
                      </ComposedChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeView === 'sales' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
                  <div className="flex items-center gap-2 mb-8">
                    <Truck className="text-blue-500" size={20} />
                    <h3 className="text-lg font-bold">销售量分析 ({salesBreakdown === 'region' ? '按区域' : '按销售员'})</h3>
                  </div>
                  <div className="h-[400px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <ComposedChart data={salesChartData.breakdown} margin={{ top: 20, right: 40, left: 20, bottom: 20 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                        <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} label={{ value: '重量 (吨)', angle: -90, position: 'insideLeft', fill: '#94a3b8', fontSize: 12 }} />
                        <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} label={{ value: '变动 (%)', angle: 90, position: 'insideRight', fill: '#94a3b8', fontSize: 12 }} />
                        <Tooltip 
                          cursor={{ fill: '#f8fafc' }} 
                          contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.15)' }}
                          formatter={(value: any, name: string) => [
                            name === '重量' ? `${value} 吨` : `${value}%`,
                            name
                          ]}
                        />
                        <Legend verticalAlign="top" align="right" height={40} iconType="circle" />
                        <Bar yAxisId="left" dataKey="value" name="重量" fill="#3b82f6" radius={[6, 6, 0, 0]} barSize={40}>
                          <LabelList dataKey="value" position="top" style={{ fill: '#1e293b', fontSize: 11, fontWeight: 700 }} />
                        </Bar>
                        <Line yAxisId="right" type="monotone" dataKey="环比" stroke="#f59e0b" strokeWidth={3} dot={{ r: 4, fill: '#f59e0b', strokeWidth: 2, stroke: '#fff' }} />
                        <Line yAxisId="right" type="monotone" dataKey="同比" stroke="#10b981" strokeWidth={3} dot={{ r: 4, fill: '#10b981', strokeWidth: 2, stroke: '#fff' }} />
                      </ComposedChart>
                    </ResponsiveContainer>
                  </div>
                </div>
                <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
                  <div className="flex items-center gap-2 mb-8">
                    <PieChart className="text-indigo-500" size={20} />
                    <h3 className="text-lg font-bold">厚度占比</h3>
                  </div>
                  <div className="h-[400px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart layout="vertical" data={salesChartData.thicknessData} margin={{ left: 40 }}>
                        <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                        <XAxis type="number" hide />
                        <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                        <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                        <Bar dataKey="value" fill="#6366f1" radius={[0, 6, 6, 0]} barSize={30}>
                          <LabelList dataKey="value" position="right" style={{ fill: '#1e293b', fontSize: 11, fontWeight: 700 }} />
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
                <div className="flex items-center gap-2 mb-8">
                  <Clock className="text-amber-500" size={20} />
                  <h3 className="text-lg font-bold">销售序时进度</h3>
                </div>
                <div className="h-[400px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={salesChartData.sequential}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} />
                      <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                      <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                      <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                      <Bar yAxisId="left" dataKey="value" name="当日销量" fill="#e2e8f0" radius={[4, 4, 0, 0]}>
                        <LabelList dataKey="value" position="top" style={{ fill: '#64748b', fontSize: 10, fontWeight: 600 }} />
                      </Bar>
                      <Line yAxisId="right" type="monotone" dataKey="cumulative" name="累计销量" stroke="#3b82f6" strokeWidth={3} dot={false} />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {activeView === 'returns' && (
            <div className="space-y-6">
              <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
                <div className="flex items-center gap-2 mb-8">
                  <RotateCcw className="text-rose-500" size={20} />
                  <h3 className="text-lg font-bold">退货分析 ({returnBreakdown === 'region' ? '按区域' : '按销售员'})</h3>
                </div>
                <div className="h-[500px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={returnChartData} margin={{ top: 20, right: 40, left: 20, bottom: 20 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                      <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} label={{ value: '重量 (吨)', angle: -90, position: 'insideLeft', fill: '#94a3b8', fontSize: 12 }} />
                      <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} label={{ value: '变动 (%)', angle: 90, position: 'insideRight', fill: '#94a3b8', fontSize: 12 }} />
                      <Tooltip 
                        cursor={{ fill: '#f8fafc' }} 
                        contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.15)' }}
                        formatter={(value: any, name: string) => [
                          name === '退货重量' ? `${value} 吨` : `${value}%`,
                          name
                        ]}
                      />
                      <Legend verticalAlign="top" align="right" height={40} iconType="circle" />
                      <Bar yAxisId="left" dataKey="value" name="退货重量" fill="#f43f5e" radius={[6, 6, 0, 0]} barSize={40}>
                        <LabelList dataKey="value" position="top" style={{ fill: '#1e293b', fontSize: 11, fontWeight: 700 }} />
                      </Bar>
                      <Line yAxisId="right" type="monotone" dataKey="环比" stroke="#f59e0b" strokeWidth={3} dot={{ r: 4, fill: '#f59e0b', strokeWidth: 2, stroke: '#fff' }} />
                      <Line yAxisId="right" type="monotone" dataKey="同比" stroke="#10b981" strokeWidth={3} dot={{ r: 4, fill: '#10b981', strokeWidth: 2, stroke: '#fff' }} />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {activeView === 'collections' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
                  <div className="flex items-center gap-2 mb-8">
                    <DollarSign className="text-emerald-500" size={20} />
                    <h3 className="text-lg font-bold">回款分析 ({collectionBreakdown === 'region' ? '按区域' : '按销售员'})</h3>
                  </div>
                  <div className="h-[400px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <ComposedChart data={collectionChartData.breakdown} margin={{ top: 20, right: 40, left: 20, bottom: 20 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                        <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} label={{ value: '回款金额 (元)', angle: -90, position: 'insideLeft', fill: '#94a3b8', fontSize: 12 }} />
                        <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} label={{ value: '变动 (%)', angle: 90, position: 'insideRight', fill: '#94a3b8', fontSize: 12 }} />
                        <Tooltip 
                          cursor={{ fill: '#f8fafc' }} 
                          contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.15)' }}
                          formatter={(value: any, name: string) => [
                            name === '金额' ? `${value} 元` : `${value}%`,
                            name
                          ]}
                        />
                        <Legend verticalAlign="top" align="right" height={40} iconType="circle" />
                        <Bar yAxisId="left" dataKey="value" name="金额" fill="#10b981" radius={[6, 6, 0, 0]} barSize={40}>
                          <LabelList dataKey="value" position="top" style={{ fill: '#1e293b', fontSize: 11, fontWeight: 700 }} />
                        </Bar>
                        <Line yAxisId="right" type="monotone" dataKey="环比" stroke="#f59e0b" strokeWidth={3} dot={{ r: 4, fill: '#f59e0b', strokeWidth: 2, stroke: '#fff' }} />
                        <Line yAxisId="right" type="monotone" dataKey="同比" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4, fill: '#3b82f6', strokeWidth: 2, stroke: '#fff' }} />
                      </ComposedChart>
                    </ResponsiveContainer>
                  </div>
                </div>
                <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
                  <div className="flex items-center gap-2 mb-8">
                    <Clock className="text-amber-500" size={20} />
                    <h3 className="text-lg font-bold">回款序时进度</h3>
                  </div>
                  <div className="h-[400px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <ComposedChart data={collectionChartData.sequential}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} />
                        <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                        <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                        <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                        <Bar yAxisId="left" dataKey="value" name="当日回款" fill="#e2e8f0" radius={[4, 4, 0, 0]}>
                          <LabelList dataKey="value" position="top" style={{ fill: '#64748b', fontSize: 10, fontWeight: 600 }} />
                        </Bar>
                        <Line yAxisId="right" type="monotone" dataKey="cumulative" name="累计回款" stroke="#10b981" strokeWidth={3} dot={false} />
                      </ComposedChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>
          )}

          {(activeView === 'receivables' || activeView === 'overdue') && (
            <div className="space-y-6">
              <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
                <div className="flex items-center gap-2 mb-8">
                  {activeView === 'receivables' ? <CreditCard className="text-blue-500" size={20} /> : <AlertTriangle className="text-rose-500" size={20} />}
                  <h3 className="text-lg font-bold">
                    {activeView === 'receivables' 
                      ? `应收账款分析 (${receivableBreakdown === 'region' ? '按区域' : '按销售员'})` 
                      : `逾期欠款分析 (${overdueBreakdown === 'region' ? '按区域' : '按销售员'})`}
                  </h3>
                </div>
                <div className="h-[500px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={activeView === 'receivables' ? receivableChartData : overdueChartData} margin={{ top: 20, right: 40, left: 20, bottom: 20 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                      <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} label={{ value: '金额 (元)', angle: -90, position: 'insideLeft', fill: '#94a3b8', fontSize: 12 }} />
                      <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} label={{ value: '变动 (%)', angle: 90, position: 'insideRight', fill: '#94a3b8', fontSize: 12 }} />
                      <Tooltip 
                        cursor={{ fill: '#f8fafc' }} 
                        contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.15)' }}
                        formatter={(value: any, name: string) => [
                          name === '金额' ? `${value} 元` : `${value}%`,
                          name
                        ]}
                      />
                      <Legend verticalAlign="top" align="right" height={40} iconType="circle" />
                      <Bar yAxisId="left" dataKey="value" name="金额" fill={activeView === 'receivables' ? '#3b82f6' : '#f43f5e'} radius={[6, 6, 0, 0]} barSize={40}>
                        <LabelList dataKey="value" position="top" style={{ fill: '#1e293b', fontSize: 11, fontWeight: 700 }} />
                      </Bar>
                      <Line yAxisId="right" type="monotone" dataKey="环比" stroke="#f59e0b" strokeWidth={3} dot={{ r: 4, fill: '#f59e0b', strokeWidth: 2, stroke: '#fff' }} />
                      <Line yAxisId="right" type="monotone" dataKey="同比" stroke="#10b981" strokeWidth={3} dot={{ r: 4, fill: '#10b981', strokeWidth: 2, stroke: '#fff' }} />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {activeView === 'material_comprehensive_yield_rate' && (
            <div className="space-y-6">
              <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="text-blue-500" size={20} />
                    <h3 className="text-lg font-bold">各牌号综合成材率分析</h3>
                  </div>
                  <div className="flex items-center gap-4 text-xs">
                    <div className="flex items-center gap-1.5">
                      <div className="w-3 h-3 bg-blue-500 rounded-sm"></div>
                      <span className="text-slate-500 font-medium">综合成材率 (%)</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
                      <span className="text-slate-500 font-medium">环比 (pp)</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
                      <span className="text-slate-500 font-medium">同比 (pp)</span>
                    </div>
                  </div>
                </div>
                <div className="h-[600px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={materialCompYieldChartData} margin={{ top: 20, right: 40, left: 20, bottom: 60 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis 
                        dataKey="name" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fontSize: 11, fill: '#64748b' }} 
                        interval={0}
                        angle={-45}
                        textAnchor="end"
                      />
                      <YAxis 
                        yAxisId="left"
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fontSize: 12, fill: '#94a3b8' }} 
                        domain={[60, 100]}
                        label={{ value: '综合成材率 (%)', angle: -90, position: 'insideLeft', fill: '#94a3b8', fontSize: 12 }}
                      />
                      <YAxis 
                        yAxisId="right"
                        orientation="right"
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fontSize: 12, fill: '#94a3b8' }} 
                        label={{ value: '变动 (百分点)', angle: 90, position: 'insideRight', fill: '#94a3b8', fontSize: 12 }}
                      />
                      <Tooltip 
                        cursor={{ fill: '#f8fafc' }}
                        contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.15)' }}
                        formatter={(value: any, name: string) => [
                          name === '综合成材率' ? `${value}%` : `${Number(value) > 0 ? '+' : ''}${value}`,
                          name
                        ]}
                      />
                      <Legend verticalAlign="top" align="right" height={40} iconType="circle" />
                      <Bar yAxisId="left" dataKey="综合成材率" fill="#3b82f6" radius={[6, 6, 0, 0]} barSize={40}>
                        <LabelList dataKey="综合成材率" position="top" style={{ fill: '#1e293b', fontSize: 11, fontWeight: 700 }} formatter={(v: number) => `${v}%`} />
                      </Bar>
                      <Line yAxisId="right" type="monotone" dataKey="环比" stroke="#f59e0b" strokeWidth={3} dot={{ r: 4, fill: '#f59e0b', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }}>
                        <LabelList dataKey="环比" position="top" fill="#f59e0b" fontSize={10} fontWeight="bold" formatter={(v: number) => v !== 0 ? `${v > 0 ? '+' : ''}${v}` : ''} />
                      </Line>
                      <Line yAxisId="right" type="monotone" dataKey="同比" stroke="#10b981" strokeWidth={3} dot={{ r: 4, fill: '#10b981', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }}>
                        <LabelList dataKey="同比" position="bottom" fill="#10b981" fontSize={10} fontWeight="bold" formatter={(v: number) => v !== 0 ? `${v > 0 ? '+' : ''}${v}` : ''} />
                      </Line>
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                  {materialCompYieldChartData.slice(0, 4).map((item) => (
                    <div key={item.name} className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
                      <div className="text-xs font-bold text-slate-400 mb-1">{item.name}</div>
                      <div className="flex items-end justify-between">
                        <div className="text-xl font-bold text-slate-800">{item.综合成材率}%</div>
                        <div className={cn(
                          "text-xs font-bold flex items-center gap-0.5",
                          item.环比 >= 0 ? "text-emerald-500" : "text-rose-500"
                        )}>
                          {item.环比 >= 0 ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                          {Math.abs(item.环比)}pp
                        </div>
                      </div>
                      <div className="mt-2 text-[10px] text-slate-400">
                        同比变动: {item.同比 > 0 ? '+' : ''}{item.同比}pp
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeView === 'material_yield_rate' && (
            <div className="space-y-6">
              <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-2">
                    <BarChart2 className="text-blue-500" size={20} />
                    <h3 className="text-lg font-bold">各牌号一次成材率分析</h3>
                  </div>
                  <div className="flex items-center gap-4 text-xs">
                    <div className="flex items-center gap-1.5">
                      <div className="w-3 h-3 bg-blue-500 rounded-sm"></div>
                      <span className="text-slate-500 font-medium">成材率 (%)</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
                      <span className="text-slate-500 font-medium">环比 (pp)</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
                      <span className="text-slate-500 font-medium">同比 (pp)</span>
                    </div>
                  </div>
                </div>
                <div className="h-[600px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={materialYieldChartData} margin={{ top: 20, right: 40, left: 20, bottom: 60 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis 
                        dataKey="name" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fontSize: 11, fill: '#64748b' }} 
                        interval={0}
                        angle={-45}
                        textAnchor="end"
                      />
                      <YAxis 
                        yAxisId="left"
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fontSize: 12, fill: '#94a3b8' }} 
                        domain={[70, 100]}
                        label={{ value: '成材率 (%)', angle: -90, position: 'insideLeft', fill: '#94a3b8', fontSize: 12 }}
                      />
                      <YAxis 
                        yAxisId="right"
                        orientation="right"
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fontSize: 12, fill: '#94a3b8' }} 
                        label={{ value: '变动 (百分点)', angle: 90, position: 'insideRight', fill: '#94a3b8', fontSize: 12 }}
                      />
                      <Tooltip 
                        cursor={{ fill: '#f8fafc' }}
                        contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.15)' }}
                        formatter={(value: any, name: string) => [
                          name === '一次成材率' ? `${value}%` : `${Number(value) > 0 ? '+' : ''}${value}`,
                          name
                        ]}
                      />
                      <Legend verticalAlign="top" align="right" height={40} iconType="circle" />
                      <Bar yAxisId="left" dataKey="一次成材率" fill="#3b82f6" radius={[6, 6, 0, 0]} barSize={40}>
                        <LabelList dataKey="一次成材率" position="top" style={{ fill: '#1e293b', fontSize: 11, fontWeight: 700 }} formatter={(v: number) => `${v}%`} />
                      </Bar>
                      <Line yAxisId="right" type="monotone" dataKey="环比" stroke="#f59e0b" strokeWidth={3} dot={{ r: 4, fill: '#f59e0b', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }}>
                        <LabelList dataKey="环比" position="top" fill="#f59e0b" fontSize={10} fontWeight="bold" formatter={(v: number) => v !== 0 ? `${v > 0 ? '+' : ''}${v}` : ''} />
                      </Line>
                      <Line yAxisId="right" type="monotone" dataKey="同比" stroke="#10b981" strokeWidth={3} dot={{ r: 4, fill: '#10b981', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }}>
                        <LabelList dataKey="同比" position="bottom" fill="#10b981" fontSize={10} fontWeight="bold" formatter={(v: number) => v !== 0 ? `${v > 0 ? '+' : ''}${v}` : ''} />
                      </Line>
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                  {materialYieldChartData.slice(0, 4).map((item) => (
                    <div key={item.name} className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
                      <div className="text-xs font-bold text-slate-400 mb-1">{item.name}</div>
                      <div className="flex items-end justify-between">
                        <div className="text-xl font-bold text-slate-800">{item.一次成材率}%</div>
                        <div className={cn(
                          "text-xs font-bold flex items-center gap-0.5",
                          item.环比 >= 0 ? "text-emerald-500" : "text-rose-500"
                        )}>
                          {item.环比 >= 0 ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                          {Math.abs(item.环比)}pp
                        </div>
                      </div>
                      <div className="mt-2 text-[10px] text-slate-400 flex justify-between">
                        <span>通过: {item.通过卷} 卷</span>
                        <span>上机: {item.上机卷} 卷</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeView === 'yield_rate' && (
            <div className="space-y-6">
              <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-2">
                    <Cpu className="text-blue-500" size={20} />
                    <h3 className="text-lg font-bold">各工序一次成材率分析</h3>
                  </div>
                  <div className="flex items-center gap-4 text-xs">
                    <div className="flex items-center gap-1.5">
                      <div className="w-3 h-3 bg-blue-500 rounded-sm"></div>
                      <span className="text-slate-500 font-medium">成材率 (%)</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
                      <span className="text-slate-500 font-medium">环比 (pp)</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
                      <span className="text-slate-500 font-medium">同比 (pp)</span>
                    </div>
                  </div>
                </div>
                <div className="h-[600px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={yieldRateChartData} margin={{ top: 20, right: 40, left: 20, bottom: 60 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis 
                        dataKey="name" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fontSize: 11, fill: '#64748b' }} 
                        interval={0}
                        angle={-45}
                        textAnchor="end"
                      />
                      <YAxis 
                        yAxisId="left"
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fontSize: 12, fill: '#94a3b8' }} 
                        domain={[70, 100]}
                        label={{ value: '成材率 (%)', angle: -90, position: 'insideLeft', fill: '#94a3b8', fontSize: 12 }}
                      />
                      <YAxis 
                        yAxisId="right"
                        orientation="right"
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fontSize: 12, fill: '#94a3b8' }} 
                        label={{ value: '变动 (百分点)', angle: 90, position: 'insideRight', fill: '#94a3b8', fontSize: 12 }}
                      />
                      <Tooltip 
                        cursor={{ fill: '#f8fafc' }}
                        contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.15)' }}
                        formatter={(value: any, name: string) => [
                          name === '一次成材率' ? `${value}%` : `${Number(value) > 0 ? '+' : ''}${value}`,
                          name
                        ]}
                      />
                      <Legend verticalAlign="top" align="right" height={40} iconType="circle" />
                      <Bar yAxisId="left" dataKey="一次成材率" fill="#3b82f6" radius={[6, 6, 0, 0]} barSize={40}>
                        <LabelList dataKey="一次成材率" position="top" style={{ fill: '#1e293b', fontSize: 11, fontWeight: 700 }} formatter={(v: number) => `${v}%`} />
                      </Bar>
                      <Line yAxisId="right" type="monotone" dataKey="环比" stroke="#f59e0b" strokeWidth={3} dot={{ r: 4, fill: '#f59e0b', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }}>
                        <LabelList dataKey="环比" position="top" fill="#f59e0b" fontSize={10} fontWeight="bold" formatter={(v: number) => v !== 0 ? `${v > 0 ? '+' : ''}${v}` : ''} />
                      </Line>
                      <Line yAxisId="right" type="monotone" dataKey="同比" stroke="#10b981" strokeWidth={3} dot={{ r: 4, fill: '#10b981', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }}>
                        <LabelList dataKey="同比" position="bottom" fill="#10b981" fontSize={10} fontWeight="bold" formatter={(v: number) => v !== 0 ? `${v > 0 ? '+' : ''}${v}` : ''} />
                      </Line>
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                  {yieldRateChartData.slice(0, 4).map((item) => (
                    <div key={item.name} className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
                      <div className="text-xs font-bold text-slate-400 mb-1">{item.name}</div>
                      <div className="flex items-end justify-between">
                        <div className="text-xl font-bold text-slate-800">{item.一次成材率}%</div>
                        <div className={cn(
                          "text-xs font-bold flex items-center gap-0.5",
                          item.环比 >= 0 ? "text-emerald-500" : "text-rose-500"
                        )}>
                          {item.环比 >= 0 ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                          {Math.abs(item.环比)}pp
                        </div>
                      </div>
                      <div className="mt-2 text-[10px] text-slate-400 flex justify-between">
                        <span>通过: {item.通过卷} 卷</span>
                        <span>上机: {item.上机卷} 卷</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeView === 'process_capacity' && (
          /* Process Capacity Chart Section */
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-2">
                <Clock className="text-blue-500" size={20} />
                <h3 className="text-lg font-bold">
                  各工序产能与增长分析 ({selectedGrade === '总重' ? '总重' : selectedGrade})
                </h3>
              </div>
              <div className="text-sm text-slate-400 font-medium">
                数据日期: {format(selectedDate, timeType === 'month' ? 'yyyy年MM月' : timeType === 'week' ? 'yyyy年第w周' : 'yyyy年MM月dd日')}
              </div>
            </div>

            <div className="h-[550px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={processChartData} margin={{ bottom: 40 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{fill: '#64748b', fontSize: 12}}
                    interval={0}
                    angle={-45}
                    textAnchor="end"
                    dy={10}
                  />
                  <YAxis 
                    yAxisId="left" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{fill: '#94a3b8', fontSize: 12}} 
                    label={{ value: '产能 (吨)', angle: -90, position: 'insideLeft', fill: '#94a3b8', fontSize: 12 }}
                  />
                  <YAxis 
                    yAxisId="right" 
                    orientation="right" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{fill: '#94a3b8', fontSize: 12}} 
                    unit="%"
                    label={{ value: '增长率 (%)', angle: 90, position: 'insideRight', fill: '#94a3b8', fontSize: 12 }}
                  />
                  <Tooltip 
                    contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.15)' }}
                    cursor={{ fill: '#f8fafc' }}
                  />
                  <Legend verticalAlign="top" align="right" height={40} iconType="circle" />
                  <Bar yAxisId="left" dataKey="产能" fill="#3b82f6" radius={[6, 6, 0, 0]} barSize={30} />
                  <Line yAxisId="right" type="monotone" dataKey="环比" stroke="#10b981" strokeWidth={3} dot={{ r: 4, fill: '#10b981' }} />
                  <Line yAxisId="right" type="monotone" dataKey="同比" stroke="#f59e0b" strokeWidth={3} dot={{ r: 4, fill: '#f59e0b' }} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        <footer className="mt-6 text-center text-slate-400 text-xs">
          * 环比：与上一{timeType === 'month' ? '月' : timeType === 'week' ? '周' : '日'}对比 | 同比：与去年同期对比
        </footer>
      </main>
    </div>
  );
}

function NavItem({ active, onClick, label, icon }: { active: boolean, onClick: () => void, label: string, icon: React.ReactNode }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all group",
        active ? "bg-blue-50 text-blue-600" : "text-slate-500 hover:bg-slate-50 hover:text-slate-700"
      )}
    >
      <div className="flex items-center gap-3">
        <div className={cn(
          "p-1.5 rounded-lg transition-colors",
          active ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-400 group-hover:bg-slate-200"
        )}>
          {icon}
        </div>
        <span className="font-bold text-sm">{label}</span>
      </div>
      {active && <ChevronRight size={16} />}
    </button>
  );
}

function TabButton({ active, onClick, label, icon }: { active: boolean, onClick: () => void, label: string, icon?: React.ReactNode }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex items-center gap-2 px-4 py-1.5 text-xs font-bold rounded-lg transition-all",
        active ? "bg-white text-blue-600 shadow-sm" : "text-slate-500 hover:text-slate-700"
      )}
    >
      {icon}
      {label}
    </button>
  );
}
