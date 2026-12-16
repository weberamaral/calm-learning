---
architecture: ../../../../../architectures/ecommerce-platform.json
node-id: admin
id: "admin"
title: "Admin"
---

# Admin

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>admin</td>
        </tr>
        <tr>
            <th>Name</th>
            <td>Admin</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>An administrator who manages orders and platform operations.</td>
        </tr>
        <tr>
            <th>Node Type</th>
            <td>actor</td>
        </tr>
        </tbody>
    </table>
</div>

## Interfaces
<p class="empty-message">No interfaces defined.</p>

## Related Nodes
```mermaid
graph TD;
admin["Admin"]:::highlight;
admin["Admin"] -- Interacts --> load-balancer["Load Balancer"];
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
            <td>https://example.com/ecommerce-platform/admin</td>
        </tr>
        <tr>
            <th>Deployment Type</th>
            <td>external-human</td>
        </tr>
        </tbody>
    </table>
</div>
