export class Task {
  constructor(title = '', priority = 1, isCompleted = false) {
    this._title = title;
    this._priority = priority;
    this._isCompleted = isCompleted;
  }

  get title() {
    return this._title;
  }

  set title(value) {
    this._title = String(value);
  }

  get priority() {
    return this._priority;
  }

  set priority(value) {
    this._priority = Number(value);
  }

  get isCompleted() {
    return this._isCompleted;
  }

  set isCompleted(value) {
    this._isCompleted = Boolean(value);
  }

  #markAsCompleted() {
    this._isCompleted = true;
  }

  show() {
    console.log({
      title: this._title,
      priority: this._priority,
      isCompleted: this._isCompleted,
    });
  }

  delete() {
    Object.keys(this).forEach((key) => delete this[key]);
    Object.setPrototypeOf(this, null);
  }

  copy() {
    return this;
  }

  static clone(task) {
    return new Task(task.title, task.priority, task.isCompleted);
  }
}
