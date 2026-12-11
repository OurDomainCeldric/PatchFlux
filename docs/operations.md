# Production operations

## Checks and alerts

The `Monitor production` GitHub Actions workflow runs approximately every
15 minutes and can also be started manually. It checks the public health and
sources APIs, news and hot responses, and the RSS feed. A degraded health
response, invalid response, or transport failure fails the check after three
attempts. A failure attempts to open a GitHub issue; subsequent failures do
not open another matching bot issue while it remains open. The workflow fails
if issue creation is not permitted. Investigate and close the issue manually.
GitHub schedules may be delayed or disabled after repository inactivity, and
GitHub notification settings determine whether issue notifications are
delivered.

Azure also has an availability alert and a stale-ingest alert connected to an
action group. The existing stale-ingest rule checks for any successful ingest,
not every individual source. The public health check covers per-source health.
The existing resource-group budget has a forecast alert at 70%; a budget
notification is not a spending cap.

## Diagnosis

1. Check `https://www.patchflux.de/api/health` and
   `https://www.patchflux.de/api/sources`. Disabled sources are intentional;
   investigate source errors, stale successes, and inactive timers.
2. Check `https://www.patchflux.de/api/news?limit=1`,
   `https://www.patchflux.de/api/hot`, and
   `https://www.patchflux.de/api/feed.xml`. A successful HTTP status alone does
   not prove that the health response is healthy.
3. In Application Insights, inspect the affected timer's execution duration,
   failures, and `ingest.source` events. A `not_modified` result is a
   successful conditional fetch; it does not mean the timer is inactive.
4. Source locks expire after 15 minutes. A timer reporting `skipped_busy` has
   not fetched that source; verify the previous invocation before intervening.
5. Inspect the resource-group budget and Azure metrics before changing a plan
   or frequency. Investigate repeated AI rate limits and timer timeouts first.

The local equivalent of the public checks is:

```shell
python scripts/check_production.py
```

Timer registrations are synchronized by the Functions deployment workflow.
Infrastructure deployments are manual and require explicit confirmation in
GitHub Actions. Review an Azure what-if result against production first; a
successful template validation does not detect all drift. On December 11,
2026, what-if still proposed removing the Static Web App's
`deploymentAuthPolicy`; do not deploy until the effect on deployment-token
authentication has been resolved.
