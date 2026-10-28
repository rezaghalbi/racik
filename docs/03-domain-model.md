# 03 — Domain model

> Draft. Entities below are hypotheses until discovery confirms them.

## Context

Racik separates **what is stocked** (ingredients, in purchase units) from **what is sold** (menu items, in portions). The bridge between them is a recipe, and the bridge between purchase unit and recipe unit is a conversion with a yield factor.

## Entity overview

```mermaid
erDiagram
    INGREDIENT ||--o{ INGREDIENT_BATCH : "stocked as"
    INGREDIENT ||--o{ UNIT_CONVERSION : "converted by"
    MENU ||--|| RECIPE : "defined by"
    RECIPE ||--o{ RECIPE_ITEM : "contains"
    INGREDIENT ||--o{ RECIPE_ITEM : "consumed in"
    SALE ||--o{ SALE_ITEM : "contains"
    MENU ||--o{ SALE_ITEM : "sold as"
    INGREDIENT ||--o{ STOCK_MOVEMENT : "recorded in"

    INGREDIENT {
        uuid id PK
        string name
        string base_unit
        numeric current_avg_cost
        boolean is_perishable
    }
    INGREDIENT_BATCH {
        uuid id PK
        uuid ingredient_id FK
        numeric quantity_received
        numeric quantity_remaining
        numeric unit_cost
        date received_at
        date expires_at
    }
    UNIT_CONVERSION {
        uuid id PK
        uuid ingredient_id FK
        string from_unit
        string to_unit
        numeric factor
        numeric yield_percent
    }
    RECIPE {
        uuid id PK
        uuid menu_id FK
        numeric yield_portion
    }
    RECIPE_ITEM {
        uuid id PK
        uuid recipe_id FK
        uuid ingredient_id FK
        numeric quantity
        string unit
    }
    MENU {
        uuid id PK
        string name
        numeric selling_price
    }
    SALE {
        uuid id PK
        timestamptz sold_at
        numeric total_amount
        numeric total_cost
    }
    SALE_ITEM {
        uuid id PK
        uuid sale_id FK
        uuid menu_id FK
        int quantity
        numeric unit_price
        numeric unit_cost
    }
    STOCK_MOVEMENT {
        uuid id PK
        uuid ingredient_id FK
        string movement_type
        numeric quantity
        numeric unit_cost
        timestamptz occurred_at
    }
```

## The four hard problems

### 1. Unit conversion

Purchase unit ≠ recipe unit. Rice is bought per 25 kg sack and consumed in grams.
The conversion must account for **yield** (trim loss), not just arithmetic.

Open: is yield per ingredient, per recipe item, or both?

### 2. Recipe explosion

One sale of one portion must consume several ingredients with different units and batches.
Open: is consumption calculated at sale time (write-heavy) or by a scheduled job (eventually consistent)?
Trade-off must be recorded in an ADR.

### 3. Batch selection (FEFO)

First-expired-first-out, not first-in-first-out. Requires expiry-aware allocation and a wastage path when a batch expires.

### 4. Cost method

| Method | Accuracy | Complexity | Verdict |
|---|---|---|---|
| Moving weighted average | Medium | Low | **Chosen for MVP** |
| FIFO | High | High (batch-level ledger) | Reconsider after MVP |
| Standard cost | Low | Low | Not suitable for volatile prices |

## State transitions

```mermaid
stateDiagram-v2
    [*] --> Received
    Received --> Available
    Available --> Consumed : sale
    Available --> Expired : past expires_at
    Available --> Wasted : spoilage recorded
    Consumed --> [*]
    Expired --> [*]
    Wasted --> [*]
```

## Invariants

1. A stock movement is immutable. Corrections are new movements, never edits.
2. `quantity_remaining` never goes negative.
3. Sum of batch quantities equals ingredient stock.
4. Money and cost use decimal types with explicit scale.
