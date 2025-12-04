# Update Customer by External ID

Update a customer's information using their external ID.

**Method**: `PATCH`
**Path**: `/v1/customers/external/{external_id}`
**Base URL**: `https://api.polar.sh` (Production) | `https://sandbox-api.polar.sh` (Sandbox)
**Scopes**: `customers:write`
**Auth**: Bearer Token (Header: `Authorization`)

## Request Parameters

### Path Parameters

| Parameter     | Type     | Required | Description                 |
| :------------ | :------- | :------- | :-------------------------- |
| `external_id` | `string` | Yes      | The customer's external ID. |

### Body Parameters

| Parameter         | Type       | Description                     |
| :---------------- | :--------- | :------------------------------ |
| `email`           | `string`   | The customer's email address.   |
| `name`            | `string`   | The customer's full name.       |
| `billing_address` | `object`   | The customer's billing address. |
| `tax_id`          | `string[]` | List of tax IDs.                |
| `metadata`        | `object`   | Key-value pairs of metadata.    |

## Response

**Status**: `200 OK`

```typescript
interface Customer {
  id: string; // uuid4
  external_id: string | null;
  email: string;
  email_verified: boolean;
  name: string | null;
  billing_address: Address | null;
  tax_id: string[] | null;
  organization_id: string; // uuid4
  metadata: Record<string, string | number | boolean>;
  created_at: string; // date-time
  modified_at: string | null; // date-time
}

interface Address {
  line1: string | null;
  line2: string | null;
  postal_code: string | null;
  city: string | null;
  state: string | null;
  country: string;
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
  const result = await polar.customers.updateExternal({
    externalId: "<id>",
    customerUpdateExternalID: {
      email: "customer@example.com",
      name: "John Doe",
      billingAddress: null,
      taxId: ["911144442", "us_ein"],
    },
  });

  console.log(result);
}

run();
```
