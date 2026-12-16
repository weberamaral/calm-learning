---
architecture: ../../../../../architectures/ecommerce-platform.json
relationship-id: order-service-connects-to-payment-service
id: "order-service-connects-to-payment-service"
title: "Order Service Connects To Payment Service"
---

# Order Service Connects To Payment Service

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>order-service-connects-to-payment-service</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Requests payment authorization and processing from.</td>
        </tr>
        </tbody>
    </table>
</div>

## Related Nodes
```mermaid
graph TD;
order-service["Order Service"] -- Connects --> payment-service["Payment Service"];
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
            <td>&lt; 500ms</td>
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
