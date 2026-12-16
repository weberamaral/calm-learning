---
architecture: ../../../../../architectures/ecommerce-platform.json
relationship-id: message-broker-composed-of-order-queue
id: "message-broker-composed-of-order-queue"
title: "Message Broker Composed Of Order Queue"
---

# Message Broker Composed Of Order Queue

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>message-broker-composed-of-order-queue</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>The RabbitMQ broker hosts the durable order queue.</td>
        </tr>
        </tbody>
    </table>
</div>

## Related Nodes
```mermaid
graph TD;
message-broker["RabbitMQ Message Broker"] -- Composed Of --> order-queue["Order Queue"];
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>
