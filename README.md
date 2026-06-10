# @n8n-dev/n8n-nodes-amazonaws-servicecatalog

![amazonaws-servicecatalog Banner](banner.svg)

[![npm version](https://img.shields.io/npm/v/@n8n-dev/n8n-nodes-amazonaws-servicecatalog.svg)](https://www.npmjs.com/package/@n8n-dev/n8n-nodes-amazonaws-servicecatalog)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

**Stop writing amazonaws-servicecatalog API integrations by hand.**

Every time you connect n8n to amazonaws-servicecatalog, you waste hours mapping endpoints, defining parameters, and debugging schemas. You copy-paste from docs, fix edge cases, and pray nothing breaks.

**What if connecting n8n to amazonaws-servicecatalog took 5 minutes, not half a day?**

This node gives you **1+ resources** out of the box: **Default**: with full CRUD operations, typed parameters, and zero manual configuration.

---

## What You Get

- **Zero boilerplate**: Resources, operations, and fields are pre-configured and ready to use
- **Full CRUD**: Create, read, update, and delete support where the API allows it
- **Typed parameters**: No more guessing field types
- **Built-in auth**: API key authentication, ready to go
- **Declarative**: Native n8n performance, no custom execute() overhead

---

## Install

```bash
npm install @n8n-dev/n8n-nodes-amazonaws-servicecatalog
```

**Or in n8n:**
1. **Settings → Community Nodes → Install**
2. Search: `@n8n-dev/n8n-nodes-amazonaws-servicecatalog`
3. Click **Install**

---

## Quick Start

1. Install the node (above)
2. Add credentials: **amazonaws-servicecatalog API** → paste your API key
3. Drag the **amazonaws-servicecatalog** node into your workflow
4. Pick a resource → pick an operation → done.

That's it. No configuration files. No code. It just works.

---

## Resources

<details>
<summary><b>Default</b> (90 operations)</summary>

- Post Accept Portfolio Share
- Post Associate Budget With Resource
- Post Associate Principal With Portfolio
- Post Associate Product With Portfolio
- Post Associate Service Action With Provisioning Artifact
- Post Associate Tag Option With Resource
- Post Batch Associate Service Action With Provisioning Artifact
- Post Batch Disassociate Service Action From Provisioning Artifact
- Post Copy Product
- Post Create Constraint
- Post Create Portfolio
- Post Create Portfolio Share
- Post Create Product
- Post Create Provisioned Product Plan
- Post Create Provisioning Artifact
- Post Create Service Action
- Post Create Tag Option
- Post Delete Constraint
- Post Delete Portfolio
- Post Delete Portfolio Share
- Post Delete Product
- Post Delete Provisioned Product Plan
- Post Delete Provisioning Artifact
- Post Delete Service Action
- Post Delete Tag Option
- Post Describe Constraint
- Post Describe Copy Product Status
- Post Describe Portfolio
- Post Describe Portfolio Share Status
- Post Describe Portfolio Shares
- Post Describe Product
- Post Describe Product As Admin
- Post Describe Product View
- Post Describe Provisioned Product
- Post Describe Provisioned Product Plan
- Post Describe Provisioning Artifact
- Post Describe Provisioning Parameters
- Post Describe Record
- Post Describe Service Action
- Post Describe Service Action Execution Parameters
- Post Describe Tag Option
- Post Disable AWS Organizations Access
- Post Disassociate Budget From Resource
- Post Disassociate Principal From Portfolio
- Post Disassociate Product From Portfolio
- Post Disassociate Service Action From Provisioning Artifact
- Post Disassociate Tag Option From Resource
- Post Enable AWS Organizations Access
- Post Execute Provisioned Product Plan
- Post Execute Provisioned Product Service Action
- Post Get AWS Organizations Access Status
- Post Get Provisioned Product Outputs
- Post Import As Provisioned Product
- Post List Accepted Portfolio Shares
- Post List Budgets For Resource
- Post List Constraints For Portfolio
- Post List Launch Paths
- Post List Organization Portfolio Access
- Post List Portfolio Access
- Post List Portfolios
- Post List Portfolios For Product
- Post List Principals For Portfolio
- Post List Provisioned Product Plans
- Post List Provisioning Artifacts
- Post List Provisioning Artifacts For Service Action
- Post List Record History
- Post List Resources For Tag Option
- Post List Service Actions
- Post List Service Actions For Provisioning Artifact
- Post List Stack Instances For Provisioned Product
- Post List Tag Options
- Post Notify Provision Product Engine Workflow Result
- Post Notify Terminate Provisioned Product Engine Workflow Result
- Post Notify Update Provisioned Product Engine Workflow Result
- Post Provision Product
- Post Reject Portfolio Share
- Post Scan Provisioned Products
- Post Search Products
- Post Search Products As Admin
- Post Search Provisioned Products
- Post Terminate Provisioned Product
- Post Update Constraint
- Post Update Portfolio
- Post Update Portfolio Share
- Post Update Product
- Post Update Provisioned Product
- Post Update Provisioned Product Properties
- Post Update Provisioning Artifact
- Post Update Service Action
- Post Update Tag Option

</details>

---

## Why This Node?

**Without this node:**
- Hours of manual API integration
- Copy-pasting from amazonaws-servicecatalog docs
- Debugging auth, pagination, error handling
- Maintaining your own client code

**With this node:**
- Install → configure → use. 5 minutes.
- Auto-generated from the official amazonaws-servicecatalog OpenAPI spec
- Always up to date when the API changes
- Native n8n performance

---

## Auto-Generated
This node was auto-generated from the official **amazonaws-servicecatalog** OpenAPI specification using
[@n8n-dev/n8n-openapi-node-ultimate](https://github.com/kelvinzer0/n8n-openapi-node-ultimate),
then validated against the live API so you get accurate types and real parameters, not guesswork.

When the amazonaws-servicecatalog API updates, this node updates too.

---

## Support This Project

If this node saved you hours of work, consider supporting continued development, new APIs, better error handling, and faster updates.

[![Keep It Moving.](https://crypto-donate.insidexofficial.workers.dev/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0/badge)](https://n8n-code.github.io/membership/#/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0)

---

## License

MIT © [kelvinzer0](https://github.com/n8n-code)
