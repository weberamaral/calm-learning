---
architecture: ../../../../../architectures/ecommerce-platform.json
relationship-id: order-queue-delivers-to-payment-service
id: "order-queue-delivers-to-payment-service"
title: "Order Queue Delivers To Payment Service"
---

# Order Queue Delivers To Payment Service

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>order-queue-delivers-to-payment-service</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Delivers queued order messages to the Payment Service consumer.</td>
        </tr>
        </tbody>
    </table>
</div>

## Related Nodes
```mermaid
graph TD;
order-queue["Order Queue"] -- Connects --> payment-service["Payment Service"];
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
            <th>Monitoring</th>
            <td>true</td>
        </tr>
        <tr>
            <th>Message Format</th>
            <td>JSON</td>
        </tr>
        <tr>
            <th>Acknowledgements</th>
            <td>true</td>
        </tr>
        <tr>
            <th>Adr</th>
            <td>docs/adr/0001-use-message-queue-for-async-processing.md</td>
        </tr>
        </tbody>
    </table>
</div>
