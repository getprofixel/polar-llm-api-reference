# Create Customer

Creates a new customer in an organization.

**Method**: `POST`
**Path**: `/v1/customers`
**Base URL**: `https://api.polar.sh` (Production) | `https://sandbox-api.polar.sh` (Sandbox)
**Scopes**: `customers:write`
**Auth**: Bearer Token (Header: `Authorization`)

### Request Body (JSON)

```typescript
interface CreateCustomerRequest {
  // Required. Unique within organization.
  email: string;

  // Key-value store. Max 50 pairs.
  // Keys: string (max 40 chars).
  // Values: string (max 500 chars), int, float, or boolean.
  metadata?: Record<string, string | number | boolean>;

  // Unique ID in your system. Immutable once set.
  external_id?: string | null;

  // Max length: 256.
  name?: string | null;

  billing_address?: object; // AddressInput

  // Array length: 2 elements. Example: ["911144442", "us_ein"]
  tax_id?: any[] | null;

  // UUID4. Required unless using an Organization Access Token.
  organization_id?: string | null;
}
```

## Request Body

| Parameter         | Type       | Required | Description                        |
| :---------------- | :--------- | :------- | :--------------------------------- |
| `email`           | `string`   | **Yes**  | The customer's email address.      |
| `external_id`     | `string`   | No       | ID of the customer in your system. |
| `name`            | `string`   | No       | The customer's full name.          |
| `billing_address` | `object`   | No       | The customer's billing address.    |
| `tax_id`          | `string[]` | No       | List of tax IDs.                   |
| `metadata`        | `object`   | No       | Key-value pairs of metadata.       |

### Address Object

```typescript
{
  line1: string | null;
  line2: string | null;
  postal_code: string | null;
  city: string | null;
  state: string | null;
  country: string; // Two-letter country code
}
```

## Response

**Status**: `201 Created`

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
```

**Status**: `422 Unprocessable Entity`

- Validation Error.

### Response (201 Created)

Content-Type: `application/json`

```typescript
interface CustomerResponse {
  id: string; // uuid4
  created_at: string; // date-time
  modified_at: string | null; // date-time

  // Values returned as strings.
  metadata: Record<string, string>;

  external_id: string | null;
  email: string;
  email_verified: boolean;
  name: string | null;

  billing_address: object; // Address object

  // Array length: 2 elements.
  tax_id: any[] | null;

  organization_id: string; // uuid4
  deleted_at: string | null; // date-time
  avatar_url: string;
}
```

```ts
import { Polar } from "@polar-sh/sdk";

const polar = new Polar({
  accessToken: process.env["POLAR_ACCESS_TOKEN"] ?? "",
});

async function run() {
  const result = await polar.customers.create({
    externalId: "usr_1337",
    email: "customer@example.com",
    name: "John Doe",
    billingAddress: {
      country: "US",
    },
    taxId: ["911144442", "us_ein"],
    organizationId: "1dbfc517-0bbf-4301-9ba8-555ca42b9737",
  });

  console.log(result);
}

run();
```
