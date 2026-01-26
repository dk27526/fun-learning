import { InlineSelectItemType } from "./types";

export const getDisplayLabel = (item: InlineSelectItemType) => {
  if (typeof item === "object") return item?.label || item?.title || item?.value;
  return String(item);
};

export const getItemValue = (item: InlineSelectItemType) => {
  if (typeof item === "object") return item?.value || item?.label || item?.title;
  return String(item);
};
