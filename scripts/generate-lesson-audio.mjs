import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { createServer } from 'vite';

const key = process.env.AZURE_SPEECH_KEY;
const region = process.env.AZURE_SPEECH_REGION;

if (!key || !region) {
  console.error('Set AZURE_SPEECH_KEY and AZURE_SPEECH_REGION in your local environment before generating audio.');
  process.exit(1);
}

if (!/^[a-z0-9]+$/.test(region)) {
  throw new Error('AZURE_SPEECH_REGION must be a region name such as eastus.');
}

const lessonIds = ['what-is-gbv', 'healthy-relationships', 'consent'];
const voices = {
  am: { locale: 'am-ET', name: 'am-ET-MekdesNeural' },
  en: { locale: 'en-US', name: 'en-US-JennyNeural' },
};
const outputDir = resolve('public/audio');
const endpoint = `https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`;
const escapeXml = (text) =>
  text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&apos;');

const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom' });
try {
  const { TOPICS } = await vite.ssrLoadModule('/src/data/content.ts');
  await mkdir(outputDir, { recursive: true });

  for (const id of lessonIds) {
    const topic = TOPICS.find((item) => item.id === id);
    if (!topic?.lesson) throw new Error(`Lesson not found: ${id}`);

    for (const lang of ['am', 'en']) {
      const voice = voices[lang];
      const text = [topic.lesson.title[lang], ...topic.lesson.paragraphs[lang]].join('. ');
      const ssml = `<speak version="1.0" xml:lang="${voice.locale}"><voice name="${voice.name}">${escapeXml(text)}</voice></speak>`;
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/ssml+xml',
          'Ocp-Apim-Subscription-Key': key,
          'X-Microsoft-OutputFormat': 'audio-24khz-48kbitrate-mono-mp3',
        },
        body: ssml,
      });

      if (!response.ok) {
        throw new Error(`Speech generation failed for ${id}.${lang} (HTTP ${response.status}). Check the Azure key, region, and quota.`);
      }

      const audio = Buffer.from(await response.arrayBuffer());
      if (audio.length === 0) throw new Error(`Speech service returned an empty audio file for ${id}.${lang}.`);
      const path = resolve(outputDir, `${id}.${lang}.mp3`);
      await writeFile(path, audio);
      console.log(`Created ${path}`);
    }
  }
} finally {
  await vite.close();
}
