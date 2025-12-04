# Polar.sh LLM API Reference

Unofficial, LLM-optimized documentation and type definitions for the [Polar.sh](https://polar.sh) API.

## Purpose

This repository provides token-efficient context for AI coding assistants (Cursor, Copilot, Windsurf) and drop-in TypeScript utilities for developers working with the Polar SDK.

## Contents

### 1. `/docs`

Optimized Markdown files of the API endpoints, stripped of heavy HTML and formatted for RAG/LLM context windows.

### 2. `polar-types.ts`

A ready-to-use TypeScript module compatible with **@polar-sh/sdk v0.36.1**.

**Features:**

- **Strict Typing:** Complete definitions for `PolarCustomer` and `PolarSubscription`.
- **Logging Utilities:** Includes helper functions (`serializeCustomerForLogging`) to convert complex SDK objects into flat, primitive-only structures safe for structured loggers (e.g., Pino, Winston, JSON logs).
- **Sanitization:** Automatically handles nullable fields and metadata serialization to prevent logging errors.

## Usage

### For AI Assistants (Cursor/Windsurf)

1. Add this repo to your workspace or `.cursorrules`.
2. Reference specific files when asking questions:
   > "Using the context in `@docs/subscriptions.md`, how do I cancel a subscription immediately?"

### For Developers

Copy `polar-types.ts` directly into your project (e.g., `src/lib/polar-types.ts`).

**Example: Safe Logging**

```typescript
import { serializeSubscriptionForLogging } from "./lib/polar-types";

// When a webhook or API event occurs
const subscription = await polar.subscriptions.get(subId);

// Convert to primitives before logging to avoid circular references or complex object errors
const logSafeData = serializeSubscriptionForLogging(subscription);

console.log("Subscription Updated", logSafeData);
// Output: { subscriptionId: "sub_123", status: "active", amount: 1000, ... }
```

## Disclaimer

This is a community-maintained repository and is not officially affiliated with Polar.sh. Please refer to the official Polar Documentation for the source of truth [Polar.sh](https://polar.sh) API.
# polar-llm-api-reference
