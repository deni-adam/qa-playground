# Bookly – Database Design

Status: Proposed design. Catalog schema is the initial implementation target; remaining modules are provisional.

## 1. Purpose and scope

Support the MVP of a physical-book e-commerce application and an isolated testing playground. The MVP supports multiple authors and categories, EUR prices, percentage discounts, guest and registered checkout, simulated card payments and cash on delivery, and session-specific bugs and test data. Reviews, multiple currencies, editions and real payments are out of scope.

## 2. Technology and design principles

- PostgreSQL in Docker for local development; Supabase is the planned production database host.
- Drizzle ORM and Drizzle Kit for schema management and migrations.
- Server-side repositories separate data access from business logic. Use standard PostgreSQL features where practical to reduce hosting-provider dependency.
- Shared read-only catalog; mutable customer and shopping data isolated by testing session.
- UUID primary keys for main entities; composite keys for junction tables.
- English plural snake_case table names; exact decimal monetary values; UTC-aware timestamps.

## 3. Entity relationship diagram

```mermaid
erDiagram
    BOOKS ||--o{ BOOK_AUTHORS : has
    AUTHORS ||--o{ BOOK_AUTHORS : writes
    BOOKS ||--o{ BOOK_CATEGORIES : has
    CATEGORIES ||--o{ BOOK_CATEGORIES : contains
    TESTING_SESSIONS ||--o{ CUSTOMERS : isolates
    TESTING_SESSIONS ||--o{ CARTS : isolates
    TESTING_SESSIONS ||--o{ ORDERS : isolates
    TESTING_SESSIONS ||--o{ SESSION_INVENTORY : owns
    TESTING_SESSIONS ||--o{ SESSION_BUGS : configures
    CUSTOMERS ||--o{ ADDRESSES : has
    CUSTOMERS o|--o{ CARTS : owns
    CUSTOMERS o|--o{ ORDERS : places
    CARTS ||--o{ CART_ITEMS : contains
    BOOKS ||--o{ CART_ITEMS : references
    ORDERS ||--|{ ORDER_ITEMS : contains
    BOOKS ||--o{ ORDER_ITEMS : references
    ORDERS ||--o{ PAYMENTS : has
    BOOKS ||--o{ SESSION_INVENTORY : overrides
```

## 4. Catalog schema (initial implementation target)

PK = primary key; FK = foreign key; UQ = unique; NN = not null. Fields are required unless explicitly marked nullable.

### books

| Column | PostgreSQL type | Constraints / purpose |
|---|---|---|
| id | uuid | PK |
| title | varchar(255) | NN |
| slug | varchar(255) | NN, UQ |
| description | text | Nullable |
| isbn | varchar(13) | Nullable, UQ; normalize and validate ISBN |
| price | numeric(10,2) | NN, >= 0; EUR |
| discount_percent | integer | NN, default 0, 0–100 |
| default_stock | integer | NN, default 0, >= 0 |
| cover_url | text | NN |
| language | varchar(10) | Nullable |
| page_count | integer | Nullable, > 0 |
| publication_date | date | Nullable |
| is_bestseller | boolean | NN, default false |
| is_active | boolean | NN, default true |
| created_at | timestamptz | NN, default now() |
| updated_at | timestamptz | NN, default now(); maintained on update |

### authors

| Column | Type | Constraints |
|---|---|---|
| id | uuid | PK |
| name | varchar(255) | NN; not unique |

### categories

| Column | Type | Constraints |
|---|---|---|
| id | uuid | PK |
| name | varchar(100) | NN, UQ |
| slug | varchar(100) | NN, UQ |
| description | text | Nullable |
| image_url | text | Nullable |

### book_authors

| Column | Type | Constraints |
|---|---|---|
| book_id | uuid | FK → books.id |
| author_id | uuid | FK → authors.id |

Composite PK (book_id, author_id).

### book_categories

| Column | Type | Constraints |
|---|---|---|
| book_id | uuid | FK → books.id |
| category_id | uuid | FK → categories.id |

Composite PK (book_id, category_id).

```mermaid
erDiagram
    BOOKS {
        uuid id PK
        varchar title
        varchar slug UK
        text description
        varchar isbn UK
        numeric price
        int discount_percent
        int default_stock
        text cover_url
        varchar language
        int page_count
        date publication_date
        boolean is_bestseller
        boolean is_active
        timestamptz created_at
        timestamptz updated_at
    }
    AUTHORS {
        uuid id PK
        varchar name
    }
    CATEGORIES {
        uuid id PK
        varchar name UK
        varchar slug UK
        text description
        text image_url
    }
    BOOK_AUTHORS {
        uuid book_id PK, FK
        uuid author_id PK, FK
    }
    BOOK_CATEGORIES {
        uuid book_id PK, FK
        uuid category_id PK, FK
    }
    BOOKS ||--o{ BOOK_AUTHORS : has
    AUTHORS ||--o{ BOOK_AUTHORS : writes
    BOOKS ||--o{ BOOK_CATEGORIES : has
    CATEGORIES ||--o{ BOOK_CATEGORIES : contains
```

Published books must have at least one author and category; enforce this in application logic. Calculate discounted price from price and discount, with consistent decimal rounding. Derive sale and availability flags rather than storing duplicates. Seed the initial three books (Atomic Habits, The 7 Habits of Highly Effective People, The Art of Thinking Clearly) and their authors and categories.

## 5. Future modules (provisional schema)

The following fields are a planning baseline, not a migration specification. UUID identifiers and foreign keys, numeric(10,2) monetary fields, integer quantities, and timestamptz timestamps are proposed throughout.

