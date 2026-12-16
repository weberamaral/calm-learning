---
architecture: ../../../../../architectures/ecommerce-platform.json
relationship-id: customer-interacts-with-load-balancer
id: "customer-interacts-with-load-balancer"
title: "Customer Interacts With Load Balancer"
---

# Customer Interacts With Load Balancer

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>customer-interacts-with-load-balancer</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Submits orders and checks order status through.</td>
        </tr>
        </tbody>
    </table>
</div>

## Related Nodes
```mermaid
graph TD;
customer["Customer"] -- Interacts --> load-balancer["Load Balancer"];
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>
