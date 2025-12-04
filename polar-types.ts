/**
 * Polar SDK Type Definitions and Serialization Utilities
 *
 * This module provides comprehensive TypeScript type definitions for Polar SDK
 * entities (Customer, Subscription) matching Polar API v0.36.1 specification,
 * along with serialization utilities to convert complex objects to log-safe
 * primitive types.
 *
 * All serialization functions ensure that logged data contains only primitives
 * (string, number, boolean) to satisfy logger type constraints.
 *
 */

/**
 * Polar Customer entity from SDK
 *
 * Matches @polar-sh/sdk v0.36.1 Customer type.
 * Represents a customer in the Polar billing system with comprehensive
 * profile information, billing details, and metadata.
 *
 * @see https://docs.polar.sh/api/customers
 */
export type PolarCustomer = {
  /** Unique customer identifier */
  id: string;
  /** ISO 8601 timestamp of customer creation */
  created_at: string;
  /** ISO 8601 timestamp of last modification */
  modified_at: string;
  /** Custom metadata for customer (key-value pairs) */
  metadata: Record<string, string | number | boolean>;
  /** External system identifier (e.g., Clerk user ID) */
  external_id: string | null;
  /** Customer email address */
  email: string;
  /** Whether email has been verified */
  email_verified: boolean;
  /** Customer full name */
  name: string | null;
  /** Billing address information */
  billing_address: {
    line1?: string;
    line2?: string;
    postal_code?: string;
    city?: string;
    state?: string;
    country: string;
  } | null;
  /** Tax ID tuple [type, value] (e.g., ["us_ein", "12-3456789"]) */
  tax_id: [string, string] | null;
  /** Organization ID this customer belongs to */
  organization_id: string;
  /** ISO 8601 timestamp of deletion (null if not deleted) */
  deleted_at: string | null;
  /** URL to customer avatar image */
  avatar_url: string | null;
};

/**
 * Polar Subscription entity from SDK
 *
 * Matches @polar-sh/sdk v0.36.1 Subscription type.
 * Represents a recurring subscription to a product with billing cycle,
 * status, and trial information.
 *
 * @see https://docs.polar.sh/api/subscriptions
 */
export type PolarSubscription = {
  /** Unique subscription identifier */
  id: string;
  /** ISO 8601 timestamp of subscription creation */
  created_at: string;
  /** ISO 8601 timestamp of last modification */
  modified_at: string;
  /** Subscription amount in cents (null for free plans) */
  amount: number | null;
  /** Currency code (ISO 4217, e.g., "USD") */
  currency: string | null;
  /** Billing cycle interval */
  recurring_interval: "day" | "week" | "month" | "year";
  /** Number of intervals between billings */
  recurring_interval_count: number;
  /** Current subscription status */
  status:
    | "incomplete"
    | "incomplete_expired"
    | "trialing"
    | "active"
    | "past_due"
    | "canceled"
    | "unpaid";
  /** ISO 8601 timestamp of current billing period start */
  current_period_start: string;
  /** ISO 8601 timestamp of current billing period end */
  current_period_end: string | null;
  /** ISO 8601 timestamp of trial start */
  trial_start: string | null;
  /** ISO 8601 timestamp of trial end */
  trial_end: string | null;
  /** Whether subscription will cancel at period end */
  cancel_at_period_end: boolean;
  /** ISO 8601 timestamp when cancellation was requested */
  canceled_at: string | null;
  /** ISO 8601 timestamp when subscription started */
  started_at: string | null;
  /** ISO 8601 timestamp when subscription will end */
  ends_at: string | null;
  /** ISO 8601 timestamp when subscription ended */
  ended_at: string | null;
  /** Customer ID this subscription belongs to */
  customer_id: string;
  /** Product ID this subscription is for */
  product_id: string;
  /** Discount ID applied to subscription */
  discount_id: string | null;
  /** Checkout ID that created this subscription */
  checkout_id: string | null;
  /** Number of seats (for seat-based pricing) */
  seats: number | null;
  /** Customer-provided cancellation reason */
  customer_cancellation_reason: string | null;
  /** Customer-provided cancellation comment */
  customer_cancellation_comment: string | null;
  /** Custom metadata for subscription */
  metadata: Record<string, string | number | boolean>;
  /** Custom field data */
  custom_field_data: Record<string, unknown>;
};

/**
 * Serialized customer data safe for logging
 *
 * Contains only primitive types (string, number, boolean) that satisfy
 * logger type constraints. All complex objects and optional fields are
 * converted to primitives or omitted.
 */
