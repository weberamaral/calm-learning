---
architecture: ../../../../../architectures/ecommerce-platform.json
node-id: inventory-service
id: "inventory-service"
title: "Inventory Service"
---

# Inventory Service

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>inventory-service</td>
        </tr>
        <tr>
            <th>Name</th>
            <td>Inventory Service</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Checks product availability and manages inventory reservations.</td>
        </tr>
        <tr>
            <th>Node Type</th>
            <td>service</td>
        </tr>
        </tbody>
    </table>
</div>

## Interfaces
<div class="table-container">
    <table>
        <thead>
        <tr>
            <th>Unique Id</th>
            <th>Host</th>
            <th>Port</th>
        </tr>
        </thead>
        <tbody>
        <tr>
            <td>inventory-service-api</td>
            <td>inventory-service.internal</td>
            <td>8443</td>
        </tr>
        </tbody>
    </table>
</div>

## Related Nodes
```mermaid
graph TD;
inventory-service["Inventory Service"]:::highlight;
ecommerce-platform-system["E-Commerce Platform"] -- Composed Of --> inventory-service["Inventory Service"];
api-gateway-1["API Gateway 1"] -- Connects --> inventory-service["Inventory Service"];
api-gateway-2["API Gateway 2"] -- Connects --> inventory-service["Inventory Service"];
order-service["Order Service"] -- Connects --> inventory-service["Inventory Service"];
inventory-service["Inventory Service"] -- Connects --> inventory-database["Inventory Database"];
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
            <td>https://example.com/ecommerce-platform/inventory-service</td>
        </tr>
        <tr>
            <th>Deployment Type</th>
            <td>container</td>
        </tr>
        <tr>
            <th>Sla Tier</th>
            <td>tier-1</td>
        </tr>
        </tbody>
    </table>
</div>
