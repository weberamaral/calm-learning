# Company CALM Standards

## What Standards are

CALM Standards are JSON Schema documents that add organization-specific requirements to CALM architecture elements. These standards use JSON Schema Draft 2020-12 and compose with the CALM 1.3 core schema using `allOf`: one schema references the core definition, and another adds company properties and constraints.

The company standards are:

- [Company Node Standard](./company-node-standard.json)
- [Company Relationship Standard](./company-relationship-standard.json)

## Node requirements

The Company Node Standard extends the CALM core node definition. It requires:

| Property      | Requirement                                                                       |
| ------------- | --------------------------------------------------------------------------------- |
| `costCenter`  | Required string matching `^CC-[0-9]{4}$`, such as `CC-1234`.                      |
| `owner`       | Required string naming the team or individual responsible for the node.           |
| `environment` | Optional string; when present, must be `development`, `staging`, or `production`. |

## Relationship requirements

The Company Relationship Standard extends the CALM core relationship definition. It requires:

| Property             | Requirement                                                                                                                     |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `dataClassification` | Required string describing the highest classification of data exchanged: `public`, `internal`, `confidential`, or `restricted`. |
| `encrypted`          | Required boolean indicating whether data exchanged through the relationship is encrypted in transit.                            |

Update patterns/README.md to document the multi-pattern validation approach:

1. Explain how structural patterns and standards patterns work together
2. Explain why this is better than combined patterns
3. Describe how this enables CI/CD governance
4. List the current patterns:
   - web-app-pattern.json (structural)
   - company-base-pattern.json (standards)
