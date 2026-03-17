export type Job = '碎梦' | '铁衣' | '血河' | '神相' | '素问' | '九灵' | '龙吟' | '玄机' | '荒羽' | '鸿音';

export type GameplayType = '副本竞速' | '战场PVP' | '休闲养成';

export type Schedule = '清晨' | '午后' | '黄金档' | '深夜' | '全天候';

export interface Player {
  id: string;
  name: string;
  university: string;
  job: Job;
  preferences: GameplayType[];
  schedule: Schedule[];
  tags: string[];
  avatar: string;
  description: string;
}

export interface Guild {
  id: string;
  name: string;
  type: GameplayType;
  description: string;
  tags: string[];
  memberCount: number;
}

export interface MatchResult {
  player: Player;
  score: number;
  matchReason: string[];
}

export interface GuildMatchResult {
  guild: Guild;
  score: number;
  matchReason: string[];
}
