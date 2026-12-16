---
architecture: ../architectures/ecommerce-platform.json
---

# Node Inventory: E-commerce order processing platform

| Name | Type | ID  | Description |
| ---- | ---- | --- | ----------- |

| Customer | Actor | `customer` | A shopper who places and tracks orders. |
| Admin | Actor | `admin` | An administrator who manages orders and platform operations. |
| API Gateway | Service | `api-gateway` | Routes customer and administrator requests to platform services. |
| Order Service | Service | `order-service` | Creates orders and coordinates inventory reservation and payment processing. |
| Inventory Service | Service | `inventory-service` | Checks product availability and manages inventory reservations. |
| Payment Service | Service | `payment-service` | Authorizes and records payments for customer orders. |
| Order Database | Database | `order-database` | Stores order details and order processing status. |
| Inventory Database | Database | `inventory-database` | Stores product stock levels and inventory reservation records. |
| E-Commerce Platform | System | `ecommerce-platform-system` | The logical platform containing the order-processing services and their databases. |

## Services Only


- **API Gateway** (`api-gateway`): Routes customer and administrator requests to platform services.

- **Order Service** (`order-service`): Creates orders and coordinates inventory reservation and payment processing.

- **Inventory Service** (`inventory-service`): Checks product availability and manages inventory reservations.

- **Payment Service** (`payment-service`): Authorizes and records payments for customer orders.

## Databases Only


- **Order Database** (`order-database`): Stores order details and order processing status.

- **Inventory Database** (`inventory-database`): Stores product stock levels and inventory reservation records.

## Actors


- **Customer**: A shopper who places and tracks orders.

- **Admin**: An administrator who manages orders and platform operations.
