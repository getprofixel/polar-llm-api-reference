# Get Meter

Retrieves a specific meter by ID.

# Get Meter

> Get a meter by ID.

**Method**: `GET`
**Path**: `/v1/meters/{id}`
**Base URL**: `https://api.polar.sh` (Production) | `https://sandbox-api.polar.sh` (Sandbox)
**Scopes**: `meters:read`, `meters:write`
**Auth**: Bearer Token (Header: `Authorization`)

## Request Parameters

| Parameter | Type            | Location | Required | Description   |
| :-------- | :-------------- | :------- | :------- | :------------ |
| `id`      | `string` (UUID) | Path     | Yes      | The meter ID. |

## Response

**Status**: `200 OK`

```typescript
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

**Status**: `404 Not Found`

- Meter not found.

**Status**: `422 Unprocessable Entity`

- Validation Error.

## example

```ts
import { Polar } from "@polar-sh/sdk";

const polar = new Polar({
  accessToken: process.env["POLAR_ACCESS_TOKEN"] ?? "",
});

async function run() {
  const result = await polar.meters.get({
    id: "<value>",
  });

  console.log(result);
}

run();
```
