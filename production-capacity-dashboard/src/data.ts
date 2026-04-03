import { subMonths, startOfMonth, endOfMonth, eachMonthOfInterval, format, subYears, startOfWeek, endOfWeek, eachWeekOfInterval, addDays } from 'date-fns';

export const PROCESSES = [
  '铣面', '粗轧', '厚剪', '厚洗', '气垫炉', '四辊', '六辊', 
  '2#洗', '3#洗', '4#洗', '拉矫', '剪切', 
  '熔铸1#', '熔铸2#', '熔铸3#', '熔铸4#', '熔铸5#'
];

export const GRADES = ['C5210', 'C5191', 'C7701', 'C7521'];

export interface ProductionData {
  date: Date;
  process: string;
  grade: string;
  capacity: number;
}

export function generateMockData(): ProductionData[] {
  const data: ProductionData[] = [];
  const now = new Date();
  const startDate = subMonths(now, 24); // 2 years of data for YoY

  const months = eachMonthOfInterval({ start: startDate, end: now });

  months.forEach(month => {
    PROCESSES.forEach(process => {
      GRADES.forEach(grade => {
        // Random capacity with some seasonal/trend variation
        const base = 100 + Math.random() * 50;
        const trend = (month.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24 * 30) * 2;
        const seasonal = Math.sin(month.getMonth() / 12 * Math.PI * 2) * 10;
        
        data.push({
          date: month,
          process,
          grade,
          capacity: Math.round(base + trend + seasonal)
        });
      });
    });
  });

  return data;
}
