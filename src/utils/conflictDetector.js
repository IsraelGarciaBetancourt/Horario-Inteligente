/**
 * Converts a "HH:MM" time string to total minutes from 00:00.
 */
export function timeToMinutes(timeStr) {
  if (!timeStr) return 0;
  const [hours, minutes] = timeStr.split(":").map(Number);
  return hours * 60 + minutes;
}

/**
 * Formats total minutes back to "HH:MM" string.
 */
export function minutesToTime(totalMins) {
  const hours = Math.floor(totalMins / 60);
  const minutes = totalMins % 60;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

/**
 * Checks if two time intervals on the same day overlap.
 */
export function doSlotsOverlap(slot1, slot2) {
  if (slot1.day !== slot2.day) return false;
  const start1 = timeToMinutes(slot1.startTime);
  const end1 = timeToMinutes(slot1.endTime);
  const start2 = timeToMinutes(slot2.startTime);
  const end2 = timeToMinutes(slot2.endTime);

  return Math.max(start1, start2) < Math.min(end1, end2);
}

/**
 * Flattens all selected NRCs into individual scheduled event slots.
 */
export function getFlatScheduleSlots(courses, selectedNRCsMap) {
  const slots = [];

  courses.forEach((course) => {
    const selectedNrcNumber = selectedNRCsMap[course.id];
    if (!selectedNrcNumber) return;

    const nrcObj = course.nrcs.find((n) => n.nrc === selectedNrcNumber);
    if (!nrcObj || !nrcObj.schedules) return;

    nrcObj.schedules.forEach((sch) => {
      slots.push({
        id: `${course.id}-${nrcObj.nrc}-${sch.day}-${sch.startTime}`,
        courseId: course.id,
        courseName: course.name,
        color: course.color,
        nrc: sch.nrc || nrcObj.nrc,
        parentNrc: nrcObj.nrc,
        section: nrcObj.section,
        teacher: sch.teacher || nrcObj.teacher,
        classroom: sch.classroom,
        day: sch.day,
        startTime: sch.startTime,
        endTime: sch.endTime,
        startMins: timeToMinutes(sch.startTime),
        endMins: timeToMinutes(sch.endTime)
      });
    });
  });

  return slots;
}

/**
 * Finds all conflict pairs within an array of schedule slots.
 */
export function detectConflicts(flatSlots) {
  const conflicts = [];
  const conflictSlotIds = new Set();

  for (let i = 0; i < flatSlots.length; i++) {
    for (let j = i + 1; j < flatSlots.length; j++) {
      const slotA = flatSlots[i];
      const slotB = flatSlots[j];

      // Conflicts are only between DIFFERENT courses (if same course, selecting one replaces another)
      if (slotA.courseId !== slotB.courseId && doSlotsOverlap(slotA, slotB)) {
        conflictSlotIds.add(slotA.id);
        conflictSlotIds.add(slotB.id);

        const overlapStart = minutesToTime(
          Math.max(slotA.startMins, slotB.startMins)
        );
        const overlapEnd = minutesToTime(
          Math.min(slotA.endMins, slotB.endMins)
        );

        conflicts.push({
          id: `conflict-${slotA.id}-${slotB.id}`,
          day: slotA.day,
          overlapStart,
          overlapEnd,
          slotA,
          slotB
        });
      }
    }
  }

  return { conflicts, conflictSlotIds };
}

/**
 * Calculates conflict status if a specific NRC were to be selected.
 * Used for live hover preview or badge rendering on NRC cards.
 */
export function checkNRCHoverConflict(course, nrcObj, courses, selectedNRCsMap) {
  if (!nrcObj || !nrcObj.schedules) return false;

  // Build temporary selected map with this NRC set for this course
  const tempMap = { ...selectedNRCsMap, [course.id]: nrcObj.nrc };
  const tempSlots = getFlatScheduleSlots(courses, tempMap);
  const { conflicts } = detectConflicts(tempSlots);

  // Return true if any conflict involves this course
  return conflicts.some(
    (c) => c.slotA.courseId === course.id || c.slotB.courseId === course.id
  );
}
