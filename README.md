# Task Tracker CLI

A simple command-line task tracker built with Python. Add, complete, and list your tasks from the terminal.

## Usage

```bash
python task_tracker.py add "Buy groceries"
python task_tracker.py add "Finish homework" --priority high
python task_tracker.py list
python task_tracker.py done 1
python task_tracker.py remove 1
```

## Project Structure

```
.
├── task_tracker.py    # Main CLI entry point
├── tasks.py           # Task model and storage logic
├── test_tasks.py      # Tests
└── README.md
```

## Getting Started

No external dependencies required — uses only the Python standard library.

```bash
python task_tracker.py list
```
