---
architecture: ../../../../../architectures/ecommerce-platform.json
node-id: order-queue
id: "order-queue"
title: "Order Queue"
---

# Order Queue

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>order-queue</td>
        </tr>
        <tr>
            <th>Name</th>
            <td>Order Queue</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Durable queue that stores order messages until the Payment Service can consume them.</td>
        </tr>
        <tr>
            <th>Node Type</th>
            <td>message-queue</td>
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
            <td>order-queue-amqp</td>
            <td>rabbitmq.internal</td>
            <td>5672</td>
        </tr>
        </tbody>
    </table>
</div>

## Related Nodes
```mermaid
graph TD;
order-queue["Order Queue"]:::highlight;
message-broker["RabbitMQ Message Broker"] -- Composed Of --> order-queue["Order Queue"];
order-service["Order Service"] -- Connects --> order-queue["Order Queue"];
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
            <th>Owner</th>
            <td>E-Commerce Platform Team</td>
        </tr>
        <tr>
            <th>Deployment Type</th>
            <td>broker-queue</td>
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
            <th>Adr</th>
            <td>docs/adr/0001-use-message-queue-for-async-processing.md</td>
        </tr>
        </tbody>
    </table>
</div>
