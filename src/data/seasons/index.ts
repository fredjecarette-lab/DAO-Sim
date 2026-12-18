// Every companion's season writing (one file each, data/seasons/<id>.ts). Generated list: keep it in step with the files.
import type { SeasonWriting } from "./types";
import { SEASONS_BAIZHAN } from "./baizhan";
import { SEASONS_CHILIAN } from "./chilian";
import { SEASONS_CHIYUE } from "./chiyue";
import { SEASONS_DUGUXUE } from "./duguxue";
import { SEASONS_FENGLING } from "./fengling";
import { SEASONS_FENGZHI } from "./fengzhi";
import { SEASONS_GUWEN } from "./guwen";
import { SEASONS_HANFENG } from "./hanfeng";
import { SEASONS_HUAQIAN } from "./huaqian";
import { SEASONS_HUAQING } from "./huaqing";
import { SEASONS_LENGSHUANG } from "./lengshuang";
import { SEASONS_LINGXIAO } from "./lingxiao";
import { SEASONS_LINYUE } from "./linyue";
import { SEASONS_LIUQING } from "./liuqing";
import { SEASONS_LUCHEN } from "./luchen";
import { SEASONS_MEIYING } from "./meiying";
import { SEASONS_MINGYUE } from "./mingyue";
import { SEASONS_MOQING } from "./moqing";
import { SEASONS_QINGCHENG } from "./qingcheng";
import { SEASONS_QINGMO } from "./qingmo";
import { SEASONS_QINGXUE } from "./qingxue";
import { SEASONS_QINSHUANG } from "./qinshuang";
import { SEASONS_RUOXI } from "./ruoxi";
import { SEASONS_SHENLIAN } from "./shenlian";
import { SEASONS_SHENYI } from "./shenyi";
import { SEASONS_SHUYAO } from "./shuyao";
import { SEASONS_SUTANG } from "./sutang";
import { SEASONS_TIESHAN } from "./tieshan";
import { SEASONS_WANER } from "./waner";
import { SEASONS_XIEWUYOU } from "./xiewuyou";
import { SEASONS_XINGLAN } from "./xinglan";
import { SEASONS_XIUYIN } from "./xiuyin";
import { SEASONS_XUANJI } from "./xuanji";
import { SEASONS_YANFEIYAN } from "./yanfeiyan";
import { SEASONS_YANLUO } from "./yanluo";
import { SEASONS_YANMING } from "./yanming";
import { SEASONS_YAOLING } from "./yaoling";
import { SEASONS_YEMO } from "./yemo";
import { SEASONS_YINGXUE } from "./yingxue";
import { SEASONS_YUNXI } from "./yunxi";
import { SEASONS_ZHAOLINYU } from "./zhaolinyu";

export const SEASON_WRITING: Record<string, SeasonWriting> = Object.fromEntries(
  [SEASONS_BAIZHAN, SEASONS_CHILIAN, SEASONS_CHIYUE, SEASONS_DUGUXUE, SEASONS_FENGLING, SEASONS_FENGZHI, SEASONS_GUWEN, SEASONS_HANFENG, SEASONS_HUAQIAN, SEASONS_HUAQING, SEASONS_LENGSHUANG, SEASONS_LINGXIAO, SEASONS_LINYUE, SEASONS_LIUQING, SEASONS_LUCHEN, SEASONS_MEIYING, SEASONS_MINGYUE, SEASONS_MOQING, SEASONS_QINGCHENG, SEASONS_QINGMO, SEASONS_QINGXUE, SEASONS_QINSHUANG, SEASONS_RUOXI, SEASONS_SHENLIAN, SEASONS_SHENYI, SEASONS_SHUYAO, SEASONS_SUTANG, SEASONS_TIESHAN, SEASONS_WANER, SEASONS_XIEWUYOU, SEASONS_XINGLAN, SEASONS_XIUYIN, SEASONS_XUANJI, SEASONS_YANFEIYAN, SEASONS_YANLUO, SEASONS_YANMING, SEASONS_YAOLING, SEASONS_YEMO, SEASONS_YINGXUE, SEASONS_YUNXI, SEASONS_ZHAOLINYU].map((w) => [w.id, w])
);

export const seasonWriting = (id: string): SeasonWriting | undefined => SEASON_WRITING[id];
