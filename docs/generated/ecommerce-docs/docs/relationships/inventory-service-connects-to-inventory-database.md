---
architecture: ../../../../../architectures/ecommerce-platform.json
relationship-id: inventory-service-connects-to-inventory-database
id: "inventory-service-connects-to-inventory-database"
title: "Inventory Service Connects To Inventory Database"
---

# Inventory Service Connects To Inventory Database

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>inventory-service-connects-to-inventory-database</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Stores and retrieves stock and reservation data in.</td>
        </tr>
        </tbody>
    </table>
</div>

## Related Nodes
```mermaid
graph TD;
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
            <th>Latency Sla</th>
            <td>&lt; 50ms</td>
        </tr>
        <tr>
            <th>Monitoring</th>
            <td>true</td>
        </tr>
        </tbody>
    </table>
</div>
