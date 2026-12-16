---
architecture: ../../../../../architectures/ecommerce-platform.json
node-id: payment-service
id: "payment-service"
title: "Payment Service"
---

# Payment Service

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>payment-service</td>
        </tr>
        <tr>
            <th>Name</th>
            <td>Payment Service</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Authorizes and records payments for customer orders.</td>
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
            <td>payment-service-api</td>
            <td>payment-service.internal</td>
            <td>8443</td>
        </tr>
        <tr>
            <td>payment-service-order-consumer</td>
            <td>rabbitmq.internal</td>
            <td>5672</td>
        </tr>
        </tbody>
    </table>
</div>

## Related Nodes
```mermaid
graph TD;
payment-service["Payment Service"]:::highlight;
ecommerce-platform-system["E-Commerce Platform"] -- Composed Of --> payment-service["Payment Service"];
order-queue["Order Queue"] -- Connects --> payment-service["Payment Service"];
classDef highlight fill:#f2bbae;
```

## Controls
### Compliance

PCI-DSS compliance for payment processing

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
            <td><b>COMP 001</b></td>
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
                                COMP-001
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Name</b></td>
                            <td>
                                Payment compliance
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Description</b></td>
                            <td>
                                Payment processing must meet PCI-DSS v4.0 requirements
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
            <td>https://example.com/ecommerce-platform/payment-service</td>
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
