import { Player, Guild, Job, GameplayType, Schedule } from './types';

const JOBS: Job[] = ['碎梦', '铁衣', '血河', '神相', '素问', '九灵', '龙吟', '玄机', '荒羽', '鸿音'];
const UNIVERSITIES = [
  '中山大学', 
  '华南理工大学', 
  '暨南大学', 
  '华南师范大学', 
  '广东外语外贸大学', 
  '华南农业大学', 
  '广州大学', 
  '广东工业大学',
  '南方医科大学',
  '广州中医药大学',
  '清华大学', 
  '北京大学', 
  '复旦大学', 
  '上海交通大学', 
  '浙江大学'
];
const SCHEDULES: Schedule[] = ['清晨', '午后', '黄金档', '深夜', '全天候'];

export const mockPlayers: Player[] = Array.from({ length: 80 }).map((_, i) => ({
  id: `p-${i}`,
  name: `玩家${i + 1}`,
  university: UNIVERSITIES[Math.floor(Math.random() * UNIVERSITIES.length)],
  job: JOBS[Math.floor(Math.random() * JOBS.length)],
  preferences: [
    ['副本竞速', '战场PVP', '休闲养成'][Math.floor(Math.random() * 3)] as GameplayType,
    ['副本竞速', '战场PVP', '休闲养成'][Math.floor(Math.random() * 3)] as GameplayType,
  ].filter((v, i, a) => a.indexOf(v) === i),
  schedule: [SCHEDULES[Math.floor(Math.random() * SCHEDULES.length)]],
  tags: ['操作犀利', '意识流', '风景党', '庄园主', '指挥', '高战', '萌新', '灵性'].sort(() => 0.5 - Math.random()).slice(0, 3),
  avatar: `https://picsum.photos/seed/player${i}/100/100`,
  description: '寻找志同道合的小伙伴一起闯荡大宋江湖！',
}));

export const mockGuilds: Guild[] = [
  { id: 'g-1', name: '凌霄阁', type: '副本竞速', description: '全服竞速前十，招募强力DPS和素问。', tags: ['竞速', '高强度', '和谐'], memberCount: 98 },
  { id: 'g-2', name: '战意盟', type: '战场PVP', description: '热爱PVP，帮战必到，激情指挥。', tags: ['激情', '帮战', 'PVP'], memberCount: 120 },
  { id: 'g-3', name: '悠然居', type: '休闲养成', description: '养老帮会，欢迎风景党和庄园大佬。', tags: ['休闲', '养老', '风景'], memberCount: 85 },
  { id: 'g-4', name: '墨韵香', type: '休闲养成', description: '高校联合帮会，大家都是同学。', tags: ['高校', '社交', '轻松'], memberCount: 110 },
  { id: 'g-5', name: '剑指苍穹', type: '副本竞速', description: '开荒团招人，要求灵性。', tags: ['开荒', '灵性', '效率'], memberCount: 92 },
  { id: 'g-6', name: '铁血长歌', type: '战场PVP', description: '只打最硬的仗，战场收割机。', tags: ['硬核', '收割', '配合'], memberCount: 105 },
];
