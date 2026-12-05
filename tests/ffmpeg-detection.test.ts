import { describe, it, expect } from 'vitest'
import { ffmpegService } from '../src/main/media/ffmpeg-service'

describe('FFmpeg & Hardware GPU Detection on Windows 11 Host', () => {
  it('detects system FFmpeg, ffprobe, and probes available hardware encoders', async () => {
    const status = await ffmpegService.detectFfmpeg()
    console.log('Detected FFmpeg Status:', status)
    expect(status.available).toBe(true)
    expect(status.path).toBeDefined()
    expect(status.version).toContain('ffmpeg')
    expect(typeof status.hasNvenc).toBe('boolean')
    expect(Array.isArray(status.hardwareEncoders)).toBe(true)
    expect(status.hardwareEncoders!.length).toBeGreaterThan(0)
    expect(status.bestHardwareEncoder).toBeTruthy()
  })
})
