export type CoachInputStyle = 'english' | 'telugu' | 'transliteration' | 'mixed';

export type CoachSuggestion =
  | { kind: 'workout'; title: string; durationMinutes: number; notes: string }
  | { kind: 'meal'; description: string; notes: string };

export type CoachResponse = {
  reply: string;
  suggestion?: CoachSuggestion;
};

export interface CoachService {
  ask(message: string, inputStyle: CoachInputStyle, language: 'en' | 'te'): Promise<CoachResponse>;
}

export class CoachServiceUnavailableError extends Error {}

export class HttpCoachService implements CoachService {
  async ask(message: string, inputStyle: CoachInputStyle, language: 'en' | 'te') {
    const baseUrl = process.env.EXPO_PUBLIC_FITTRACK_API_URL?.replace(/\/$/, '');
    if (!baseUrl) throw new CoachServiceUnavailableError('Coach service is not configured.');

    const response = await fetch(`${baseUrl}/v1/coach/messages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, inputStyle, language }),
    });
    if (!response.ok) throw new Error(`Coach request failed with status ${response.status}.`);

    const data: unknown = await response.json();
    if (!isCoachResponse(data)) throw new Error('Coach service returned an invalid response.');
    return data;
  }
}

function isCoachResponse(value: unknown): value is CoachResponse {
  if (!value || typeof value !== 'object' || !('reply' in value) || typeof value.reply !== 'string') {
    return false;
  }
  if (!('suggestion' in value) || value.suggestion === undefined) return true;
  const suggestion = value.suggestion;
  if (!suggestion || typeof suggestion !== 'object' || !('kind' in suggestion)) return false;
  if (suggestion.kind === 'workout') {
    return 'title' in suggestion && typeof suggestion.title === 'string'
      && 'durationMinutes' in suggestion && typeof suggestion.durationMinutes === 'number'
      && Number.isInteger(suggestion.durationMinutes)
      && suggestion.durationMinutes > 0
      && 'notes' in suggestion && typeof suggestion.notes === 'string';
  }
  if (suggestion.kind === 'meal') {
    return 'description' in suggestion && typeof suggestion.description === 'string'
      && 'notes' in suggestion && typeof suggestion.notes === 'string';
  }
  return false;
}
