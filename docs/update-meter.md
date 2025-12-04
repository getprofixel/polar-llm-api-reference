# Update Meter

Update a meter.

**Method**: `PATCH`
**Path**: `/v1/meters/{id}`
**Base URL**: `https://api.polar.sh` (Production) | `https://sandbox-api.polar.sh` (Sandbox)
**Scopes**: `meters:write`
**Auth**: Bearer Token (Header: `Authorization`)

## Request Parameters

### Path Parameters

| Parameter | Type            | Required | Description   |
| :-------- | :-------------- | :------- | :------------ |
| `id`      | `string` (UUID) | Yes      | The meter ID. |

### Body Parameters

| Parameter     | Type      | Description                                                                                                      |
| :------------ | :-------- | :--------------------------------------------------------------------------------------------------------------- |
| `name`        | `string`  | The name of the meter.                                                                                           |
| `metadata`    | `object`  | Key-value pairs. Max 50 pairs. Keys: string (max 40 chars). Values: string (max 500 chars), int, float, or bool. |
| `filter`      | `object`  | The filter to apply on events.                                                                                   |
| `aggregation` | `object`  | The aggregation logic to calculate the meter.                                                                    |
| `is_archived` | `boolean` | Whether the meter is archived.                                                                                   |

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

// --- Request/Response Sub-types ---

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
  const result = await polar.meters.update({
    id: "<value>",
    meterUpdate: {},
  });

  console.log(result);
}

run();
```
