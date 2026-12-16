---
architecture: ../../../../../architectures/ecommerce-platform.json
node-id: order-database-replica
id: "order-database-replica"
title: "Order Database Replica"
---

# Order Database Replica

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>order-database-replica</td>
        </tr>
        <tr>
            <th>Name</th>
            <td>Order Database Replica</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Asynchronously replicated read-only copy of the primary order database.</td>
        </tr>
        <tr>
            <th>Node Type</th>
            <td>database</td>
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
            <td>order-database-replica-jdbc</td>
            <td>order-database-replica.internal</td>
            <td>5432</td>
        </tr>
        </tbody>
    </table>
</div>

## Related Nodes
```mermaid
graph TD;
order-database-replica["Order Database Replica"]:::highlight;
order-database-cluster["Order Database Cluster"] -- Composed Of --> order-database-replica["Order Database Replica"];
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
            <th>Owner</th>
            <td>E-Commerce Platform Team</td>
        </tr>
        <tr>
            <th>Repository</th>
            <td>https://example.com/ecommerce-platform/order-database</td>
        </tr>
        <tr>
            <th>Deployment Type</th>
            <td>managed-database</td>
        </tr>
        <tr>
            <th>Role</th>
            <td>replica</td>
        </tr>
        <tr>
            <th>Replication Mode</th>
            <td>async</td>
        </tr>
        <tr>
            <th>Access Mode</th>
            <td>read-only</td>
        </tr>
        </tbody>
    </table>
</div>
