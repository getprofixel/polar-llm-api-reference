# Get Customer State by External ID

> Get a customer's state (grants, active subscriptions) by external ID.

**Method**: `GET`
**Path**: `/v1/customers/external/{external_id}/state`
**Base URL**: `https://api.polar.sh` (Production) | `https://sandbox-api.polar.sh` (Sandbox)
**Scopes**: `customers:read`, `customers:write`
**Auth**: Bearer Token (Header: `Authorization`)

## Request Parameters

| Parameter     | Type     | Location | Required | Description                 |
| :------------ | :------- | :------- | :------- | :-------------------------- |
| `external_id` | `string` | Path     | Yes      | The customer's external ID. |

## Response

**Status**: `200 OK`

```typescript
interface CustomerState {
  /** The customer object */
  customer: Customer;
  /** List of active grants for the customer */
  grants: CustomerGrant[];
}

interface CustomerGrant {
  id: string; // uuid4
  created_at: string; // date-time
  modified_at: string | null; // date-time
  is_granted: boolean;
  is_revoked: boolean;
  customer_id: string; // uuid4
  benefit_id: string; // uuid4
  subscription_id: string | null; // uuid4
  order_id: string | null; // uuid4
  properties: Record<string, string | number | boolean>;
}

interface Customer {
  id: string; // uuid4
  external_id: string | null;
  email: string;
  name: string | null;
  organization_id: string; // uuid4
  metadata: Record<string, string | number | boolean>;
  created_at: string; // date-time
  // ... other customer fields
}
```

**Status**: `404 Not Found`

- Resource not found.

**Status**: `422 Unprocessable Entity`

- Validation Error.

## example

```ts
import { Polar } from "@polar-sh/sdk";

const polar = new Polar({
  accessToken: process.env["POLAR_ACCESS_TOKEN"] ?? "",
});

async function run() {
  const result = await polar.customers.getStateExternal({
    externalId: "<id>",
  });

  console.log(result);
}

run();
```
