// Task Scheduler

// 1. Create tasks
const tasks = [
  { name: "Study", start: 9, end: 11, priority: "High" },
  { name: "Meeting", start: 10, end: 12, priority: "Medium" },
  { name: "Lunch", start: 12, end: 13, priority: "Low" },
  { name: "Project", start: 11, end: 14, priority: "High" },
  { name: "Exercise", start: 15, end: 16, priority: "Low" },
];

// 2. Sort tasks by start time
function sortTasks(tasks) {
  return [...tasks].sort((a, b) => a.start - b.start);
}

// 3. Group tasks by priority
function groupByPriority(tasks) {
  const groups = new Map();

  for (const task of tasks) {
    if (!groups.has(task.priority)) {
      groups.set(task.priority, []);
    }

    groups.get(task.priority).push(task);
  }

  return groups;
}

// 4. Find overlapping tasks
function findOverlaps(tasks) {
  const sorted = sortTasks(tasks);
  const overlaps = [];

  for (let i = 0; i < sorted.length - 1; i++) {
    if (sorted[i + 1].start < sorted[i].end) {
      overlaps.push([sorted[i].name, sorted[i + 1].name]);
    }
  }

  return overlaps;
}

// Run the functions

console.log("Original Tasks:");
console.table(tasks);

console.log("Sorted Tasks:");
console.table(sortTasks(tasks));

console.log("Tasks by Priority:");

const grouped = groupByPriority(tasks);

for (const [priority, taskList] of grouped) {
  console.log(priority, taskList);
}

console.log("Overlapping Tasks:");
console.log(findOverlaps(tasks));

// Complexity
//
// Sorting:       O(n log n) time, O(n) space
// Grouping:      O(n) time,       O(n) space
// Overlapping:   O(n log n) time, O(n) space
//
// n = number of tasks
