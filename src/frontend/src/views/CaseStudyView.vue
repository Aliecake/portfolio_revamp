<script setup lang="ts">
import PageHeading from '@/components/PageHeading.vue'

const workflows = [
  { system: 'ADP', detail: 'Payroll data transfer' },
  { system: 'SAP SuccessFactors', detail: 'Employee data transfer and payroll' },
  { system: 'SFTP', detail: 'Document and form exchange' },
  { system: 'Workday', detail: 'Employee data and document transfer' },
  { system: 'JazzHR', detail: 'New-hire import and automated workflow assignment' },
  { system: 'Oracle', detail: 'Employee import, email updates, and time-based process assignment' },
  { system: 'Lever', detail: 'Employee import triggered when a candidate was hired' },
]
</script>

<template>
  <div>
    <div class="container">
      <PageHeading
        eyebrow="Case study · Workato Integration SDK"
        title="From four-month builds to three-week integrations."
        description="How I created a reusable connector platform that enabled Support and Implementation teams to deliver integrations without depending on a traditional development cycle."
      >
        <RouterLink class="button" to="/contact">Discuss this work</RouterLink>
      </PageHeading>

      <div class="case-meta">
        <div><span>Role </span><strong>Sole technical lead</strong></div>
        <div><span>Stack </span><strong>Ruby · JavaScript · Workato</strong></div>
        <div><span>Impact </span><strong>4 months → 3 weeks</strong></div>
      </div>
    </div>

    <section class="container section-tight case-study-layout">
      <aside>
        <p class="eyebrow">On this page</p>
        <a href="#problem">01 Problem</a>
        <a href="#platform">02 Platform</a>
        <a href="#schema">03 Dynamic schemas</a>
        <a href="#workflows">04 Workflows</a>
        <a href="#resilience">05 Resilience</a>
        <a href="#impact">06 Impact</a>
      </aside>

      <div class="case-sections">
        <article id="problem">
          <span class="mono">01</span>
          <div><h2>The delivery model did not scale</h2><p>Client integrations required roughly four months of developer work. Support and Implementation understood the customer workflows, but they lacked a reusable technical layer for safely composing solutions around the company API.</p></div>
        </article>

        <article id="platform">
          <span class="mono">02</span>
          <div>
            <h2>A connector platform, not another one-off</h2>
            <p>Working as the sole technical lead, I built an SDK with Workato’s Ruby-based connector framework. It defined reusable authentication, triggers, and actions around the client-scoped API. Repeatable recipe templates captured common integration workflows, while JavaScript handled client-specific transformations and business logic inside recipes.</p>
            <div class="architecture-flow mono"><span>Client API</span><b> → </b><span>Ruby connector SDK</span><b>→</b><span>Recipe templates</span><b> → </b><span>Client workflow</span></div>
          </div>
        </article>

        <article id="schema">
          <span class="mono">03</span>
          <div>
            <h2>Generating schemas from irregular employee data</h2>
            <p>The client-scoped API supported client-specific employee fields with unpredictable nesting but provided no metadata endpoint describing their schema. I designed the connector to recursively traverse a representative employee payload, infer its nested structure, and generate the fields Workato exposed as datapills.</p>
            <p>This transformed an irregular, client-specific API shape into a usable connector interface without hard-coding each client’s fields.</p>
            <div class="tradeoff-card"><strong>Tradeoff</strong><p>Schema discovery could expose only fields present in the representative employee record. A dedicated metadata endpoint would have provided more complete and predictable discovery.</p></div>
          </div>
        </article>

        <article id="workflows">
          <span class="mono">04</span>
          <div>
            <h2>Reusable patterns across HR systems</h2>
            <p>The platform supported eight integrations across ten clients, plus two internal recipes. These representative workflows spanned payroll, employee data, documents, and onboarding processes.</p>
            <div class="workflow-grid">
              <div v-for="workflow in workflows" :key="workflow.system"><strong>{{ workflow.system }}</strong><span>{{ workflow.detail }}</span></div>
            </div>
          </div>
        </article>

        <article id="resilience">
          <span class="mono">05</span>
          <div><h2>Moving recovery into automation</h2><p>Two recipes supported internal operations. One replaced a bulk-export tool with a resilient workflow that retried processing when the Form I-9 service was unavailable, reducing the need for manual reruns during outages.</p></div>
        </article>

        <article id="impact">
          <span class="mono">06</span>
          <div>
            <h2>Delivery moved closer to the customer</h2>
            <p>The SDK shifted integration delivery from custom engineering to configuration and extension by Support and Implementation teams. Typical delivery time fell from approximately four months of development to about three weeks.</p>
            <div class="result-grid"><div><strong>10</strong> <span>clients</span></div><div><strong>8</strong> <span>client integrations</span></div><div><strong>2</strong> <span>internal recipes</span></div></div>
            <p class="confidentiality-note">This case study describes employer work. Proprietary code, customer data, and implementation-specific details are intentionally excluded.</p>
          </div>
        </article>
      </div>
    </section>
  </div>
</template>
