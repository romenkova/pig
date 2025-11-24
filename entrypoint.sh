#!/bin/sh
set -e

echo "Starting container..."

# Optional: Wait for the database to be ready
# Uncomment if you have a separate DB container
# echo "Waiting for database..."
# until nc -z $DB_HOST $DB_PORT; do
#   sleep 1
# done

# Run Drizzle migrations
echo "Running Drizzle db:push..."
pnpm db:push

# Execute the main command (e.g., node server.js)
exec "$@"
