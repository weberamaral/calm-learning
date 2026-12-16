---
architecture: ../../architectures/ecommerce-platform.json
---
# Service Runbooks

Generated from architecture: 

---


## Load Balancer

**Unique ID:** `load-balancer`

### Ownership

| Field         | Value                     |
| ------------- | ------------------------- |
| Owner         | platform-team        |
| On-Call Slack | #oncall-platform |
| Tier          | tier-1         |
| Runbook       | https://runbooks.example.com/load-balancer      |

### Health & Monitoring

- **Health Endpoint:** `/health`
- **Dashboard:** https://grafana.example.com/d/ecommerce-load-balancer

### Known Failure Modes

No failure modes documented yet.

---


## API Gateway 1

**Unique ID:** `api-gateway-1`

### Ownership

| Field         | Value                     |
| ------------- | ------------------------- |
| Owner         | platform-team        |
| On-Call Slack | #oncall-platform |
| Tier          | tier-1         |
| Runbook       | https://runbooks.example.com/api-gateway-1      |

### Health & Monitoring

- **Health Endpoint:** `/health`
- **Dashboard:** https://grafana.example.com/d/ecommerce-api-gateway-1

### Known Failure Modes

No failure modes documented yet.

---


## API Gateway 2

**Unique ID:** `api-gateway-2`

### Ownership

| Field         | Value                     |
| ------------- | ------------------------- |
| Owner         | platform-team        |
| On-Call Slack | #oncall-platform |
| Tier          | tier-1         |
| Runbook       | https://runbooks.example.com/api-gateway-2      |

### Health & Monitoring

- **Health Endpoint:** `/health`
- **Dashboard:** https://grafana.example.com/d/ecommerce-api-gateway-2

### Known Failure Modes

No failure modes documented yet.

---


## Order Service

**Unique ID:** `order-service`

### Ownership

| Field         | Value                     |
| ------------- | ------------------------- |
| Owner         | orders-team        |
| On-Call Slack | #oncall-orders |
| Tier          | tier-1         |
| Runbook       | https://runbooks.example.com/order-service      |

### Health & Monitoring

- **Health Endpoint:** `/health`
- **Dashboard:** https://grafana.example.com/d/ecommerce-order-service

### Known Failure Modes


#### HTTP 503 errors

| Aspect           | Details          |
| ---------------- | ---------------- |
| **Likely Cause** | Database connection pool exhausted |
| **How to Check** | Check connection pool metrics in Grafana dashboard        |
| **Remediation**  | Scale up service replicas or increase pool size  |
| **Escalation**   | If persists &gt; 5min, page DBA team   |


#### High latency (&gt;2s p99)

| Aspect           | Details          |
| ---------------- | ---------------- |
| **Likely Cause** | Payment service degradation |
| **How to Check** | Check payment-service health and circuit breaker status        |
| **Remediation**  | Circuit breaker should open automatically; check fallback queue  |
| **Escalation**   | Contact payments-team if circuit breaker not triggering   |


#### Order validation failures

| Aspect           | Details          |
| ---------------- | ---------------- |
| **Likely Cause** | Inventory service returning stale data |
| **How to Check** | Verify inventory-service cache TTL and database replication lag        |
| **Remediation**  | Clear inventory cache; check replica sync status  |
| **Escalation**   | Contact platform-team for cache issues   |


---


## Inventory Service

**Unique ID:** `inventory-service`

### Ownership

| Field         | Value                     |
| ------------- | ------------------------- |
| Owner         | inventory-team        |
| On-Call Slack | #oncall-inventory |
| Tier          | tier-1         |
| Runbook       | https://runbooks.example.com/inventory-service      |

### Health & Monitoring

- **Health Endpoint:** `/health`
- **Dashboard:** https://grafana.example.com/d/ecommerce-inventory-service

### Known Failure Modes


#### HTTP 503 errors

| Aspect           | Details          |
| ---------------- | ---------------- |
| **Likely Cause** | Inventory database unavailable or connection pool exhausted |
| **How to Check** | Check inventory database health and service connection pool metrics        |
| **Remediation**  | Restore database connectivity and recycle stale connections  |
| **Escalation**   | Page DBA team if database connectivity is not restored   |


#### Incorrect or stale stock levels

| Aspect           | Details          |
| ---------------- | ---------------- |
| **Likely Cause** | Inventory cache is stale or out of sync with the database |
| **How to Check** | Verify inventory cache TTL and compare cached values with database records        |
| **Remediation**  | Invalidate the affected cache entries and reconcile stock from the database  |
| **Escalation**   | Contact inventory-team if stock values remain inconsistent   |


#### Order reservation conflicts

| Aspect           | Details          |
| ---------------- | ---------------- |
| **Likely Cause** | Concurrent stock reservations are conflicting |
| **How to Check** | Review reservation conflicts, database locks, and transaction metrics        |
| **Remediation**  | Retry reservations idempotently and reconcile available stock  |
| **Escalation**   | Contact inventory-team if conflicts continue   |


---


## Payment Service

**Unique ID:** `payment-service`

### Ownership

| Field         | Value                     |
| ------------- | ------------------------- |
| Owner         | payments-team        |
| On-Call Slack | #oncall-payments |
| Tier          | tier-1         |
| Runbook       | https://runbooks.example.com/payment-service      |

### Health & Monitoring

- **Health Endpoint:** `/health`
- **Dashboard:** https://grafana.example.com/d/ecommerce-payment-service

### Known Failure Modes


#### Payment queue backlog growing

| Aspect           | Details          |
| ---------------- | ---------------- |
| **Likely Cause** | Payment consumers are unavailable or processing too slowly |
| **How to Check** | Check RabbitMQ order queue depth and active consumer count        |
| **Remediation**  | Restore consumer connections or scale payment consumers, then process the backlog  |
| **Escalation**   | Page payments-team if the backlog continues to grow   |


#### Payment attempts timing out

| Aspect           | Details          |
| ---------------- | ---------------- |
| **Likely Cause** | Downstream payment processor degradation |
| **How to Check** | Check processor health, request latency, and payment error rates        |
| **Remediation**  | Use bounded retries with backoff and route exhausted messages for investigation  |
| **Escalation**   | Contact payments-team if processor errors persist   |


#### Duplicate charges

| Aspect           | Details          |
| ---------------- | ---------------- |
| **Likely Cause** | Redelivered messages processed without effective idempotency |
| **How to Check** | Compare order IDs, payment idempotency keys, and payment records        |
| **Remediation**  | Reconcile duplicate transactions and enforce idempotent payment processing  |
| **Escalation**   | Page payments-team for duplicate customer charges   |


---

