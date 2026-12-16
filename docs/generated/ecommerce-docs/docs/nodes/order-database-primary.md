---
architecture: ../../../../../architectures/ecommerce-platform.json
node-id: order-database-primary
id: "order-database-primary"
title: "Order Database Primary"
---

# Order Database Primary

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>order-database-primary</td>
        </tr>
        <tr>
            <th>Name</th>
            <td>Order Database Primary</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Primary writable database storing order details and processing status.</td>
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
            <td>order-database-primary-jdbc</td>
            <td>order-database-primary.internal</td>
            <td>5432</td>
        </tr>
        </tbody>
    </table>
</div>

## Related Nodes
```mermaid
graph TD;
order-database-primary["Order Database Primary"]:::highlight;
order-database-cluster["Order Database Cluster"] -- Composed Of --> order-database-primary["Order Database Primary"];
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
            <td>primary</td>
        </tr>
        <tr>
            <th>Replication Mode</th>
            <td>async</td>
        </tr>
        <tr>
            <th>Access Mode</th>
            <td>read-write</td>
        </tr>
        </tbody>
    </table>
</div>
