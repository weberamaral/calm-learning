---
architecture: ../../../../../architectures/ecommerce-platform.json
relationship-id: api-gateway-1-connects-to-inventory-service
id: "api-gateway-1-connects-to-inventory-service"
title: "Api Gateway 1 Connects To Inventory Service"
---

# Api Gateway 1 Connects To Inventory Service

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>api-gateway-1-connects-to-inventory-service</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Routes inventory API requests to the inventory management service.</td>
        </tr>
        </tbody>
    </table>
</div>

## Related Nodes
```mermaid
graph TD;
api-gateway-1["API Gateway 1"] -- Connects --> inventory-service["Inventory Service"];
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
            <th>Latency Sla</th>
            <td>&lt; 100ms</td>
        </tr>
        <tr>
            <th>Monitoring</th>
            <td>true</td>
        </tr>
        <tr>
            <th>Circuit Breaker</th>
            <td>true</td>
        </tr>
        </tbody>
    </table>
</div>
