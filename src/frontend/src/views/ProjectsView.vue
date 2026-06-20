<script setup lang="ts">
import PageHeading from '@/components/PageHeading.vue'
</script>

<template>
  <div class="container">
    <PageHeading
      eyebrow="Selected work"
      title="Systems that made difficult work repeatable."
      description="Case studies and production work spanning integration platforms, service modernization, and internal tools."
    />
  </div>

  <section class="container section-tight project-list">
    <article class="project-card project-primary card">
      <div>
        <span class="project-index mono">01 · Featured case study</span>
        <h2>Workato Integration SDK</h2>
        <p>A Ruby-based connector SDK and reusable recipe templates that enabled Support and Implementation teams to deliver client integrations in about three weeks instead of four months of developer work.</p>
        <div class="tag-list">
          <span v-for="tag in ['Ruby', 'JavaScript', 'Workato', 'REST APIs', 'Schema discovery']" :key="tag" class="tag">{{ tag }}</span>
        </div>
      </div>
      <div class="project-actions">
        <RouterLink class="button" to="/case-study/workato-sdk">Case study</RouterLink>
      </div>
    </article>

    <div class="placeholder-grid supporting-work">
      <article class="project-card card">
        <span class="project-index mono">02 · Production system</span>
        <h3>Email Service Modernization</h3>
        <p>Migrated a monolithic legacy email sender into an Azure Function App using SendGrid, Entity Framework, and .NET 8, removing scaling bottlenecks and improving throughput reliability.</p>
        <div class="tag-list"><span class="tag">C#</span><span class="tag">.NET 8</span><span class="tag">Azure Functions</span><span class="tag">SendGrid</span></div>
      </article>
      <article class="project-card card">
        <span class="project-index mono">03 · Internal platform</span>
        <h3>Reporting UI &amp; APIs</h3>
        <p>Built an internal reporting interface and APIs that gave multiple teams direct access to live onboarding metrics instead of manually assembling reports.</p>
        <div class="tag-list"><span class="tag">C# / .NET</span><span class="tag">TypeScript</span><span class="tag">REST APIs</span><span class="tag">SQL</span></div>
      </article>
    </div>

    <p class="confidentiality-note">Employer work is presented at a level that protects proprietary implementation details and customer data.</p>
  </section>
</template>
