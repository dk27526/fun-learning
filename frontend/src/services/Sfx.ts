import { Audio } from 'expo-av';

let correctSound: Audio.Sound | null = null;
let wrongSound: Audio.Sound | null = null;
let victorySound: Audio.Sound | null = null;
let buttonSound: Audio.Sound | null = null;

const CORRECT_URI = require('@/assets/sound/correctSound.mp3');
const WRONG_URI = require('@/assets/sound/wrongSound.mp3');
const VICTORY_URI = require('@/assets/sound/victory.mp3');
const BUTTON_URI = require('@/assets/sound/button.mp3');

async function loadSound(
  uri: any,
  setter: (s: Audio.Sound) => void
) {
  const { sound } = await Audio.Sound.createAsync(uri, {
    volume: 0.8,
    shouldPlay: false,
  });
  setter(sound);
}

export async function preloadSfx() {
  try {
    await Audio.setAudioModeAsync({
      playsInSilentModeIOS: true,
      shouldDuckAndroid: true,
    });

    if (!correctSound) {
      await loadSound(CORRECT_URI, s => (correctSound = s));
    }
    if (!wrongSound) {
      await loadSound(WRONG_URI, s => (wrongSound = s));
    }
    if (!victorySound) {
      await loadSound(VICTORY_URI, s => (victorySound = s));
    }
    if (!buttonSound) {
      await loadSound(BUTTON_URI, s => (buttonSound = s));
    }
  } catch {
    // no-op
  }
}

async function play(sound: Audio.Sound | null) {
  if (!sound) return;
  try {
    await sound.stopAsync();
    await sound.setPositionAsync(0);
    await sound.playAsync();
  } catch {
    // fallback ignore
  }
}

export async function playCorrect() {
  if (!correctSound) await preloadSfx();
  await play(correctSound);
}

export async function playWrong() {
  if (!wrongSound) await preloadSfx();
  await play(wrongSound);
}

export async function playVictory() {
  if (!victorySound) await preloadSfx();
  await play(victorySound);
}

export async function playButton() {
  if (!buttonSound) await preloadSfx();
  await play(buttonSound);
}

export async function unloadSfx() {
  await correctSound?.unloadAsync();
  await wrongSound?.unloadAsync();
  await victorySound?.unloadAsync();
  await buttonSound?.unloadAsync();
  correctSound = null;
  wrongSound = null;
  victorySound = null;
  buttonSound = null;
}

export async function stopSfx() {
  try {
    await correctSound?.stopAsync();
  } catch {}
  try {
    await wrongSound?.stopAsync();
  } catch {}
  try {
    await victorySound?.stopAsync();
  } catch {}
  try {
    await buttonSound?.stopAsync();
  } catch {}
}
