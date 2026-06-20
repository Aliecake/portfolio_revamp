<template>
  <section class="hero section">
    <div class="container hero-grid">
      <div class="hero-copy">
        <p class="eyebrow">Software engineer · Technical solutions · Integrations</p>
        <h1>I turn complex integration work into systems teams can reuse.</h1>
        <p class="lead">
          I build integration platforms, automation, and full-stack tools at the boundary between
          products, customers, and the teams supporting them.
        </p>
        <div class="hero-actions">
          <RouterLink class="button" to="/work">View selected work</RouterLink>
          <RouterLink class="button button-secondary" to="/experience">Experience</RouterLink>
          <RouterLink class="button button-secondary" to="/contact">Contact</RouterLink>
        </div>
        <div class="tag-list hero-tags">
          <span v-for="tag in ['C# / .NET', 'TypeScript', 'Ruby', 'REST APIs', 'Workato', 'Azure Functions']" :key="tag" class="tag">{{ tag }}</span>
        </div>
      </div>

      <div class="impact-card card" aria-label="Workato SDK project impact">
        <p class="eyebrow">Flagship work</p>
        <span class="mono impact-label">INTEGRATION ENABLEMENT</span>
        <div class="impact-metric">
          <strong>4 months <span>→</span> 3 weeks</strong>
          <p>Typical integration delivery</p>
        </div>
        <div class="impact-path mono" aria-hidden="true">
          <span>Client API</span><b>→</b><span>Ruby SDK</span><b>→</b><span>Recipe templates</span>
        </div>
        <p class="impact-copy">A reusable connector platform that moved delivery from custom development to Support and Implementation teams.</p>
        <RouterLink class="text-link" to="/case-study/workato-sdk">Read the case study →</RouterLink>
      </div>
    </div>
  </section>

  <section class="section featured-section">
    <div class="container">
      <p class="eyebrow">Selected work</p>
      <div class="featured-card card">
        <div>
          <span class="project-index mono">01 / Case study</span>
          <h2>Workato Integration SDK</h2>
          <p>
            As the sole technical lead, I built a Ruby-based SDK and reusable recipe templates around a client-scoped API, enabling solution teams to deliver integrations without a four-month development cycle.
          </p>
          <div class="tag-list">
            <span v-for="tag in ['Ruby', 'JavaScript', 'Workato', 'REST APIs', 'Dynamic schemas']" :key="tag" class="tag">{{ tag }}</span>
          </div>
          <div class="hero-actions">
            <RouterLink class="button" to="/case-study/workato-sdk">Read the case study</RouterLink>
          </div>
        </div>
        <div class="featured-points">
          <article><span>01</span><div><strong>Reusable platform</strong><p>Authentication, triggers, and actions made the client API usable in repeatable recipes.</p></div></article>
          <article><span>02</span><div><strong>Dynamic employee schemas</strong><p>Recursive discovery exposed unpredictable nested custom fields as Workato datapills.</p></div></article>
          <article><span>03</span><div><strong>Team enablement</strong><p>Support and Implementation could configure proven patterns for individual clients.</p></div></article>
        </div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-heading">
        <p class="eyebrow">How I work</p>
        <h2>Engineering grounded in operational reality.</h2>
      </div>
      <div class="value-grid">
        <article><span class="mono">REUSE</span><h3>Build the platform once</h3><p>I turn repeated implementation work into stable connectors, templates, and tools.</p></article>
        <article><span class="mono">EDGE</span><h3>Design for irregular data</h3><p>I account for client-specific schemas, failure modes, and the constraints behind the happy path.</p></article>
        <article><span class="mono">ENABLE</span><h3>Expand who can deliver</h3><p>The best internal platforms give domain experts safe ways to solve customer problems directly.</p></article>
      </div>
    </div>
  </section>
</template>
