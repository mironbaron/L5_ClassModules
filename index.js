import { UrgentTask } from './UrgentTask.js';

const tasks = [
  new UrgentTask('Сдать лабу по JS', 10, false, true),
  new UrgentTask('Починить баг', 5, true, false),
];

tasks.forEach((task) => task.show());
