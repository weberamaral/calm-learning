---
architecture: ../architectures/ecommerce-platform.json
---

# Relationship Details: E-commerce order processing platform


### customer-interacts-with-api-gateway


**Type:** Interaction

- **Actor:** `customer`
- **Interacts with:** `api-gateway`


---


### admin-interacts-with-api-gateway


**Type:** Interaction

- **Actor:** `admin`
- **Interacts with:** `api-gateway`


---


### ecommerce-platform-composed-of



**Type:** Composition

- **Container:** `ecommerce-platform-system`
- **Contains:** `api-gateway`, `order-service`, `inventory-service`, `payment-service`, `order-database`, `inventory-database`

---


### api-gateway-connects-to-order-service

**Type:** Connection

| Property    | Value                                             |
| ----------- | ------------------------------------------------- |
| Source      | `api-gateway`      |
| Destination | `order-service` |

| Source Interfaces | `api-gateway-https` |



---


### api-gateway-connects-to-inventory-service

**Type:** Connection

| Property    | Value                                             |
| ----------- | ------------------------------------------------- |
| Source      | `api-gateway`      |
| Destination | `inventory-service` |

| Source Interfaces | `api-gateway-https` |



---


### order-service-connects-to-payment-service

**Type:** Connection

| Property    | Value                                             |
| ----------- | ------------------------------------------------- |
| Source      | `order-service`      |
| Destination | `payment-service` |

| Source Interfaces | `order-service-api` |



---


### order-service-connects-to-order-database

**Type:** Connection

| Property    | Value                                             |
| ----------- | ------------------------------------------------- |
| Source      | `order-service`      |
| Destination | `order-database` |

| Source Interfaces | `order-service-api` |



---


### order-service-connects-to-inventory-service

**Type:** Connection

| Property    | Value                                             |
| ----------- | ------------------------------------------------- |
| Source      | `order-service`      |
| Destination | `inventory-service` |

| Source Interfaces | `order-service-api` |



---


### inventory-service-connects-to-inventory-database

**Type:** Connection

| Property    | Value                                             |
| ----------- | ------------------------------------------------- |
| Source      | `inventory-service`      |
| Destination | `inventory-database` |

| Source Interfaces | `inventory-service-api` |



---

