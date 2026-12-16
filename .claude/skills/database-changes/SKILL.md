---
name: database-changes
description: "Use before adding a table, a column, an index or a migration: reuse what exists, new migration files only, local database only, no destructive change without asking."
---

# Database changes

Applies once this repo has a backend. Until then it is a reference.

Keep the schema small. Fewer tables, fewer columns, fewer indexes. A new table is the last choice. The local database is yours to change. What reaches a hosted database is a migration file, and only the owner applies it (see `guardrails` and `owners.md`).

## Step 1. Find what already exists

1. List the tables the code already reads and writes, and read the newest migration files (read only).
2. Read the mapper and the types for the feature. They show which columns are used.
3. Check whether another feature already holds this fact. One fact lives in one table.

**Check:** you can name the closest existing table and say why it does or does not fit.

## Step 2. Fit it into what exists

Go down the list and stop at the first that works:

1. An existing column as it is.
2. A new row of an existing table (a `kind` or `status` column, not a new table).
3. A nullable column on an existing table, if it has the same lifecycle and is read with it.
4. A small JSON column for sparse optional data that is read with the row and never filtered, sorted or joined on. If you filter on it, it is a column.
5. A new table, only when it has its own identity, many rows per parent, and is queried on its own.

## Step 3. Write the migration

1. A migration is a **new file**. Never edit, reorder or delete one that is merged. Fix a mistake with another new migration.
2. Name it for what it does. Put a rollback note at the top: how to undo it, or why it cannot be undone.
3. Apply it to the local database from an empty start, and run the tests on the result.
4. Add a limit for every free-text column and every list (a length check or a column size). Paper titles, abstracts and answers are not unbounded.
5. Index every foreign key column. Add other indexes only for a real query: match the filter columns, then the sort.
6. Put rules in the database as named constraints: unique (one registration per person per event), not null, check. Do not rely on code alone.

## Rules

- **Local database only.** Never run a migration against a hosted database. Nobody but the owner applies one.
- **Destructive migration is ask-first.** Dropping a column or table, a type change that can lose data, a data rewrite, a delete. Stop and ask the owner, and say which rows it touches.
- **Additive first.** Add a nullable column or a column with a default. Avoid a rename or a drop in the same release.
- **No real data in migrations or seeds.** No names, emails, papers or reviews. Seed data is synthetic and lives in a seed script, not in a migration.
- **Personal data tables** need a retention period and an erase path before the migration merges (see `backend-and-data`).

## In the pull request

Add this to the description:

```
Database change
What we need to store:
Existing tables I checked, and why each does not fit:
Smallest change that works (column / row kind / JSON / new table):
Does it touch existing rows? Which:
Rollback note:
Who reads it, who writes it (role):
Personal data? How long we keep it, how it is erased:
Can it ship without a change? What do we lose:
```

## What to report, not fix

Tell the owner when you see: a new table that duplicates an existing one, a table with two meanings, a JSON column that is filtered on, a query on an unindexed column of a big table, an unused index, two features writing the same fact.

## See also

- `owners.md`: who approves and applies
- `guardrails`: the local database is yours, hosted ones are not
- `backend-and-data`: query shape and personal data
- `testing`: test the migration from an empty database
- `pull-request`: the request goes in the PR text
