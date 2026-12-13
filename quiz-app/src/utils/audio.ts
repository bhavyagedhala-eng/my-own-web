// Audio disabled in integrated Romantic Journey shell so the parent shell's
// single persistent <audio> track plays uninterrupted without overlapping sound.

class RomanticAudioManager {
  private isMuted: boolean = true;

  public getIsMuted(): boolean {
    return this.isMuted;
  }

  public toggleMute(): boolean {
    return this.isMuted;
  }

  public unmute(): void {}
  public startMusic(): void {}
  public stopMusic(): void {}
  public playEasterEggChime(): void {}
  public playDodgeSqueak(): void {}
  public playYesCelebration(): void {}
  public playQuizOptionSound(): void {}
  public playQuizCorrectSound(): void {}
  public playQuizWrongSound(): void {}
  public playConfettiPop(): void {}
  public playButtonClick(): void {}
  public playTransitionWhoosh(): void {}
  public playIntenseConfettiRainSound(): void {}
}

export const romanticAudio = new RomanticAudioManager();
