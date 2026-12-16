---
architecture: ../../../../../architectures/ecommerce-platform.json
relationship-id: order-database-cluster-composed-of
id: "order-database-cluster-composed-of"
title: "Order Database Cluster Composed Of"
---

# Order Database Cluster Composed Of

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>order-database-cluster-composed-of</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Groups the writable primary and asynchronous read replica.</td>
        </tr>
        </tbody>
    </table>
</div>

## Related Nodes
```mermaid
graph TD;
order-database-cluster["Order Database Cluster"] -- Composed Of --> order-database-primary["Order Database Primary"];
order-database-cluster["Order Database Cluster"] -- Composed Of --> order-database-replica["Order Database Replica"];
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>
