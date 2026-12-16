---
architecture: ../../../../../architectures/ecommerce-platform.json
node-id: load-balancer
id: "load-balancer"
title: "Load Balancer"
---

# Load Balancer

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>load-balancer</td>
        </tr>
        <tr>
            <th>Name</th>
            <td>Load Balancer</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Provides the highly available public entry point and distributes requests across API Gateway instances.</td>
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
            <td>load-balancer-public-https</td>
            <td>api.ecommerce.example.com</td>
            <td>443</td>
        </tr>
        <tr>
            <td>load-balancer-to-api-gateway-1</td>
            <td>api-gateway-1.internal</td>
            <td>8443</td>
        </tr>
        <tr>
            <td>load-balancer-to-api-gateway-2</td>
            <td>api-gateway-2.internal</td>
            <td>8443</td>
        </tr>
        </tbody>
    </table>
</div>

## Related Nodes
```mermaid
graph TD;
load-balancer["Load Balancer"]:::highlight;
customer["Customer"] -- Interacts --> load-balancer["Load Balancer"];
admin["Admin"] -- Interacts --> load-balancer["Load Balancer"];
ecommerce-platform-system["E-Commerce Platform"] -- Composed Of --> load-balancer["Load Balancer"];
load-balancer["Load Balancer"] -- Connects --> api-gateway-1["API Gateway 1"];
load-balancer["Load Balancer"] -- Connects --> api-gateway-2["API Gateway 2"];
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
            <th>Repository</th>
            <td>https://example.com/ecommerce-platform/load-balancer</td>
        </tr>
        <tr>
            <th>Deployment Type</th>
            <td>managed-load-balancer</td>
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
            <td>multi-zone</td>
        </tr>
        <tr>
            <th>Health Checks</th>
            <td>true</td>
        </tr>
        </tbody>
    </table>
</div>
