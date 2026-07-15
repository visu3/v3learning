// =========================================================================
// SAP ARTIFACT STUDY GUIDE - KNOWLEDGE BASE
// Simply add, edit, or remove blocks in this array to expand your guide.
// Supports HTML tags like <code>, <pre><p>, <ol>, and <ul> for formatting.
// =========================================================================

const studyData = [
  {
    id: 1,
    category: "1. The MTA Blueprint",
    question: "What is the mta.yaml file in SAP CAP? (Technical & ELI5)",
    answer: `
      <span class="badge badge-tech">Technical</span>
      <p>The <code>mta.yaml</code> file is a declarative configuration file adhering to the Multi-Target Application specification. It describes the application's design-time modules (services, applications), runtime infrastructure resources (managed cloud databases, connectivity routers, security tools), and the hard dependencies between them. The deployment engine orchestrates, provisions, binds, and deploys the entire architecture in a single command lifecycle (<code>cf deploy</code>).</p>
      
      <span class="badge badge-eli5">ELI5</span>
      <p>Imagine you are building a <strong>Lego Castle Kit</strong> to sell. Your kit has separate components: brick walls (Database), a motorized drawbridge (Backend Service), and decorative flags (Frontend UI). Without an instruction manual, a buyer just gets a box of loose pieces. The <code>mta.yaml</code> file is that <strong>instruction manual and packing list</strong>. It tells the cloud system exactly what pieces are in the box, how they plug into each other, and which pieces need to be built first.</p>
    `
  },
  {
    id: 2,
    category: "1. The MTA Blueprint",
    question: "Enterprise mta.yaml Production Structural Blueprint Syntax",
    answer: `
<pre><code>_schema-version: '3.1'                                      # Blueprint syntax verification standard
ID: my-cap-enterprise-service                              # Unique CF deployment cloud package identity
version: 2.4.0                                              # Semantic architecture package release tracking
description: "Enterprise CAP Engine Deployment Blueprint"  # Administrative platform trace indicator

parameters:                                                 # Global target platform configuration container
  enable-parallel-deployments: true                         # Multi-thread resource build compilation flag

build-parameters:                                           # Automation build lifecycle controller hook
  before-all:                                               # Pre-processing compilation directives block
    - builder: custom                                       # Non-standard script orchestration pipeline hook
      commands:                                             # Compilation scripts triggered sequentially
        - npm ci                                            # Isolated locked dependency package mapping
        - npx cds build --production                        # CAP architecture object metadata transpilation

modules:                                                    # Infrastructure deployment container stack definition
  - name: my-cap-srv                                        # Enterprise API backend runtime service instance name
    type: nodejs                                            # Container execution runtime framework directive
    path: gen/srv                                           # Targets built compilation source directories path
    parameters:                                             # Container instance computational constraints bounds
      buildpack: nodejs_buildpack                           # BTP standard locked JS buildpack image signature
      memory: 1024M                                         # Compute RAM barrier configuration allocation 
      disk-quota: 1024M                                     # Persistent transient cloud workspace disk space
    requires:                                               # Microservice container dependency binding array
      - name: my-cap-db                                     # Database connectivity bridge profile association
      - name: my-cap-uaa                                    # Dynamic identity access policy firewall validation
    provides:                                               # Inter-module connectivity parameter broadcast map
      - name: srv-api                                       # Interface routing service descriptor name
        properties:                                         # Target connection attributes parameters
          srv-url: \${default-url}                           # Live route string address broadcast mapping

  - name: my-cap-db-deployer                                # Structural migration management tool module
    type: hdb                                               # Native HANA Deployment Infrastructure runtime engine
    path: gen/db                                            # Target mapping table artifact location
    parameters:                                             # Custom infrastructure configurations property
      buildpack: nodejs_buildpack                           # Target deployment runner container profile environment
    requires:                                               # Service layer context connection validation map
      - name: my-cap-db                                     # Physical target schema container binding link

  - name: my-cap-approuter                                  # Single edge traffic gateway security reverse-proxy
    type: approuter                                         # Secure static multi-tenant cloud application web router
    path: app/router                                        # Gateway directory layout navigation reference tracking
    parameters:                                             # Resource runtime footprint configuration limits
      memory: 512M                                          # Allocates strict router cluster process memory
    requires:                                               # Gateway session control dependencies list
      - name: my-cap-uaa                                    # Authorization server login check token validation
      - name: srv-api                                       # References shared backend connection channels map
        group: destinations                                 # Categorizes connectivity strings parameters array
        properties:                                         # Outlines reverse proxy destination context keys
          name: srv-api                                     # Dynamic interface routing identification reference
          url: ~{srv-url}                                   # Captures live computational engine web link paths
          forwardAuthToken: true                            # Forces JWT transfer downstream to service handlers

resources:                                                  # Dynamic enterprise infrastructure resource configuration
  - name: my-cap-db                                         # Master transactional engine link reference name
    type: com.sap.xs.hana-cloud                             # Official BTP HANA cloud resource type validation
    parameters:                                             # Technical database execution configuration schema
      service: hana                                         # Foundational database technology selector query
      service-plan: hdi-shared                              # Shared container schema isolation boundary plan

  - name: my-cap-uaa                                        # Authorization platform bridge reference mapping
    type: org.cloudfoundry.managed-service                  # Managed cloud platform service lifecycle marker
    parameters:                                             # Custom platform control variables profile
      service: xsuaa                                        # Request official SAP security routing license instance
      service-plan: application                             # Standard application business user engine platform
      config:                                               # Inner JSON security identity profile schema
        xsappname: my-cap-enterprise-\${org}-\${space}        # Distinct space space identity target masking parsing
        tenant-mode: dedicated                              # Static account structural isolation routing mode</code></pre>
    `
  },
  {
    id: 3,
    category: "2. Multitenancy & SaaS",
    question: "What BTP services orchestrate a Multitenant SaaS application architecture?",
    answer: `
      <h4>Required Core BTP Services & Roles:</h4>
      <ul>
        <li><strong>SaaS Provisioning Registry (<code>saas-registry</code>):</strong> Registers the provider application with the SAP BTP marketplace catalog so consumers can see it. It triggers asynchronous onboarding webhooks when consumers click "Subscribe".</li>
        <li><strong>XSUAA (<code>tenant-mode: shared</code>):</strong> Establishes cross-tenant identity validation. Allows separate business subaccounts to authenticate against their native identity configurations while connecting to your centralized infrastructure.</li>
        <li><strong>Service Manager (<code>container-steward</code>):</strong> Acts as an API-driven automation broker that interacts with SAP HANA Cloud to instantly spin up, configure, and isolate dedicated data schemas dynamically for every unique client.</li>
        <li><strong>HTML5 Applications Repository:</strong> Serves and houses the static compilation frontends (Fiori/React web files) directly to the Approuter to avoid runtime compute overhead.</li>
      </ul>
    `
  },
  {
    id: 4,
    category: "2. Multitenancy & SaaS",
    question: "Chronological sequence when a customer clicks 'Subscribe'",
    answer: `
      <h4>1. Foreground (Consumer Trigger)</h4>
