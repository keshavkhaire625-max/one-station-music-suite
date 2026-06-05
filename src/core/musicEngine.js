/**
 * Music Engine - Core audio processing module
 */

class MusicEngine {
  constructor() {
    this.isPlaying = false;
    this.currentTrack = null;
    this.queue = [];
    this.volume = 100;
  }

  play(track) {
    this.currentTrack = track;
    this.isPlaying = true;
    console.log(`Now playing: ${track}`);
  }

  pause() {
    this.isPlaying = false;
    console.log('Paused');
  }

  setVolume(level) {
    if (level >= 0 && level <= 100) {
      this.volume = level;
      console.log(`Volume set to ${level}%`);
    }
  }

  addToQueue(track) {
    this.queue.push(track);
  }

  getQueue() {
    return this.queue;
  }
}

module.exports = new MusicEngine();
