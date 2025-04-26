export function toMoneyFormat(num: number): string {
  return new Intl.NumberFormat('ko-KO').format(num);
}
