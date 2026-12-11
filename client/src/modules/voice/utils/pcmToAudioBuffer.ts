/**
 * Builds an AudioBuffer from raw PCM 16-bit mono little-endian samples.
 */
export function pcm16MonoToAudioBuffer(
  audioCtx: AudioContext,
  pcm: ArrayBuffer,
  sampleRate: number,
): AudioBuffer {
  const samples = new Int16Array(pcm);
  const buffer = audioCtx.createBuffer(1, samples.length, sampleRate);
  const channel = buffer.getChannelData(0);

  for (let index = 0; index < samples.length; index += 1) {
    channel[index] = samples[index]! / 32768;
  }

  return buffer;
}

/** Decodes a base64 string into an ArrayBuffer. */
export function base64ToArrayBuffer(base64: string): ArrayBuffer {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);

  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index);
  }

  return bytes.buffer;
}
