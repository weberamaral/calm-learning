---
architecture: ../../../../../architectures/ecommerce-platform.json
node-id: order-service
id: "order-service"
title: "Order Service"
---

# Order Service

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>order-service</td>
        </tr>
        <tr>
            <th>Name</th>
            <td>Order Service</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Creates orders and coordinates inventory reservation and payment processing.</td>
        </tr>
        <tr>
            <th>Node Type</th>
            <td>service</td>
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
            <td>order-service-api</td>
            <td>order-service.internal</td>
            <td>8443</td>
        </tr>
        <tr>
            <td>order-service-order-db-write</td>
            <td>order-database-primary.internal</td>
            <td>5432</td>
        </tr>
        <tr>
            <td>order-service-order-db-read</td>
            <td>order-database-replica.internal</td>
            <td>5432</td>
        </tr>
        <tr>
            <td>order-service-order-publisher</td>
            <td>rabbitmq.internal</td>
            <td>5672</td>
        </tr>
        </tbody>
    </table>
</div>

## Related Nodes
```mermaid
graph TD;
order-service["Order Service"]:::highlight;
ecommerce-platform-system["E-Commerce Platform"] -- Composed Of --> order-service["Order Service"];
api-gateway-1["API Gateway 1"] -- Connects --> order-service["Order Service"];
api-gateway-2["API Gateway 2"] -- Connects --> order-service["Order Service"];
order-service["Order Service"] -- Connects --> order-queue["Order Queue"];
order-service["Order Service"] -- Connects --> order-database-primary["Order Database Primary"];
order-service["Order Service"] -- Connects --> order-database-replica["Order Database Replica"];
order-service["Order Service"] -- Connects --> inventory-service["Inventory Service"];
classDef highlight fill:#f2bbae;
```

## Controls
### Circuit Breaker

Failure isolation thresholds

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
            <td><b>RES 003</b></td>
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
                                RES-003
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Name</b></td>
                            <td>
                                Circuit breaking
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Description</b></td>
                            <td>
                                Open the circuit after 5 consecutive failures and retry after 30 seconds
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
            <th>Repository</th>
            <td>https://example.com/ecommerce-platform/order-service</td>
        </tr>
        <tr>
            <th>Deployment Type</th>
            <td>container</td>
        </tr>
        <tr>
            <th>Sla Tier</th>
            <td>tier-1</td>
        </tr>
        </tbody>
    </table>
</div>
