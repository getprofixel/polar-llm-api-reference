# Create Subscription

Programmatically create a subscription.
**Note:** Only supported for **free** products. No initial order is created, and no confirmation email is sent. For paid products, use the checkout flow.

**Method:** `POST`
**URL:** `https://api.polar.sh/v1/subscriptions/`
**Auth:** Header `Authorization` (Organization Access Token)
**Scope:** `subscriptions:write`

### Request Body (JSON)

Requires `product_id` and **either** `customer_id` or `external_customer_id`.

```typescript
type CreateSubscriptionRequest = {
  // UUID of the product. MUST be a free product.
  product_id: string;

  // Key-value store. Max 50 pairs. Keys max 40 chars. Values max 500 chars.
  metadata?: Record<string, string | number | boolean>;
} & (
  | { customer_id: string } // UUID of existing Polar customer
  | { external_customer_id: string }
); // External ID of existing Polar customer
```

## Request Body

| Parameter     | Type            | Required | Description                                                                            |
| :------------ | :-------------- | :------- | :------------------------------------------------------------------------------------- |
| `product_id`  | `string` (UUID) | **Yes**  | The ID of the product.                                                                 |
| `customer_id` | `string` (UUID) | No\*     | The ID of the customer. _Required if `email` is not provided._                         |
| `email`       | `string`        | No\*     | The email of the customer. Used to create a customer if `customer_id` is not provided. |
| `start_date`  | `string` (Date) | No       | Date when the subscription should start (future dating).                               |
| `metadata`    | `object`        | No       | Key-value pairs.                                                                       |

### Response (201 Created)

Content-Type: `application/json`

```typescript
interface Subscription {
  id: string; // uuid4
  created_at: string; // date-time
  modified_at: string | null; // date-time

  amount: number; // integer (cents)
  currency: string; // e.g. "usd"

  // Enum: day, week, month, year
  recurring_interval: string;
  recurring_interval_count: number;

  // Enum: incomplete, incomplete_expired, trialing, active, past_due, canceled, unpaid
  status: string;

  current_period_start: string; // date-time
  current_period_end: string | null; // date-time

  trial_start: string | null;
  trial_end: string | null;

  cancel_at_period_end: boolean;
  canceled_at: string | null;
  started_at: string | null;
  ends_at: string | null;
  ended_at: string | null;

  customer_id: string; // uuid4
  product_id: string; // uuid4
  discount_id: string | null; // uuid4
  checkout_id: string | null; // uuid4

  // Enum: customer_service, low_quality, missing_features, switched_service, too_complex, too_expensive, unused, other
  customer_cancellation_reason: string | null;
  customer_cancellation_comment: string | null;

  metadata: Record<string, string>;

  customer: object; // Customer object
  product: object; // Product object
  discount: object | null; // Discount object

  // List of enabled prices (Fixed, Custom, Free, etc.)
  prices: any[];

  seats: number | null;

  // Custom field values
  custom_field_data?: Record<string, string | null>;

  meters: Array<{
    id: string;
    meter_id: string;
    amount: number; // cents
    consumed_units: number;
    credited_units: number;

    meter: {
      id: string;
      name: string;
      filter: object;
      aggregation: object; // Count, Property, or Unique aggregation
      organization_id: string;
      created_at: string;
      modified_at: string | null;
      archived_at: string | null;
      metadata: Record<string, any>;
    };
  }>;
}
```

## example

```ts
import { Polar } from "@polar-sh/sdk";

const polar = new Polar({
  accessToken: process.env["POLAR_ACCESS_TOKEN"] ?? "",
});

async function run() {
  const result = await polar.subscriptions.create({
    productId: "d8dd2de1-21b7-4a41-8bc3-ce909c0cfe23",
    customerId: "992fae2a-2a17-4b7a-8d9e-e287cf90131b",
  });

  console.log(result);
}

run();
```
