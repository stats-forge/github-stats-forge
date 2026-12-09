/**
 * Convert degrees to radians.
 *
 * @returns Angle in radians.
 */
const degreesToRadians = (angleInDegrees: number): number => angleInDegrees * (Math.PI / 180);

/**
 * Convert polar coordinates to cartesian coordinates.
 *
 * @returns Cartesian coordinates.
 */
const polarToCartesian = (
  centerX: number,
  centerY: number,
  radius: number,
  angleInDegrees: number,
): { x: number; y: number } => {
  const rads = degreesToRadians(angleInDegrees);
  return {
    x: centerX + radius * Math.cos(rads),
    y: centerY + radius * Math.sin(rads),
  };
};

/**
 * Calculates length of circle.
 *
 * @returns The length of the circle.
 */
const getCircleLength = (radius: number): number => 2 * Math.PI * radius;

export { degreesToRadians, getCircleLength, polarToCartesian };
