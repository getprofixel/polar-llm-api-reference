# Webhook: customer.created

Sent when a new customer is created (via successful checkout or API).

**Type:** `customer.created`

### Payload Schema (JSON)

```typescript
interface CustomerCreatedEvent {
  type: "customer.created";
  timestamp: string; // date-time

  data: {
    id: string; // uuid4
    created_at: string; // date-time
    modified_at: string | null; // date-time

    // Key-value store. Values are strings.
    metadata: Record<string, string>;

    // Unique ID in your system. Immutable.
    external_id: string | null;

    email: string;
    email_verified: boolean;
    name: string | null;

    billing_address: object | null;

    // Tuple: [ID, Type]. Example: ["911144442", "us_ein"]
    tax_id: [string, string] | null;

    organization_id: string; // uuid4
    deleted_at: string | null; // date-time
    avatar_url: string;
  };
}
```
