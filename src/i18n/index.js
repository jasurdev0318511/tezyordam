import en from "./langs/en.js";
import ru from "./langs/ru.js";
import uz from "./langs/uz.js";
import kk from "./langs/kk.js";
import tg from "./langs/tg.js";
import ky from "./langs/ky.js";
import tr from "./langs/tr.js";
import ar from "./langs/ar.js";
import zh from "./langs/zh.js";
import es from "./langs/es.js";

export const LANGUAGES = { uz, ru, en, kk, tg, ky, tr, ar, zh, es };

export const LANGUAGE_LIST = Object.values(LANGUAGES).map((l) => ({ code: l.code, name: l.name }));

export const DEFAULT_LANG = "uz";
