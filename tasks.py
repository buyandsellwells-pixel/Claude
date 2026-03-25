"""Task model and JSON file storage."""

import json
import os
from dataclasses import dataclass, asdict
from typing import Optional

TASKS_FILE = os.path.join(os.path.dirname(__file__), "tasks.json")


@dataclass
class Task:
    id: int
    title: str
    done: bool = False
    priority: str = "normal"


def load_tasks() -> list[Task]:
    if not os.path.exists(TASKS_FILE):
        return []
    with open(TASKS_FILE, "r") as f:
        return [Task(**item) for item in json.load(f)]


def save_tasks(tasks: list[Task]) -> None:
    with open(TASKS_FILE, "w") as f:
        json.dump([asdict(t) for t in tasks], f, indent=2)


def next_id(tasks: list[Task]) -> int:
    return max((t.id for t in tasks), default=0) + 1


def add_task(title: str, priority: str = "normal") -> Task:
    tasks = load_tasks()
    task = Task(id=next_id(tasks), title=title, priority=priority)
    tasks.append(task)
    save_tasks(tasks)
    return task


def complete_task(task_id: int) -> Optional[Task]:
    tasks = load_tasks()
    for task in tasks:
        if task.id == task_id:
            task.done = True
            save_tasks(tasks)
            return task
    return None


def remove_task(task_id: int) -> bool:
    tasks = load_tasks()
    filtered = [t for t in tasks if t.id != task_id]
    if len(filtered) == len(tasks):
        return False
    save_tasks(filtered)
    return True
