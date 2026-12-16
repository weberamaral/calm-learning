---
architecture: ../../../../../architectures/ecommerce-platform.json
node-id: ecommerce-platform-system
id: "ecommerce-platform-system"
title: "E-Commerce Platform"
---

# E-Commerce Platform

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>ecommerce-platform-system</td>
        </tr>
        <tr>
            <th>Name</th>
            <td>E-Commerce Platform</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>The logical platform containing the order-processing services and their databases.</td>
        </tr>
        <tr>
            <th>Node Type</th>
            <td>system</td>
        </tr>
        </tbody>
    </table>
</div>

## Interfaces
<p class="empty-message">No interfaces defined.</p>

## Related Nodes
```mermaid
graph TD;
ecommerce-platform-system["E-Commerce Platform"]:::highlight;
ecommerce-platform-system["E-Commerce Platform"] -- Composed Of --> load-balancer["Load Balancer"];
ecommerce-platform-system["E-Commerce Platform"] -- Composed Of --> api-gateway-1["API Gateway 1"];
ecommerce-platform-system["E-Commerce Platform"] -- Composed Of --> api-gateway-2["API Gateway 2"];
ecommerce-platform-system["E-Commerce Platform"] -- Composed Of --> order-service["Order Service"];
ecommerce-platform-system["E-Commerce Platform"] -- Composed Of --> inventory-service["Inventory Service"];
ecommerce-platform-system["E-Commerce Platform"] -- Composed Of --> payment-service["Payment Service"];
ecommerce-platform-system["E-Commerce Platform"] -- Composed Of --> message-broker["RabbitMQ Message Broker"];
ecommerce-platform-system["E-Commerce Platform"] -- Composed Of --> order-database-cluster["Order Database Cluster"];
ecommerce-platform-system["E-Commerce Platform"] -- Composed Of --> inventory-database["Inventory Database"];
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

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
            <td>E-Commerce Platform Team</td>
        </tr>
        <tr>
            <th>Repository</th>
            <td>https://example.com/ecommerce-platform</td>
        </tr>
        <tr>
            <th>Deployment Type</th>
            <td>logical</td>
        </tr>
        </tbody>
    </table>
</div>
