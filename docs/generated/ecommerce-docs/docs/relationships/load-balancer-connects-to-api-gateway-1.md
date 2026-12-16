---
architecture: ../../../../../architectures/ecommerce-platform.json
relationship-id: load-balancer-connects-to-api-gateway-1
id: "load-balancer-connects-to-api-gateway-1"
title: "Load Balancer Connects To Api Gateway 1"
---

# Load Balancer Connects To Api Gateway 1

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>load-balancer-connects-to-api-gateway-1</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Forwards requests to API Gateway 1 in the high-availability gateway pool.</td>
        </tr>
        </tbody>
    </table>
</div>

## Related Nodes
```mermaid
graph TD;
load-balancer["Load Balancer"] -- Connects --> api-gateway-1["API Gateway 1"];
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
            <th>High Availability</th>
            <td>true</td>
        </tr>
        <tr>
            <th>Health Check</th>
            <td>true</td>
        </tr>
        </tbody>
    </table>
</div>
