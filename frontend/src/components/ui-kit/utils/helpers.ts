import { chunk } from "lodash";
import { Moment } from "moment";

export const showWarningLog = (message?: string) => {
  console.error(`[ERROR] ----- ${message}`);
};

export const parsePaddingValue = (val?: string | number) => {
  if (val === undefined) return undefined;
  if (!val || val === "0") return 0;
  const str = String(val);
  const validStr = str.match(/^([0-9\.]*)x$/);
  if (validStr && validStr[1]) {
    const validNum = Number(validStr[1]);
    if (validNum === 0) return 0;
    if (validNum !== 0.5 && str.includes(".")) {
      showWarningLog("Invalid padding value");
      return 0;
    }
    return validNum * 4;
  }
  showWarningLog("Invalid padding value");
  return 0;
};

export const parseRadiusValue = (val?: string | number) => {
  if (val === undefined) return undefined;
  if (!val || val === "0") return 0;
  const str = String(val);
  const validStr = str.match(/^([0-9\.]*)x$/);
  if (validStr && validStr[1]) {
    const validNum = Number(validStr[1]);
    if (validNum === 0) return 0;
    if (validNum !== 0.5 && str.includes(".")) {
      showWarningLog("Invalid border radius value");
      return 0;
    }
    return validNum * 4;
  }
  showWarningLog("Invalid border radius value");
  return 0;
};

export const parseGutterValue = (val?: string | number, defaultVal?: number) => {
  if (val === undefined) return defaultVal;
  if (!val) return 0;
  return parsePaddingValue(val);
};

export const getPaddingInnerValue = (val?: string | number, borderWidth?: number) => {
  if (val === undefined) return undefined;
  if (!val) return 0;
  const fullPadding = parsePaddingValue(val);
  if (!borderWidth) return fullPadding;
  if (!fullPadding || fullPadding < borderWidth) return 0;
  return fullPadding - borderWidth;
};

export const secondToMMSS = (time: number) => {
  if (!time || typeof time !== "number") {
    return {
      mm: "00",
      ss: "00",
    };
  }
  const minutes = Math.floor(time / 60);
  const seconds = time % 60;
  return {
    mm: String(minutes).padStart(2, "0"),
    ss: String(seconds).padStart(2, "0"),
  };
};

export const secondToHHMMSS = (time: number) => {
  if (!time || typeof time !== "number" || time < 0) {
    return {
      hh: "00",
      mm: "00",
      ss: "00",
    };
  }
  const secondsPerMinute = 60;
  const secondsPerHour = secondsPerMinute * 60;

  const hours = Math.floor(time / secondsPerHour);
  time %= secondsPerHour;

  const minutes = Math.floor(time / secondsPerMinute);
  const seconds = time % secondsPerMinute;

  return {
    hh: String(hours).padStart(2, "0"),
    mm: String(minutes).padStart(2, "0"),
    ss: String(seconds).padStart(2, "0"),
  };
};

export const secondToDDHHMM = (time: number) => {
  if (!time || typeof time !== "number" || time < 0) {
    return {
      dd: "00",
      hh: "00",
      mm: "00",
    };
  }
  const secondsPerMinute = 60;
  const secondsPerHour = secondsPerMinute * 60;
  const secondsPerDay = secondsPerHour * 24;

  const days = Math.floor(time / secondsPerDay);
  time %= secondsPerDay;

  const hours = Math.floor(time / secondsPerHour);
  time %= secondsPerHour;

  const minutes = Math.floor(time / secondsPerMinute);

  return {
    dd: String(days).padStart(2, "0"),
    hh: String(hours).padStart(2, "0"),
    mm: String(minutes).padStart(2, "0"),
  };
};

export const mapArrayToObject = (array: any, iteratee: any) => array.reduce((result: any, item: any) => ({ ...result, ...iteratee(item) }), {});

export const chunkDaysArrayBetween = (dateStart: Moment, dateEnd: Moment): Array<Array<Moment>> => {
  let days: Array<Moment> = [];

  const dateStartLoop = dateStart.clone();
  while (dateEnd.isSameOrAfter(dateStartLoop)) {
    days.push(dateStartLoop.clone());
    dateStartLoop.add(1, "d");
  }

  const firstDayOfWeek = 1; // Monday
  const startDay = dateStart.days();
  const endDay = dateEnd.clone().days();
  const fdow = ((7 + firstDayOfWeek) % 7) || 7;
  const ldow = (fdow + 6) % 7;

  const daysBefore = [];
  for (let i = Math.abs(-(startDay + 7 - fdow) % 7); i > 0; i--) {
    daysBefore.push(dateStart.clone().subtract(i, "d"));
  }
  const daysAfter = [];
  for (let i = 1; i <= (ldow + 7 - endDay) % 7; i++) {
    daysAfter.push(dateEnd.clone().add(i, "d"));
  }

  days = daysBefore.concat(days).concat(daysAfter);
  return chunk(days, 7);
};

export const createArrayFrom = (start: number, end: number, step = 1, padNumber = false) => {
  const result = [];
  for (let i = start; i <= end; i += step) {
    result.push(padNumber ? String(i).padStart(2, "0") : String(i));
  }
  return result;
};
