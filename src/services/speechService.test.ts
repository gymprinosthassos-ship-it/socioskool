import { describe, expect, it } from 'vitest';
import { pickBestGreekMaleVoice } from './speechService';

describe('pickBestGreekMaleVoice', () => {
  it('prefers Nestoras Online (Natural) to match Socrates voice over Athina and Stefanos', () => {
    const voices = [
      { lang: 'en-US', name: 'Microsoft David' },
      { lang: 'el-GR', name: 'Microsoft Stefanos - Greek (Greece)' },
      { lang: 'el-GR', name: 'Microsoft Athina Online (Natural) - Greek (Greece)' },
      { lang: 'el-GR', name: 'Microsoft Nestoras Online (Natural) - Greek (Greece)' },
    ];
    const picked = pickBestGreekMaleVoice(voices);
    expect(picked?.name).toContain('Nestoras');
  });

  it('prefers Greek male voices (Stefanos) over female voices when Nestoras is unavailable', () => {
    const voices = [
      { lang: 'el-GR', name: 'Microsoft Athina - Greek (Greece)' },
      { lang: 'el-GR', name: 'Microsoft Stefanos - Greek (Greece)' },
    ];
    const picked = pickBestGreekMaleVoice(voices);
    expect(picked?.name).toContain('Stefanos');
  });
});
