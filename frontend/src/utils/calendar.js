/**
 * Batch rules: 3 batches per month.
 * - First batch starts on the 1st.
 * - Each batch = 7 class days (Day 1..7, Topic 1..7), no classes on Sundays.
 * - Two weekdays gap between batches (excluding Sundays).
 */

const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function getDayOfWeek(year, month, day) {
  return new Date(year, month - 1, day).getDay();
}

function isSunday(year, month, day) {
  return getDayOfWeek(year, month, day) === 0;
}

function daysInMonth(year, month) {
  return new Date(year, month, 0).getDate();
}

/**
 * Get the list of selectable slot dates for a month (3 batches, 7 days each, no Sun, 2-weekday gap between batches).
 */
export function getSelectableSlotsForMonth(year, month) {
  const slots = [];
  const totalDays = daysInMonth(year, month);

  function addBatch(startDay) {
    let classDay = 1;
    for (let d = startDay; d <= totalDays && classDay <= 7; d++) {
      if (isSunday(year, month, d)) continue;
      slots.push({
        date: `${year}-${String(month).padStart(2, '0')}-${String(d).padStart(2, '0')}`,
        dayOfMonth: d,
        dayNumber: classDay,
        topicNumber: classDay,
      });
      classDay++;
    }
    return classDay > 7;
  }

  function nextBatchStart(year, month, afterDay) {
    const total = daysInMonth(year, month);
    let d = afterDay + 1;
    let gapCount = 0;
    while (d <= total) {
      if (isSunday(year, month, d)) { d++; continue; }
      gapCount++;
      if (gapCount === 2) {
        d++;
        while (d <= total && isSunday(year, month, d)) d++;
        return d;
      }
      d++;
    }
    return total + 1;
  }

  let batchStart = 1;
  addBatch(batchStart);
  let lastDayOfBatch = slots.length ? slots[slots.length - 1].dayOfMonth : 0;
  batchStart = nextBatchStart(year, month, lastDayOfBatch);
  if (batchStart <= totalDays) addBatch(batchStart);
  lastDayOfBatch = slots.length ? slots[slots.length - 1].dayOfMonth : 0;
  batchStart = nextBatchStart(year, month, lastDayOfBatch);
  if (batchStart <= totalDays) addBatch(batchStart);
  return slots;
}

/**
 * Build calendar grid for a month: array of weeks, each week array of { dayOfMonth, type: 'selectable'|'selected'|'none', slot? }.
 */
export function getCalendarGrid(year, month, selectableSlots, selectedSlots) {
  const firstDay = getDayOfWeek(year, month, 1);
  const totalDays = daysInMonth(year, month);
  const selectableByDate = {};
  selectableSlots.forEach((s) => {
    selectableByDate[s.date] = s;
  });
  const selectedByDate = {};
  (selectedSlots || []).forEach((s) => {
    selectedByDate[s.date] = s;
  });

  const weeks = [];
  let week = Array(7).fill(null).map(() => ({ dayOfMonth: null, type: 'empty', slot: null }));
  let weekIndex = 0;

  for (let i = 0; i < firstDay; i++) {
    week[i] = { dayOfMonth: null, type: 'empty', slot: null };
  }

  for (let d = 1; d <= totalDays; d++) {
    const date = `${year}-${String(month).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const slot = selectableByDate[date];
    const selected = selectedByDate[date];
    const type = selected ? 'selected' : slot ? 'selectable' : 'none';
    const dayIndex = (firstDay + d - 1) % 7;
    week[dayIndex] = {
      dayOfMonth: d,
      date,
      type,
      slot: selected || slot || null,
      isSunday: isSunday(year, month, d),
    };
    if (dayIndex === 6 || d === totalDays) {
      weeks.push([...week]);
      week = Array(7).fill(null).map(() => ({ dayOfMonth: null, type: 'empty', slot: null }));
    }
  }

  if (week.some((c) => c.dayOfMonth != null)) {
    weeks.push(week);
  }

  return weeks;
}

export function getMonthName(month) {
  const names = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  return names[month - 1];
}

export { DAY_NAMES };
