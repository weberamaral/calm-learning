---
architecture: ../../../../../architectures/ecommerce-platform.json
relationship-id: order-service-connects-to-order-database-replica
id: "order-service-connects-to-order-database-replica"
title: "Order Service Connects To Order Database Replica"
---

# Order Service Connects To Order Database Replica

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>order-service-connects-to-order-database-replica</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Reads order data from the asynchronous replica.</td>
        </tr>
        </tbody>
    </table>
</div>

## Related Nodes
```mermaid
graph TD;
order-service["Order Service"] -- Connects --> order-database-replica["Order Database Replica"];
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
            <td>read</td>
        </tr>
        <tr>
            <th>Replication Mode</th>
            <td>async</td>
        </tr>
        <tr>
            <th>Read Consistency</th>
            <td>eventual</td>
        </tr>
        </tbody>
    </table>
</div>
