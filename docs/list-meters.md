# List Meters

Retreive a paginated list of meters.

**Method**: `GET`
**Path**: `/v1/meters/`
**Base URL**: `https://api.polar.sh` (Production) | `https://sandbox-api.polar.sh` (Sandbox)
**Scopes**: `meters:read`, `meters:write`
**Auth**: Bearer Token (Header: `Authorization`)

## Request Parameters

### Query Parameters

| Parameter         | Type            | Default | Description                                                                          |
| :---------------- | :-------------- | :------ | :----------------------------------------------------------------------------------- |
| `organization_id` | `string` (UUID) | -       | Filter by organization ID.                                                           |
| `query`           | `string`        | -       | Filter by name.                                                                      |
| `is_archived`     | `boolean`       | -       | Filter on archived meters.                                                           |
| `page`            | `integer`       | `1`     | Page number.                                                                         |
| `limit`           | `integer`       | `10`    | Size of page (max 100).                                                              |
| `sorting`         | `string[]`      | `name`  | Sort criteria: `created_at`, `-created_at`, `name`, `-name`.                         |
| `metadata`        | `object`        | -       | Filter by metadata key-value pairs (deepObject style, e.g., `?metadata[key]=value`). |

## Response

**Status**: `200 OK`

```typescript
interface ListResourceMeter {
  items: Meter[];
  pagination: {
    total_count: number;
    max_page: number;
  };
}

interface Meter {
  id: string; // uuid4
  name: string;
  organization_id: string; // uuid4
  metadata: Record<string, string | number | boolean>;
  created_at: string; // date-time
  modified_at: string | null; // date-time
  archived_at: string | null; // date-time

  // Logic used to calculate the meter
  filter: Filter;
  aggregation: CountAggregation | PropertyAggregation | UniqueAggregation;
}

// --- Sub-types ---

interface Filter {
  conjunction: "and" | "or";
  clauses: (FilterClause | Filter)[]; // Recursive structure
}

interface FilterClause {
  property: string;
  operator: "eq" | "ne" | "gt" | "gte" | "lt" | "lte" | "like" | "not_like";
  value: string | number | boolean;
}

interface CountAggregation {
  func: "count";
}

interface PropertyAggregation {
  func: "sum" | "max" | "min" | "avg";
  property: string;
}

interface UniqueAggregation {
  func: "unique";
  property: string;
}
```

## example

```ts
import { Polar } from "@polar-sh/sdk";

const polar = new Polar({
  accessToken: process.env["POLAR_ACCESS_TOKEN"] ?? "",
});

async function run() {
  const result = await polar.meters.quantities({
    id: "<value>",
    startTimestamp: new Date("2025-11-25T04:37:16.823Z"),
    endTimestamp: new Date("2025-11-26T17:06:00.727Z"),
    interval: "day",
  });

  console.log(result);
}

run();
```
