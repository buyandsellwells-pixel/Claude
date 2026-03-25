"""CLI entry point for the task tracker."""

import argparse
import sys

from tasks import load_tasks, add_task, complete_task, remove_task


def cmd_add(args):
    task = add_task(args.title, priority=args.priority)
    print(f"Added task #{task.id}: {task.title} [{task.priority}]")


def cmd_list(args):
    tasks = load_tasks()
    if not tasks:
        print("No tasks yet. Add one with: python task_tracker.py add \"My task\"")
        return
    for t in tasks:
        status = "x" if t.done else " "
        pri = f" [{t.priority}]" if t.priority != "normal" else ""
        print(f"  [{status}] #{t.id} {t.title}{pri}")


def cmd_done(args):
    task = complete_task(args.id)
    if task:
        print(f"Completed task #{task.id}: {task.title}")
    else:
        print(f"Task #{args.id} not found.", file=sys.stderr)
        sys.exit(1)


def cmd_remove(args):
    if remove_task(args.id):
        print(f"Removed task #{args.id}")
    else:
        print(f"Task #{args.id} not found.", file=sys.stderr)
        sys.exit(1)


def main():
    parser = argparse.ArgumentParser(description="Simple task tracker")
    sub = parser.add_subparsers(dest="command")

    p_add = sub.add_parser("add", help="Add a new task")
    p_add.add_argument("title")
    p_add.add_argument("--priority", choices=["low", "normal", "high"], default="normal")
    p_add.set_defaults(func=cmd_add)

    p_list = sub.add_parser("list", help="List all tasks")
    p_list.set_defaults(func=cmd_list)

    p_done = sub.add_parser("done", help="Mark a task as complete")
    p_done.add_argument("id", type=int)
    p_done.set_defaults(func=cmd_done)

    p_rm = sub.add_parser("remove", help="Remove a task")
    p_rm.add_argument("id", type=int)
    p_rm.set_defaults(func=cmd_remove)

    args = parser.parse_args()
    if not args.command:
        parser.print_help()
        sys.exit(1)
    args.func(args)


if __name__ == "__main__":
    main()
