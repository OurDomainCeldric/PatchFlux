"""Focused tests for public production monitoring."""

import io
import json
import unittest
from contextlib import redirect_stderr, redirect_stdout
from unittest.mock import patch
from urllib.error import URLError

import check_production as monitor


class ProductionCheckTests(unittest.TestCase):
    def test_degraded_health_is_failure(self) -> None:
        with self.assertRaises(ValueError):
            monitor._health(json.dumps({"status": "degraded", "storage": True}).encode())

    def test_valid_health_and_endpoint_shapes(self) -> None:
        monitor._health(b'{"status":"ok","storage":true}')
        monitor._items(b'{"items":[]}')
        monitor._sources(b'{"sources":[{"sourceId":"msrc","state":"not_modified"}]}')
        monitor._rss(b"<rss><channel /></rss>")

    def test_invalid_shapes_fail(self) -> None:
        with self.assertRaises(TypeError):
            monitor._items(b'{"items":null}')
        with self.assertRaises(ValueError):
            monitor._sources(b'{"sources":[]}')
        with self.assertRaises(ValueError):
            monitor._rss(b"<html />")

    @patch.object(monitor.time, "sleep")
    @patch.object(monitor, "urlopen", side_effect=URLError("unavailable"))
    def test_transport_errors_are_retried_and_reported(self, fetch, sleep) -> None:
        output = io.StringIO()
        with redirect_stderr(output):
            self.assertFalse(monitor.check("/api/health", monitor._health))
        self.assertEqual(fetch.call_count, 3)
        self.assertEqual(sleep.call_count, 2)
        self.assertIn("FAIL /api/health", output.getvalue())

    @patch.object(monitor, "urlopen")
    def test_successful_response_is_checked(self, fetch) -> None:
        fetch.return_value.__enter__.return_value.read.return_value = b'{"status":"ok","storage":true}'
        with redirect_stdout(io.StringIO()):
            self.assertTrue(monitor.check("/api/health", monitor._health))

    @patch.object(monitor.time, "sleep")
    @patch.object(monitor, "urlopen")
    def test_degraded_response_is_retried(self, fetch, sleep) -> None:
        fetch.return_value.__enter__.return_value.read.side_effect = [
            b'{"status":"degraded","storage":true}',
            b'{"status":"ok","storage":true}',
        ]
        with redirect_stdout(io.StringIO()):
            self.assertTrue(monitor.check("/api/health", monitor._health))
        self.assertEqual(fetch.call_count, 2)
        self.assertEqual(sleep.call_count, 1)

    @patch.object(monitor.time, "sleep")
    @patch.object(monitor, "urlopen")
    def test_oversized_response_fails(self, fetch, sleep) -> None:
        fetch.return_value.__enter__.return_value.read.return_value = b"x" * (monitor.MAX_RESPONSE_BYTES + 1)
        with redirect_stderr(io.StringIO()):
            self.assertFalse(monitor.check("/api/health", monitor._health))
        self.assertEqual(sleep.call_count, 2)


if __name__ == "__main__":
    unittest.main()
