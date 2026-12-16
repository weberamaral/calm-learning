---
architecture: ../../../../../architectures/ecommerce-platform.json
node-id: api-gateway-1
id: "api-gateway-1"
title: "API Gateway 1"
---

# API Gateway 1

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>api-gateway-1</td>
        </tr>
        <tr>
            <th>Name</th>
            <td>API Gateway 1</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Routes requests from the load balancer to platform services.</td>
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
            <td>api-gateway-1-https</td>
            <td>api-gateway-1.internal</td>
            <td>8443</td>
        </tr>
        <tr>
            <td>api-gateway-1-to-order-service</td>
            <td>order-service.internal</td>
            <td>8443</td>
        </tr>
        <tr>
            <td>api-gateway-1-to-inventory-service</td>
            <td>inventory-service.internal</td>
            <td>8443</td>
        </tr>
        </tbody>
    </table>
</div>

## Related Nodes
```mermaid
graph TD;
api-gateway-1["API Gateway 1"]:::highlight;
ecommerce-platform-system["E-Commerce Platform"] -- Composed Of --> api-gateway-1["API Gateway 1"];
load-balancer["Load Balancer"] -- Connects --> api-gateway-1["API Gateway 1"];
api-gateway-1["API Gateway 1"] -- Connects --> order-service["Order Service"];
api-gateway-1["API Gateway 1"] -- Connects --> inventory-service["Inventory Service"];
classDef highlight fill:#f2bbae;
```

## Controls
### Performance

API Gateway rate limiting and caching requirements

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
            <td><b>PERF 003</b></td>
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
                                PERF-003
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Name</b></td>
                            <td>
                                Rate limiting
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Description</b></td>
                            <td>
                                Limit each client to 100 requests per second
                                    </td>
                        </tr>
                        </tbody>
                    </table>
            </td>
        </tr>
        <tr>
            <td><b>PERF 004</b></td>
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
                                PERF-004
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Name</b></td>
                            <td>
                                Caching
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Description</b></td>
                            <td>
                                Use a default TTL of 300 seconds and private cache control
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
            <td>https://example.com/ecommerce-platform/api-gateway</td>
        </tr>
        <tr>
            <th>Deployment Type</th>
            <td>container</td>
        </tr>
        <tr>
            <th>Sla Tier</th>
            <td>tier-1</td>
        </tr>
        <tr>
            <th>High Availability</th>
            <td>true</td>
        </tr>
        <tr>
            <th>Availability Mode</th>
            <td>active-active</td>
        </tr>
        <tr>
            <th>Ha Group</th>
            <td>api-gateway-cluster</td>
        </tr>
        </tbody>
    </table>
</div>
