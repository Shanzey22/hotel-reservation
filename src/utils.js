export const MAX_BOOKING = 5;

/* Generate all rooms */
export function generateRooms() {
  const rooms = [];
  for (let floor = 1; floor <= 9; floor++) {
    for (let i = 1; i <= 10; i++) {
      rooms.push({
        roomNumber: floor * 100 + i,
        floor,
        position: i,
        occupied: false
      });
    }
  }
  for (let i = 1; i <= 7; i++) {
    rooms.push({
      roomNumber: 1000 + i,
      floor: 10,
      position: i,
      occupied: false
    });
  }
  return rooms;
}

/* Distance formula */
export function travelTime(a, b) {
  return (
    Math.abs(a.floor - b.floor) * 2 +
    Math.abs(a.position - b.position)
  );
}

/* Booking distance = first to last */
export function bookingDistance(rooms) {
  if (rooms.length <= 1) return 0;
  const sorted = [...rooms].sort(
    (a, b) => a.floor - b.floor || a.position - b.position
  );
  return travelTime(sorted[0], sorted[sorted.length - 1]);
}

/* Optimized booking algorithm */
export function findBestRooms(rooms, count) {
  const available = rooms.filter(r => !r.occupied);
  let best = null;
  let bestTime = Infinity;

  const byFloor = {};
  available.forEach(r => {
    if (!byFloor[r.floor]) byFloor[r.floor] = [];
    byFloor[r.floor].push(r);
  });

  /* Same floor priority */
  Object.values(byFloor).forEach(floorRooms => {
    if (floorRooms.length >= count) {
      floorRooms.sort((a, b) => a.position - b.position);
      for (let i = 0; i <= floorRooms.length - count; i++) {
        const slice = floorRooms.slice(i, i + count);
        const time = bookingDistance(slice);
        if (time < bestTime) {
          bestTime = time;
          best = slice;
        }
      }
    }
  });

  if (best) return best;

  /* Cross-floor (limited combinations for performance) */
  const limit = available.slice(0, 20); // pruning
  const combinations = (arr, k, start = 0, path = []) => {
    if (path.length === k) {
      const time = bookingDistance(path);
      if (time < bestTime) {
        bestTime = time;
        best = [...path];
      }
      return;
    }
    for (let i = start; i < arr.length; i++) {
      path.push(arr[i]);
      combinations(arr, k, i + 1, path);
      path.pop();
    }
  };

  combinations(limit, count);
  return best;
}
