-- PostgreSQL + PostGIS schema for the production version (not used by the prototype, not yet run).
CREATE EXTENSION IF NOT EXISTS postgis;
CREATE TABLE district (name text PRIMARY KEY, boundary geometry(MultiPolygon,4326));
CREATE TABLE destination (
  id text PRIMARY KEY, name text NOT NULL, district text NOT NULL REFERENCES district(name),
  location geography(Point,4326) NOT NULL, categories text[] NOT NULL, intro text,
  details jsonb NOT NULL DEFAULT '{}', source_urls text[] NOT NULL DEFAULT '{}',
  verification text NOT NULL DEFAULT 'unverified' CHECK (verification IN ('unverified','partial','verified')),
  last_verified date, verified_by text);
CREATE TABLE trek (destination_id text PRIMARY KEY REFERENCES destination(id),
  distance_km numeric, elevation_m int, difficulty text, daily_capacity int, capacity_source text,
  trail geography(LineString,4326));
CREATE TABLE media (id serial PRIMARY KEY, destination_id text REFERENCES destination(id), url text NOT NULL, credit text NOT NULL, licence text NOT NULL);
CREATE INDEX ON destination USING gist (location);
-- Nearby: SELECT b.name FROM destination a JOIN destination b ON ST_DWithin(a.location,b.location,50000) AND a.id<>b.id WHERE a.id='hampi';
