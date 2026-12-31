// Everyone who is not a realm maiden, in full: see types.ts. A new companion needs a file here (a test fails without).
import type { FriendWords } from "./types";
import { FRIEND_LINYUE } from "./linyue";
import { FRIEND_WANER } from "./waner";
import { FRIEND_QINGXUE } from "./qingxue";
import { FRIEND_SHENLIAN } from "./shenlian";
import { FRIEND_RUOXI } from "./ruoxi";
import { FRIEND_QINGCHENG } from "./qingcheng";
import { FRIEND_SUTANG } from "./sutang";
import { FRIEND_LUCHEN } from "./luchen";
import { FRIEND_HANFENG } from "./hanfeng";
import { FRIEND_MINGYUE } from "./mingyue";
import { FRIEND_HUAQIAN } from "./huaqian";
import { FRIEND_XIEWUYOU } from "./xiewuyou";
import { FRIEND_ZHAOLINYU } from "./zhaolinyu";
import { FRIEND_LIUQING } from "./liuqing";
import { FRIEND_BAIZHAN } from "./baizhan";
import { FRIEND_YAOLING } from "./yaoling";
import { FRIEND_XIUYIN } from "./xiuyin";
import { FRIEND_GUWEN } from "./guwen";
import { FRIEND_QINSHUANG } from "./qinshuang";
import { FRIEND_YINGXUE } from "./yingxue";
import { FRIEND_YANFEIYAN } from "./yanfeiyan";
import { FRIEND_DUGUXUE } from "./duguxue";
import { FRIEND_YANMING } from "./yanming";
import { FRIEND_TIESHAN } from "./tieshan";
import { FRIEND_MEIYING } from "./meiying";
import { FRIEND_SHUYAO } from "./shuyao";
import { FRIEND_YANLUO } from "./yanluo";
import { FRIEND_SHENYI } from "./shenyi";
import { FRIEND_QINGMO } from "./qingmo";
import { FRIEND_LINGXIAO } from "./lingxiao";
import { FRIEND_MOQING } from "./moqing";

export type { FriendWords, PastimeKind, PastimeWords } from "./types";
export const FRIENDS: FriendWords[] = [
  FRIEND_LINYUE,
  FRIEND_WANER,
  FRIEND_QINGXUE,
  FRIEND_SHENLIAN,
  FRIEND_RUOXI,
  FRIEND_QINGCHENG,
  FRIEND_SUTANG,
  FRIEND_LUCHEN,
  FRIEND_HANFENG,
  FRIEND_MINGYUE,
  FRIEND_HUAQIAN,
  FRIEND_XIEWUYOU,
  FRIEND_ZHAOLINYU,
  FRIEND_LIUQING,
  FRIEND_BAIZHAN,
  FRIEND_YAOLING,
  FRIEND_XIUYIN,
  FRIEND_GUWEN,
  FRIEND_QINSHUANG,
  FRIEND_YINGXUE,
  FRIEND_YANFEIYAN,
  FRIEND_DUGUXUE,
  FRIEND_YANMING,
  FRIEND_TIESHAN,
  FRIEND_MEIYING,
  FRIEND_SHUYAO,
  FRIEND_YANLUO,
  FRIEND_SHENYI,
  FRIEND_QINGMO,
  FRIEND_LINGXIAO,
  FRIEND_MOQING,
];
const BY_ID = new Map(FRIENDS.map((f) => [f.id, f]));
export const friendOf = (id: string): FriendWords | undefined => BY_ID.get(id);
