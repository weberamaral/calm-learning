---
architecture: ../../../../../architectures/ecommerce-platform.json
relationship-id: order-service-publishes-to-order-queue
id: "order-service-publishes-to-order-queue"
title: "Order Service Publishes To Order Queue"
---

# Order Service Publishes To Order Queue

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>order-service-publishes-to-order-queue</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Publishes order messages to the durable queue for asynchronous payment processing.</td>
        </tr>
        </tbody>
    </table>
</div>

## Related Nodes
```mermaid
graph TD;
order-service["Order Service"] -- Connects --> order-queue["Order Queue"];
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
            <th>Delivery Mode</th>
            <td>persistent</td>
        </tr>
        <tr>
            <th>Acknowledgements</th>
            <td>true</td>
        </tr>
        <tr>
            <th>Failure Isolation</th>
            <td>Orders remain queued while Payment Service is unavailable</td>
        </tr>
        <tr>
            <th>Adr</th>
            <td>docs/adr/0001-use-message-queue-for-async-processing.md</td>
        </tr>
        </tbody>
    </table>
</div>
