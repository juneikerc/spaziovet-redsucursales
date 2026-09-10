interface Coordinates {
  latitude: number;
  longitude: number;
}

export const calculateMidpoint = (coordinates: Coordinates[]): Coordinates => {
  if (coordinates.length < 2) {
    return coordinates[0];
  }

  // Convert degrees to radians
  const toRadians = (value: number) => (value * Math.PI) / 180;

  // Convert radians to degrees
  const toDegrees = (radians: number) => (radians * 180) / Math.PI;

  // Helper function to calculate the midpoint between two points on the surface of a sphere
  const midpointBetweenTwo = (
    p1: Coordinates,
    p2: Coordinates
  ): Coordinates => {
    const lat1 = toRadians(p1.latitude);
    const lon1 = toRadians(p1.longitude);
    const lat2 = toRadians(p2.latitude);
    const lon2 = toRadians(p2.longitude);

    const dLon = lon2 - lon1;

    const x = Math.cos(lat2) * Math.cos(dLon);
    const y = Math.cos(lat2) * Math.sin(dLon);

    const latitudeMidpoint = Math.atan2(
      Math.sin(lat1) + Math.sin(lat2),
      Math.sqrt((Math.cos(lat1) + x) * (Math.cos(lat1) + x) + y * y)
    );

    const longitudeMidpoint = lon1 + Math.atan2(y, Math.cos(lat1) + x);

    return {
      latitude: toDegrees(latitudeMidpoint),
      longitude: toDegrees(longitudeMidpoint),
    };
  };

  // Calculate the midpoint iteratively
  let midpoint: Coordinates = coordinates[0];
  for (let i = 1; i < coordinates.length; i++) {
    midpoint = midpointBetweenTwo(midpoint, coordinates[i]);
  }

  return midpoint;
};
