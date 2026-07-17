#!/bin/sh
# Creates one database per service (db-per-service boundary) on first boot.
set -e
psql -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" <<SQL
CREATE DATABASE authdb OWNER $POSTGRES_USER;
CREATE DATABASE coredb OWNER $POSTGRES_USER;
SQL
