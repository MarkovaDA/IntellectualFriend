import { sileroSpeechService } from '@/voice/services/sileroSpeechService.js';
import type { SpeakRequestBody, VoiceController } from '@/voice/types/speech.js';

/**
 * HTTP handlers for voice synthesis (Silero sidecar).
 */
export const voiceController: VoiceController = {
  /**
   * `POST /api/voice/speak`
   *
   * Body: `{ text: string }`
   * Responds with WAV audio (base64). Lip-sync is handled client-side by HeadAudio.
   */
  async speak(req, res) {
    const { text } = req.body as SpeakRequestBody;

    if (typeof text !== 'string' || text.trim() === '') {
      res.status(400).json({ error: 'Нужен непустой текст для озвучки' });
      return;
    }

    try {
      const speech = await sileroSpeechService.synthesize(text.trim());
      res.json(speech);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      res.status(502).json({ error: message });
    }
  },
};
