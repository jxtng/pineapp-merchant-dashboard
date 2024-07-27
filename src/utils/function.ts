export function classNames(...classes: any) {
  return classes.filter(Boolean).join(' ');
}

export const addCommasToNumber = (number: number) => {
  if (!number && number !== 0) return;
  if (number === 0) return 0;
  return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};
