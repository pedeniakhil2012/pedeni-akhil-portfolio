// Web Audio API Ambient Sci-Fi Space Generator
let audioCtx = null;
let oscillator1 = null;
let oscillator2 = null;
let gainNode = null;
let isPlaying = false;

export function toggleAmbientSound() {
  if (isPlaying) {
    stopAmbientSound();
    return false;
  } else {
    startAmbientSound();
    return true;
  }
}

export function startAmbientSound() {
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }

    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    oscillator1 = audioCtx.createOscillator();
    oscillator2 = audioCtx.createOscillator();
    gainNode = audioCtx.createGain();

    // Deep space low frequencies (55Hz and 110Hz)
    oscillator1.type = 'sine';
    oscillator1.frequency.setValueAtTime(55, audioCtx.currentTime);

    oscillator2.type = 'triangle';
    oscillator2.frequency.setValueAtTime(110, audioCtx.currentTime);

    gainNode.gain.setValueAtTime(0.05, audioCtx.currentTime); // Subtle volume

    oscillator1.connect(gainNode);
    oscillator2.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    oscillator1.start();
    oscillator2.start();
    isPlaying = true;
  } catch (e) {
    console.error("Audio playback error:", e);
  }
}

export function stopAmbientSound() {
  if (oscillator1 && oscillator2) {
    oscillator1.stop();
    oscillator2.stop();
    isPlaying = false;
  }
}