| Table | Proposed fields and keys |
|---|---|
| customers | id PK, session_id FK, email, password_hash, first_name, last_name, created_at, updated_at; UQ(session_id, email) |
| addresses | id PK, customer_id FK, first_name, last_name, street, city, postal_code, country, phone (nullable), is_default |
| carts | id PK, session_id FK, customer_id FK (nullable), status, created_at, updated_at |
| cart_items | id PK, cart_id FK, book_id FK, quantity, created_at; UQ(cart_id, book_id) |
| orders | id PK, session_id FK, customer_id FK (nullable), order_number UQ, status, email, first_name, last_name, phone (nullable), shipping_address JSONB, delivery_method, delivery_price, subtotal, total_price, currency, created_at, updated_at |
| order_items | id PK, order_id FK, book_id FK, book_title, quantity, unit_price, discount_percent, final_unit_price, total_price |
| payments | id PK, order_id FK, method, status, amount, failure_reason (nullable), created_at, updated_at |
| testing_sessions | id PK, created_at, last_activity_at, expires_at |
| session_inventory | session_id FK, book_id FK, stock_quantity, updated_at; composite PK(session_id, book_id) |
| session_bugs | session_id FK, bug_id, enabled_at; composite PK(session_id, bug_id) |

### Business rules

- Customer emails are normalized and unique within a testing session. Never store plaintext passwords. Guest checkout does not require a customer record.
- One active guest cart per session and one active cart per customer; enforce with partial unique indexes. Cart statuses: active, merged, converted. Quantities must be positive. Cart prices come from the current catalog.
- On login, merge quantities up to available stock, omit sold-out books, notify the customer of changes and empty the merged guest cart. Logout starts a fresh guest cart.
- Orders retain snapshots of contact, shipping address, book title, price and discount. Proposed order statuses: pending, confirmed, cancelled, completed. Delivery: standard or express.
- Payments support card and cash_on_delivery, with pending, succeeded and failed statuses. Multiple attempts are allowed, but successful checkout must not decrement stock twice. Never store card numbers or CVV.
- Monetary values and stock cannot be negative; quantities must be positive. Validate allowed statuses and methods. Exact checkout transitions, totals and payment idempotency rules require implementation-time review.

## 6. Testing session isolation

A testing session is independent of shop authentication. The server resolves an opaque, secure session cookie and scopes every mutable-data operation to that session. Never trust a client-supplied session identifier without verification.

Customers, carts and orders carry session_id. Child rows inherit ownership through their parent. Enforce same-session customer references in carts and orders using composite foreign keys (session_id, customer_id) referencing a unique pair in customers, in addition to server-side authorization. Scope child queries through the owning parent.

Catalog records are shared and read-only to testers. session_inventory uses sparse overrides: if no row exists, use books.default_stock. Create or update the override on a confirmed purchase. Stock is not reserved by cart additions. Revalidate at checkout; failed card payments do not decrement stock. Handle concurrent initial override creation and stock decrement atomically within a transaction; prevent negative stock and duplicate purchase effects.

Bug definitions live in a static application registry. A session_bugs row enables a bug for that session; deleting it disables the bug. Validate bug IDs against the registry. Default mode has no enabled bugs.

## 7. Reset and lifecycle

| Operation | Session shopping/customer data | Session inventory overrides | Enabled bugs | Shared catalog |
|---|---|---|---|---|
| Reset Bugs | Keep | Keep | Delete | Keep |
| Reset Data | Delete | Delete | Keep | Keep |
| Reset All | Delete | Delete | Delete | Keep |

Reset operations retain the current session, run transactionally and affect only its data. Reset Data and Reset All invalidate customer authentication state. Delete orders before customers where required by foreign keys. Expired sessions and their dependent data are removed by a cleanup process; expiry duration and cleanup scheduling are not yet decided.

## 8. Referential integrity and indexes

- Cascade deletion from carts to cart_items, orders to order_items and payments, customers to addresses and carts, and catalog entities to their junction rows.
- Restrict deletion of books referenced by order_items or cart_items; deactivate books instead. Session inventory may cascade on book deletion.
- Restrict deletion of customers referenced by orders. Session cleanup explicitly deletes dependent orders before customers in a transaction; remaining session-owned rows may cascade.
- Primary keys and unique constraints already create indexes. Do not duplicate them. Add reverse junction indexes on author_id and category_id, and indexes on frequently queried foreign keys and session expiry as needed.
- Enforce one active guest cart per session and one active customer cart per session/customer using partial unique indexes.

## 9. Data access and deployment

React UI → Server Functions / REST API → Business Logic → Repository → Drizzle ORM → PostgreSQL.

Keep database credentials server-side. Configure DATABASE_URL per environment; commit only an example configuration, not secrets. Use versioned migrations and repeatable seed data. Keep local development data separate from production data. The existing getBooks() server function will delegate catalog retrieval to a repository rather than embed database queries. Avoid unnecessary generic repository abstractions.

## 10. Open decisions

- Authentication implementation and session-cookie lifecycle.
- Session expiry duration, cleanup scheduling and reset/concurrent-request coordination.
- Exact order/payment state transitions, cash-on-delivery stock timing and idempotency.
- Final address snapshot structure and monetary rounding policy.
- Production hosting configuration, database version compatibility and security controls.
- Review provisional schemas and indexes when implementing each module.

## 11. Implementation status

This document is a design baseline, not an implemented or validated schema. Implement the catalog first after setting up local PostgreSQL and Drizzle. Subsequent modules are refined incrementally. Detailed implementation tasks and test scenarios are maintained separately in Jira and test documentation.
