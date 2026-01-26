
/**
 * Calculate the sum of the given number of array
 * @param arr array number
 * @param num quantity to be calculated
 * @returns sum of the given number of array
 */
export const addingUpto = (arr: number[], num: number): number => {
  let sum = arr[num];

  if (num === 0) return sum;

  return (sum += addingUpto(arr, num - 1));
};

/**
 * Calculate the with of tab
 * @param tabWidths list with of each tab
 * @param selectedTab tab which selected
 * @returns with of tab in percentage
 */
export const calculateWidth = (tabWidths: number[], selectedTab: number): string => {
  const totalWidth = tabWidths.reduce((a, b) => a + b, 0);

  const width = (tabWidths[selectedTab] / totalWidth) * 100;

  return `${isNaN(width) ? 0 : width}%`;
};

/**
 * Calculate the left distance of tab
 * @param tabWidths list with of each tab
 * @param selectedTab tab which selected
 * @returns the left distance of tab from the left in percentage
 */
export const calculateLeftDistance = (tabWidths: number[], selectedTab: number) => {
  if (selectedTab === 0) return "0%";

  const leftDistance = addingUpto(tabWidths, selectedTab - 1);

  const totalWidth = tabWidths.reduce((a, b) => a + b, 0);

  const leftDistanceByPercent = (leftDistance / totalWidth) * 100;

  return `${isNaN(leftDistanceByPercent) ? 0 : leftDistanceByPercent}%`;
};
