---
architecture: ../../../../architectures/ecommerce-platform.json
id: index
title: Welcome to CALM Documentation
sidebar_position: 1
slug: /
---

# Welcome to CALM Documentation

This documentation is generated from the **CALM Architecture-as-Code** model.

## High Level Architecture
```mermaid
---
config:
  theme: base
  themeVariables:
    fontFamily: -apple-system, BlinkMacSystemFont, 'Segoe WPC', 'Segoe UI', system-ui, 'Ubuntu', sans-serif
    darkMode: false
    fontSize: 14px
    edgeLabelBackground: '#d5d7e1'
    lineColor: '#000000'
---
%%{init: {"layout": "elk", "flowchart": {"htmlLabels": false}}}%%
flowchart TB
classDef boundary fill:#e1e4f0,stroke:#204485,stroke-dasharray: 5 4,stroke-width:1px,color:#000000;
classDef node fill:#eef1ff,stroke:#007dff,stroke-width:1px,color:#000000;
classDef iface fill:#f0f0f0,stroke:#b6b6b6,stroke-width:1px,font-size:10px,color:#000000;
classDef highlight fill:#fdf7ec,stroke:#f0c060,stroke-width:1px,color:#000000;

        subgraph ecommerce-platform-system["E-Commerce Platform"]
        direction TB
            api-gateway-1["API Gateway 1"]:::node
            api-gateway-2["API Gateway 2"]:::node
            inventory-database["Inventory Database"]:::node
            inventory-service["Inventory Service"]:::node
            load-balancer["Load Balancer"]:::node
            order-service["Order Service"]:::node
            payment-service["Payment Service"]:::node
                subgraph order-database-cluster["Order Database Cluster"]
                direction TB
                    order-database-primary["Order Database Primary"]:::node
                    order-database-replica["Order Database Replica"]:::node
                end
                class order-database-cluster boundary
                subgraph message-broker["RabbitMQ Message Broker"]
                direction TB
                    order-queue["Order Queue"]:::node
                end
                class message-broker boundary
        end
        class ecommerce-platform-system boundary

    admin["Admin"]:::node
    customer["Customer"]:::node

    customer -->|"Submits orders and checks order status through."| load-balancer
    admin -->|"Manages orders and platform operations through."| load-balancer
    load-balancer -->|"Forwards requests to API Gateway 1 in the high-availability gateway pool."| api-gateway-1
    load-balancer -->|"Forwards requests to API Gateway 2 in the high-availability gateway pool."| api-gateway-2
    api-gateway-1 -->|"Routes order-related API requests to the order processing service."| order-service
    api-gateway-2 -->|"Routes order-related API requests to the order processing service."| order-service
    api-gateway-1 -->|"Routes inventory API requests to the inventory management service."| inventory-service
    api-gateway-2 -->|"Routes inventory API requests to the inventory management service."| inventory-service
    order-service -->|"Publishes order messages to the durable queue for asynchronous payment processing."| order-queue
    order-queue -->|"Delivers queued order messages to the Payment Service consumer."| payment-service
    order-service -->|"Writes order records to the primary database."| order-database-primary
    order-service -->|"Reads order data from the asynchronous replica."| order-database-replica
    order-service -->|"Checks product availability and reserves stock through."| inventory-service
    inventory-service -->|"Stores and retrieves stock and reservation data in."| inventory-database



```

## Nodes
- [Customer](nodes/customer.md)
- [Admin](nodes/admin.md)
- [Load Balancer](nodes/load-balancer.md)
- [API Gateway 1](nodes/api-gateway-1.md)
- [API Gateway 2](nodes/api-gateway-2.md)
- [Order Service](nodes/order-service.md)
- [Inventory Service](nodes/inventory-service.md)
- [Payment Service](nodes/payment-service.md)
- [RabbitMQ Message Broker](nodes/message-broker.md)
- [Order Queue](nodes/order-queue.md)
- [Order Database Primary](nodes/order-database-primary.md)
- [Order Database Replica](nodes/order-database-replica.md)
- [Order Database Cluster](nodes/order-database-cluster.md)
- [Inventory Database](nodes/inventory-database.md)
- [E-Commerce Platform](nodes/ecommerce-platform-system.md)

## Relationships
- [Customer Interacts With Load Balancer](relationships/customer-interacts-with-load-balancer.md)
- [Admin Interacts With Load Balancer](relationships/admin-interacts-with-load-balancer.md)
- [Ecommerce Platform Composed Of](relationships/ecommerce-platform-composed-of.md)
- [Order Database Cluster Composed Of](relationships/order-database-cluster-composed-of.md)
- [Message Broker Composed Of Order Queue](relationships/message-broker-composed-of-order-queue.md)
- [Load Balancer Connects To Api Gateway 1](relationships/load-balancer-connects-to-api-gateway-1.md)
- [Load Balancer Connects To Api Gateway 2](relationships/load-balancer-connects-to-api-gateway-2.md)
- [Api Gateway 1 Connects To Order Service](relationships/api-gateway-1-connects-to-order-service.md)
- [Api Gateway 2 Connects To Order Service](relationships/api-gateway-2-connects-to-order-service.md)
- [Api Gateway 1 Connects To Inventory Service](relationships/api-gateway-1-connects-to-inventory-service.md)
- [Api Gateway 2 Connects To Inventory Service](relationships/api-gateway-2-connects-to-inventory-service.md)
- [Order Service Publishes To Order Queue](relationships/order-service-publishes-to-order-queue.md)
- [Order Queue Delivers To Payment Service](relationships/order-queue-delivers-to-payment-service.md)
- [Order Service Connects To Order Database](relationships/order-service-connects-to-order-database.md)
- [Order Service Connects To Order Database Replica](relationships/order-service-connects-to-order-database-replica.md)
- [Order Service Connects To Inventory Service](relationships/order-service-connects-to-inventory-service.md)
- [Inventory Service Connects To Inventory Database](relationships/inventory-service-connects-to-inventory-database.md)

## Flows
- [Customer Order Processing](flows/order-processing-flow.md)
- [Inventory Stock Check](flows/inventory-check-flow.md)

## Metadata
<div class="table-container">
    <table>
        <thead>
        <tr>
            <th>Key</th>
            <th>Value</th>
        </tr>
        </thead>
        <tbody>
        <tr>
            <th>Owner</th>
            <td>weberamaral@outlook.com</td>
        </tr>
        <tr>
            <th>Version</th>
            <td>1.0.0</td>
        </tr>
        <tr>
            <th>Created</th>
            <td>2026-12-14</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>E-commerce order processing platform</td>
        </tr>
        <tr>
            <th>Tags</th>
            <td>ecommerce, microservices, orders</td>
        </tr>
        </tbody>
    </table>
</div>

## ADRs
- [docs/adr/0001-use-message-queue-for-async-processing.md](docs/adr/0001-use-message-queue-for-async-processing.md)
- [docs/adr/0002-use-oauth2-for-api-authentication.md](docs/adr/0002-use-oauth2-for-api-authentication.md)
