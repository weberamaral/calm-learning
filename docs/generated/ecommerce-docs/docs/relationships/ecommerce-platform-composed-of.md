---
architecture: ../../../../../architectures/ecommerce-platform.json
relationship-id: ecommerce-platform-composed-of
id: "ecommerce-platform-composed-of"
title: "Ecommerce Platform Composed Of"
---

# Ecommerce Platform Composed Of

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>ecommerce-platform-composed-of</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Groups the services and databases that implement the e-commerce platform.</td>
        </tr>
        </tbody>
    </table>
</div>

## Related Nodes
```mermaid
graph TD;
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
<p class="empty-message">No metadata defined.</p>
