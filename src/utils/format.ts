import { restaurant } from "../config/restaurant";

export const formatCurrency = (value: number | string): string =>
  `${restaurant.currency}${Number(value).toLocaleString("en-IN")}`;
