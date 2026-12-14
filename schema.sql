-- FarmWorkers.eu D1 Database Schema
-- Run with: wrangler d1 execute farmworkers-db --file=schema.sql

-- Exhibitors (Employers from Western Europe)
CREATE TABLE IF NOT EXISTS exhibitors (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    company_name TEXT NOT NULL,
    cui TEXT NOT NULL,                    -- EU VAT number
    contact_name TEXT NOT NULL,
    contact_role TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT NOT NULL,
    country TEXT NOT NULL,                -- DE, NL, BE, DK, AT, OTHER
    activities TEXT NOT NULL,             -- Comma-separated list
    workers_needed TEXT NOT NULL,         -- Free text description
    package TEXT NOT NULL,                -- standard_pilot, premium, partner
    message TEXT DEFAULT '',
    gdpr INTEGER NOT NULL DEFAULT 1,
    status TEXT DEFAULT 'pending',        -- pending, confirmed, paid, cancelled
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_exhibitors_email ON exhibitors(email);
CREATE INDEX IF NOT EXISTS idx_exhibitors_status ON exhibitors(status);
CREATE INDEX IF NOT EXISTS idx_exhibitors_country ON exhibitors(country);

-- Job Seekers (Romanian agricultural workers)
CREATE TABLE IF NOT EXISTS jobseekers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT NOT NULL,
    locality TEXT NOT NULL,               -- City/village in Romania
    experience_years INTEGER NOT NULL DEFAULT 0,
    previous_roles TEXT NOT NULL,         -- Free text
    availability TEXT NOT NULL,           -- seasonal_3_6, seasonal_6_9, permanent, daily
    license_categories TEXT DEFAULT '',   -- Comma-separated: B, C, CE, tractor, combine, anhesh, pesticide, forklift
    languages TEXT DEFAULT '',            -- Comma-separated: ro, de, en, nl, da, fr
    preferences TEXT DEFAULT '',          -- Free text
    gdpr INTEGER NOT NULL DEFAULT 1,
    status TEXT DEFAULT 'registered',     -- registered, pre_screened, interviewed, placed, declined
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_jobseekers_email ON jobseekers(email);
CREATE INDEX IF NOT EXISTS idx_jobseekers_phone ON jobseekers(phone);
CREATE INDEX IF NOT EXISTS idx_jobseekers_locality ON jobseekers(locality);
CREATE INDEX IF NOT EXISTS idx_jobseekers_availability ON jobseekers(availability);
CREATE INDEX IF NOT EXISTS idx_jobseekers_status ON jobseekers(status);

-- Contact messages
CREATE TABLE IF NOT EXISTS contacts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    subject TEXT NOT NULL,
    message TEXT NOT NULL,
    status TEXT DEFAULT 'new',            -- new, read, replied, closed
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_contacts_status ON contacts(status);
CREATE INDEX IF NOT EXISTS idx_contacts_email ON contacts(email);

-- Event registrations (linking jobseekers to exhibitors for speed interviews)
CREATE TABLE IF NOT EXISTS event_registrations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    jobseeker_id INTEGER NOT NULL,
    exhibitor_id INTEGER NOT NULL,
    interview_slot TEXT,                  -- ISO datetime string
    status TEXT DEFAULT 'requested',      -- requested, confirmed, completed, cancelled
    notes TEXT DEFAULT '',
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (jobseeker_id) REFERENCES jobseekers(id),
    FOREIGN KEY (exhibitor_id) REFERENCES exhibitors(id)
);

CREATE INDEX IF NOT EXISTS idx_event_reg_jobseeker ON event_registrations(jobseeker_id);
CREATE INDEX IF NOT EXISTS idx_event_reg_exhibitor ON event_registrations(exhibitor_id);
CREATE INDEX IF NOT EXISTS idx_event_reg_slot ON event_registrations(interview_slot);