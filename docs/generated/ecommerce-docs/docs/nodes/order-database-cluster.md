---
architecture: ../../../../../architectures/ecommerce-platform.json
node-id: order-database-cluster
id: "order-database-cluster"
title: "Order Database Cluster"
---

# Order Database Cluster

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>order-database-cluster</td>
        </tr>
        <tr>
            <th>Name</th>
            <td>Order Database Cluster</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Logical grouping of the writable primary and asynchronous read replica.</td>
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
order-database-cluster["Order Database Cluster"]:::highlight;
ecommerce-platform-system["E-Commerce Platform"] -- Composed Of --> order-database-cluster["Order Database Cluster"];
order-database-cluster["Order Database Cluster"] -- Composed Of --> order-database-primary["Order Database Primary"];
order-database-cluster["Order Database Cluster"] -- Composed Of --> order-database-replica["Order Database Replica"];
classDef highlight fill:#f2bbae;
```

## Controls
### Failover

Database recovery targets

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
            <td><b>RES 002</b></td>
            <td>
                <table class="nested-table">
                        <tbody>
                        <tr>
                            <td><b>Requirement Url</b></td>
                            <td>
                                https://calm.finos.org/release/1.3/meta/control-requirement.json
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Control Id</b></td>
                            <td>
                                RES-002
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Name</b></td>
                            <td>
                                Database failover
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Description</b></td>
                            <td>
                                Target a recovery time objective (RTO) of 60 seconds and a recovery point objective (RPO) of 5 seconds
                                    </td>
                        </tr>
                        </tbody>
                    </table>
            </td>
        </tr>
        </tbody>
    </table>
</div>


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
            <th>Deployment Type</th>
            <td>managed-database-cluster</td>
        </tr>
        <tr>
            <th>Role</th>
            <td>logical-cluster</td>
        </tr>
        <tr>
            <th>Replication Mode</th>
            <td>async</td>
        </tr>
        <tr>
            <th>High Availability</th>
            <td>true</td>
        </tr>
        </tbody>
    </table>
</div>
