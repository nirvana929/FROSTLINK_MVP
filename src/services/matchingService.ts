import { Player, Guild, GameplayType, MatchResult, GuildMatchResult } from '../types';
import { mockPlayers, mockGuilds } from '../mockData';

export function getTopMatches(user: Player, type: GameplayType): { players: MatchResult[], guilds: GuildMatchResult[] } {
  // 1. Player Matching
  const playerMatches: MatchResult[] = mockPlayers
    .filter(p => p.id !== user.id)
    .map(p => {
      let score = 0;
      const reasons: string[] = [];

      // Preference match
      if (p.preferences.includes(type)) {
        score += 40;
        reasons.push(`同好${type}`);
      }

      // Schedule match
      const commonSchedule = p.schedule.filter(s => user.schedule.includes(s));
      if (commonSchedule.length > 0) {
        score += 30;
        reasons.push(`作息契合(${commonSchedule[0]})`);
      }

      // Tag match
      const commonTags = p.tags.filter(t => user.tags.includes(t));
      if (commonTags.length > 0) {
        score += commonTags.length * 10;
        reasons.push(`共同标签: ${commonTags.join(', ')}`);
      }

      // University match
      if (p.university === user.university) {
        score += 15;
        reasons.push(`校友: ${p.university}`);
      }

      // Job synergy (simplified logic)
      if (type === '副本竞速') {
        if (user.job === '素问' && ['铁衣', '血河'].includes(p.job)) {
          score += 20;
          reasons.push('职业互补(奶T)');
        } else if (['铁衣', '血河'].includes(user.job) && p.job === '素问') {
          score += 20;
          reasons.push('职业互补(T奶)');
        }
      }

      return { player: p, score, matchReason: reasons };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);

  // 2. Guild Matching
  const guildMatches: GuildMatchResult[] = mockGuilds
    .map(g => {
      let score = 0;
      const reasons: string[] = [];

      if (g.type === type) {
        score += 50;
        reasons.push(`主打${type}`);
      }

      const commonTags = g.tags.filter(t => user.tags.includes(t));
      if (commonTags.length > 0) {
        score += commonTags.length * 15;
        reasons.push(`契合标签: ${commonTags.join(', ')}`);
      }

      return { guild: g, score, matchReason: reasons };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);

  return { players: playerMatches, guilds: guildMatches };
}