export type SerializedCustomer = {
  /** Customer ID */
  customerId: string;
  /** Customer email address */
  email: string;
  /** Customer name (or placeholder if null) */
  name: string;
  /** External ID (or empty string if null) */
  externalId: string;
  /** Organization ID */
  organizationId: string;
  /** Email verification status */
  emailVerified: boolean;
  /** Whether customer has metadata */
  hasMetadata: boolean;
  /** Comma-separated list of metadata keys */
  metadataKeys: string;
  /** Creation timestamp */
  createdAt: string;
};

/**
 * Serialized subscription data safe for logging
 *
 * Contains only primitive types (string, number, boolean) that satisfy
 * logger type constraints. All complex objects and optional fields are
 * converted to primitives or omitted.
 */
export type SerializedSubscription = {
  /** Subscription ID */
  subscriptionId: string;
  /** Customer ID */
  customerId: string;
  /** Product ID */
  productId: string;
  /** Subscription status */
  status: string;
  /** Amount in cents (0 if null) */
  amount: number;
  /** Currency code (empty string if null) */
  currency: string;
  /** Recurring interval */
  recurringInterval: string;
  /** Current period start timestamp */
  currentPeriodStart: string;
  /** Current period end timestamp (empty string if null) */
  currentPeriodEnd: string;
  /** Trial start timestamp (empty string if null) */
  trialStart: string;
  /** Trial end timestamp (empty string if null) */
  trialEnd: string;
  /** Whether subscription has metadata */
  hasMetadata: boolean;
  /** Comma-separated list of metadata keys */
  metadataKeys: string;
};

/**
 * Serialize metadata object to log-safe format
 *
 * Converts Record<string, unknown> to comma-separated string of keys.
 * This provides visibility into what metadata exists without logging
 * potentially sensitive values.
 *
 * @param metadata - Metadata object from Polar entity
 * @returns Comma-separated string of metadata keys, or empty string if no metadata
 *
 * @example
 * ```typescript
 * const keys = serializeMetadata({ clerk_user_id: "user_123", org_id: "org_456" });
 * // Returns: "clerk_user_id,org_id"
 * ```
 *
 */
export function serializeMetadata(
  metadata: Record<string, unknown> | undefined
): string {
  if (!metadata || typeof metadata !== "object") {
    return "";
  }

  const keys = Object.keys(metadata);
  return keys.length > 0 ? keys.join(",") : "";
}

/**
 * Serialize a Polar Customer object to log-safe primitives
 *
 * Extracts only the essential fields needed for logging and converts
 * complex objects to primitive types that match logger constraints.
 * All optional fields are converted to empty strings or default values.
 *
 * @param customer - Polar Customer object from SDK
 * @returns Serialized customer data with only primitives
 *
 * @example
 * ```typescript
 * const customer = await polar.customers.create({ ... });
 * const serialized = serializeCustomerForLogging(customer);
 * logSuccess("Customer created", serialized);
 * ```
 *
 */
export function serializeCustomerForLogging(
  customer: PolarCustomer
): SerializedCustomer {
  return {
    customerId: customer.id,
    email: customer.email,
    name: customer.name || `Customer ${customer.id}`,
    externalId: customer.external_id || "",
    organizationId: customer.organization_id,
    emailVerified: customer.email_verified,
    hasMetadata: Object.keys(customer.metadata || {}).length > 0,
    metadataKeys: serializeMetadata(customer.metadata),
    createdAt: customer.created_at,
  };
}

/**
 * Serialize a Polar Subscription object to log-safe primitives
 *
 * Extracts only the essential fields needed for logging and converts
 * complex objects to primitive types that match logger constraints.
 * All optional fields are converted to empty strings or default values.
 *
 * @param subscription - Polar Subscription object from SDK
 * @returns Serialized subscription data with only primitives
 *
 * @example
 * ```typescript
 * const subscription = await polar.subscriptions.create({ ... });
 * const serialized = serializeSubscriptionForLogging(subscription);
 * logSuccess("Subscription created", serialized);
 * ```
 *
 */
export function serializeSubscriptionForLogging(
  subscription: PolarSubscription
): SerializedSubscription {
  return {
    subscriptionId: subscription.id,
    customerId: subscription.customer_id,
    productId: subscription.product_id,
    status: subscription.status,
    amount: subscription.amount || 0,
    currency: subscription.currency || "",
    recurringInterval: subscription.recurring_interval,
    currentPeriodStart: subscription.current_period_start,
    currentPeriodEnd: subscription.current_period_end || "",
    trialStart: subscription.trial_start || "",
    trialEnd: subscription.trial_end || "",
    hasMetadata: Object.keys(subscription.metadata || {}).length > 0,
    metadataKeys: serializeMetadata(subscription.metadata),
  };
}
