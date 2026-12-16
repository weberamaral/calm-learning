---
architecture: ../../../../../architectures/ecommerce-platform.json
node-id: message-broker
id: "message-broker"
title: "RabbitMQ Message Broker"
---

# RabbitMQ Message Broker

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>message-broker</td>
        </tr>
        <tr>
            <th>Name</th>
            <td>RabbitMQ Message Broker</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>RabbitMQ broker that buffers order messages for asynchronous payment processing.</td>
        </tr>
        <tr>
            <th>Node Type</th>
            <td>system</td>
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
            <td>message-broker-amqp</td>
            <td>rabbitmq.internal</td>
            <td>5672</td>
        </tr>
        </tbody>
    </table>
</div>

## Related Nodes
```mermaid
graph TD;
message-broker["RabbitMQ Message Broker"]:::highlight;
ecommerce-platform-system["E-Commerce Platform"] -- Composed Of --> message-broker["RabbitMQ Message Broker"];
message-broker["RabbitMQ Message Broker"] -- Composed Of --> order-queue["Order Queue"];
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
            <td>message-broker</td>
        </tr>
        <tr>
            <th>Product</th>
            <td>RabbitMQ</td>
        </tr>
        <tr>
            <th>Version</th>
            <td>3.12+</td>
        </tr>
        <tr>
            <th>Adr</th>
            <td>docs/adr/0001-use-message-queue-for-async-processing.md</td>
        </tr>
        </tbody>
    </table>
</div>
