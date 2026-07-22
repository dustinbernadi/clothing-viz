export const defaultMeasurements = {
  height: 170,
  chest: 95,
  waist: 80,
  hip: 95,
  shoulderWidth: 42,
  armLength: 60,
  legLength: 80,
}

export function computeCanvasDimensions(measurements) {
  const canvasHeight = 2532
  const pxPerCm = canvasHeight / measurements.height

  const torsoHeight = measurements.height * 0.35 * pxPerCm
  const torsoStartY = 220

  const shoulderX = measurements.shoulderWidth * pxPerCm * 0.45
  const waistX = measurements.waist * pxPerCm * 0.2
  const hipX = measurements.hip * pxPerCm * 0.175

  return {
    viewBox: '0 0 1645 2532',
    canvasHeight: 2532,
    canvasWidth: 1645,
    headRadius: Math.max(50, measurements.shoulderWidth * pxPerCm * 0.15),
    headY: 95,
    torsoStartY,
    torsoHeight,
    shoulderX,
    waistX,
    hipX,
    armStartY: 253,
    armLength: measurements.armLength * 0.8 * pxPerCm,
    armTopThickness: Math.max(20, measurements.chest * pxPerCm * 0.045),
    armBotThickness: Math.max(15, measurements.chest * pxPerCm * 0.025),
    legStartY: torsoStartY + torsoHeight,
    legLength: measurements.legLength * pxPerCm,
    legTopX: measurements.hip * pxPerCm * 0.075,
    legBotX: measurements.hip * pxPerCm * 0.05,
    torsoWidth: shoulderX * 2,
    legWidth: measurements.hip * pxPerCm * 0.15,
  }
}
