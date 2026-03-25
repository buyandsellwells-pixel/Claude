"""Tests for the task tracker."""

import os
import tempfile
import unittest

import tasks


class TestTasks(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.NamedTemporaryFile(suffix=".json", delete=False)
        self.tmp.close()
        tasks.TASKS_FILE = self.tmp.name
        tasks.save_tasks([])

    def tearDown(self):
        os.unlink(self.tmp.name)

    def test_add_and_load(self):
        task = tasks.add_task("Test task")
        loaded = tasks.load_tasks()
        self.assertEqual(len(loaded), 1)
        self.assertEqual(loaded[0].title, "Test task")
        self.assertEqual(task.id, 1)

    def test_complete_task(self):
        tasks.add_task("Do something")
        result = tasks.complete_task(1)
        self.assertIsNotNone(result)
        self.assertTrue(result.done)

    def test_complete_missing_task(self):
        self.assertIsNone(tasks.complete_task(99))

    def test_remove_task(self):
        tasks.add_task("To remove")
        self.assertTrue(tasks.remove_task(1))
        self.assertEqual(len(tasks.load_tasks()), 0)

    def test_remove_missing_task(self):
        self.assertFalse(tasks.remove_task(99))

    def test_priority(self):
        task = tasks.add_task("Urgent", priority="high")
        self.assertEqual(task.priority, "high")

    def test_auto_increment_id(self):
        tasks.add_task("First")
        tasks.add_task("Second")
        loaded = tasks.load_tasks()
        self.assertEqual(loaded[0].id, 1)
        self.assertEqual(loaded[1].id, 2)


if __name__ == "__main__":
    unittest.main()
