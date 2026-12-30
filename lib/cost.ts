/** The sum behind the calculator. The page explains it in words (ui.ts, calc.how). */
export const HOURS_PER_DAY = 8;
export const DAYS_PER_MONTH = 26;
export const MONTHS = 12;

export function taskCost(people: number, hoursPerDay: number, monthlySalary: number) {
  return {
    yearlyCost: Math.round(people * monthlySalary * (hoursPerDay / HOURS_PER_DAY) * MONTHS),
    yearlyHours: people * hoursPerDay * DAYS_PER_MONTH * MONTHS,
  };
}
