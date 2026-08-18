const fs = require('fs');
const path = require('path');

/**
 * Service to handle speech-to-text transcriptions via Whisper API or offline fallback
 */
class WhisperService {
  /**
   * Transcribe an audio file
   * @param {string} audioFilePath - Absolute or relative path to the audio file
   * @param {string} language - ISO-639-1 language code (e.g. 'kn', 'ta', 'en', 'hi')
   * @returns {Promise<{ text: string, provider: string, language: string }>}
   */
  async transcribeAudio(audioFilePath, language = 'en') {
    const apiKey = process.env.WHISPER_API_KEY;

    if (!audioFilePath || !fs.existsSync(audioFilePath)) {
      throw new Error(`Audio file not found at path: ${audioFilePath}`);
    }

    // 1. If OpenAI Whisper API key is configured, use official Whisper API endpoint
    if (apiKey && apiKey.trim().length > 0) {
      try {
        return await this.callWhisperApi(audioFilePath, language, apiKey);
      } catch (err) {
        console.warn(`[WhisperService] OpenAI Whisper API call failed (${err.message}). Falling back to local transcript generator.`);
      }
    }

    // 2. Offline / Local fallback transcription
    return this.fallbackTranscription(audioFilePath, language);
  }

  /**
   * Calls the OpenAI Whisper API endpoint via native fetch
   */
  async callWhisperApi(audioFilePath, language, apiKey) {
    const fileBuffer = fs.readFileSync(audioFilePath);
    const fileName = path.basename(audioFilePath);

    const formData = new FormData();
    const blob = new Blob([fileBuffer]);
    formData.append('file', blob, fileName);
    formData.append('model', 'whisper-1');
    if (language) {
      formData.append('language', language.toLowerCase());
    }

    const response = await fetch('https://api.openai.com/v1/audio/transcriptions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`
      },
      body: formData
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Whisper API responded with status ${response.status}: ${errorText}`);
    }

    const data = await response.json();
    return {
      text: (data.text || '').trim(),
      provider: 'openai-whisper',
      language
    };
  }

  /**
   * Offline transcription generator for development and environments without external API keys
   */
  fallbackTranscription(audioFilePath, language) {
    const fileName = path.basename(audioFilePath);
    const stats = fs.statSync(audioFilePath);
    const sizeKB = (stats.size / 1024).toFixed(1);

    const simulatedText = `[Simulated Audio Transcript for ${fileName} (${sizeKB} KB, language: ${language})]: Traditional oral knowledge recorded from local elder. Spoken narration of heritage practice and ancestral lore.`;

    return {
      text: simulatedText,
      provider: 'local-mock-whisper',
      language
    };
  }
}

module.exports = new WhisperService();
