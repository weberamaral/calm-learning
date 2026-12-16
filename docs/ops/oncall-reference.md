---
architecture: ../../architectures/ecommerce-platform.json
---
# On-Call Quick Reference

**Architecture:** 

## Service Contacts

| Service | Owner | On-Call Channel | Tier |
| ------- | ----- | --------------- | ---- |

| Load Balancer | platform-team | #oncall-platform | tier-1 |
| API Gateway 1 | platform-team | #oncall-platform | tier-1 |
| API Gateway 2 | platform-team | #oncall-platform | tier-1 |
| Order Service | orders-team | #oncall-orders | tier-1 |
| Inventory Service | inventory-team | #oncall-inventory | tier-1 |
| Payment Service | payments-team | #oncall-payments | tier-1 |

## Database Contacts

| Database | DBA Contact | Backup Schedule | Restore Time |
| -------- | ----------- | --------------- | ------------ |

| Order Database Primary | #oncall-dba | Daily full backup at 02:00 UTC; continuous transaction-log backups | Target under 4 hours; confirm with DBA |
| Order Database Replica | #oncall-dba | Daily full backup at 02:00 UTC; continuous transaction-log backups | Target under 4 hours; confirm with DBA |
| Inventory Database | #oncall-dba | Daily full backup at 02:00 UTC; continuous transaction-log backups | Target under 4 hours; confirm with DBA |

## Critical Flows & Business Impact


### Customer Order Processing

- **Business Impact:** Customers cannot complete purchases - direct revenue loss
- **SLA:** 99.9% availability, 30s p99 latency
- **Degraded Behavior:** Orders queue in message broker; processed when service recovers
- **Customer Communication:** Display &#x27;Order processing delayed&#x27; message

---


### Inventory Stock Check

- **Business Impact:** Stock levels may be inaccurate - risk of overselling
- **SLA:** 99.5% availability, 500ms p99 latency
- **Degraded Behavior:** Fall back to cached inventory; flag orders for manual review
- **Customer Communication:** Display &#x27;Stock availability being confirmed&#x27;

---


## Monitoring Links

