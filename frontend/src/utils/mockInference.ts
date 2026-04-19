export interface AnomalyScore {
  time: number;
  score: number;
  isAnomaly: boolean;
}

export const generateMockScores = (duration: number, modelName: string = 'ped2'): AnomalyScore[] => {
  const scores: AnomalyScore[] = [];
  const fps = 5; // generate score every 0.2s for smooth UI
  const totalFrames = Math.floor(duration * fps);
  
  // Model-specific modifiers
  const modelNoiseModifier = modelName === 'ped1' ? 0.05 : modelName === 'avenue' ? 0.15 : 0.1;
  const modelThresholdModifier = modelName === 'ped1' ? 0.6 : modelName === 'avenue' ? 0.7 : 0.65;
  
  // Create some natural looking "bursts" of anomalies
  let baseScore = 0.1;
  for (let i = 0; i < totalFrames; i++) {
    // Add some random noise
    baseScore += (Math.random() - 0.5) * modelNoiseModifier;
    baseScore = Math.max(0, Math.min(1, baseScore)); // clamp 0-1
    
    // Add artificial peaks
    if (Math.random() > 0.95) {
      baseScore += Math.random() * 0.5 + 0.3; // Sudden jump
    }
    
    // Gradually pull back down
    baseScore *= 0.9;
    
    scores.push({
      time: i / fps,
      score: baseScore,
      isAnomaly: baseScore > modelThresholdModifier // threshold
    });
  }
  return scores;
}
