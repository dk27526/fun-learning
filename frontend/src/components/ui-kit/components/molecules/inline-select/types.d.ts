import { ReactElement } from "react";

export type InlineSelectSize = "medium" | "large" | "extra-large";

export type ListRenderItem<ItemT> = (item: ItemT) => React.ReactElement;

export type InlineSelectItemType = {
  value: string;
  label: string;
  testID?: string;
  left?: ReactElement;
  right?: ReactElement;
  [key: string]: any;
} | any;
