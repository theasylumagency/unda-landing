import type { Locale } from "@/lib/i18n";
import { en } from "./en";
import { ka } from "./ka";

export type {
  DemoContent,
  HomeContent,
  ResolutionCopy,
  ScenarioContent,
  ScenarioId,
} from "./types";

export function getHomeContent(locale: Locale) {
  return locale === "ka" ? ka : en;
}
