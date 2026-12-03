import { Task } from './Task.js';

export class UrgentTask extends Task {
  constructor(title = '', priority = 1, isCompleted = false, isUrgent = true) {
    super(title, priority, isCompleted);
    this._isUrgent = isUrgent;
  }

  get isUrgent() {
    return this._isUrgent;
  }

  set isUrgent(value) {
    this._isUrgent = Boolean(value);
  }

  show() {
    console.log({
      title: this._title,
      priority: this._priority,
      isCompleted: this._isCompleted,
      isUrgent: this._isUrgent,
    });
  }

  delete() {
    super.delete();
  }

  copy() {
    return this;
  }

  static clone(task) {
    return new UrgentTask(
      task.title,
      task.priority,
      task.isCompleted,
      task.isUrgent
    );
  }
}
