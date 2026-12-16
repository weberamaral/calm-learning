---
architecture: ../../../../../architectures/ecommerce-platform.json
relationship-id: order-service-connects-to-order-database
id: "order-service-connects-to-order-database"
title: "Order Service Connects To Order Database"
---

# Order Service Connects To Order Database

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>order-service-connects-to-order-database</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Writes order records to the primary database.</td>
        </tr>
        </tbody>
    </table>
</div>

## Related Nodes
```mermaid
graph TD;
order-service["Order Service"] -- Connects --> order-database-primary["Order Database Primary"];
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
            <td>&lt; 50ms</td>
        </tr>
        <tr>
            <th>Monitoring</th>
            <td>true</td>
        </tr>
        <tr>
            <th>Operation</th>
            <td>write</td>
        </tr>
        </tbody>
    </table>
</div>
