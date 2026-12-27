import type { ChatMessage } from '@crickpulse/shared';
import { AppError } from '../errors/AppError.js';
import { chatRepository } from '../repositories/chat.repository.js';
import { matchRepository } from '../repositories/match.repository.js';

export const chatService = {
  async listMessages(matchId: string, limit = 50): Promise<ChatMessage[]> {
    const match = await matchRepository.findById(matchId);
    if (!match) {
      throw AppError.notFound('Match not found');
    }
    return chatRepository.listByMatch(matchId, limit);
  },

  async postMessage(
    matchId: string,
    userId: string,
    username: string,
    rawMessage: string,
  ): Promise<ChatMessage> {
    const match = await matchRepository.findById(matchId);
    if (!match) {
      throw AppError.notFound('Match not found');
    }

    const cleaned = rawMessage.replace(/\s+/g, ' ').trim();
    if (cleaned.length === 0) {
      throw AppError.badRequest('Message cannot be empty');
    }

    return chatRepository.create({
      matchId,
      userId,
      username,
      message: cleaned,
    });
  },
};
