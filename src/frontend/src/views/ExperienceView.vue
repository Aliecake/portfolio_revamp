<script setup lang="ts">
import PageHeading from '@/components/PageHeading.vue'

const roles = [
  {
    dates: 'Apr 2025 — Jun 15, 2026',
    company: 'Click Boarding · Eden Prairie, MN (Remote)',
    title: 'Software Engineer',
    achievements: [
      'Delivered two new Form I-9 integrations used by three clients, collaborating with a five-person team to give enterprise customers more choice in their compliance providers.',
      'Migrated a monolithic legacy email sender into an Azure Function App integrated with SendGrid and Entity Framework on .NET 8, eliminating scaling bottlenecks and improving reliability under higher throughput.',
      'Extended the internal Workato SDK and reusable recipe library, supporting client-facing HRIS/ATS workflows and two internal automations.',
      'Implemented and supported client SSO using IdentityServer and SAML, including configuration, certificate management, and end-to-end debugging.',
    ],
  },
  {
    dates: 'Apr 2023 — Apr 2025',
    company: 'Click Boarding · Eden Prairie, MN (Remote)',
    title: 'Jr. Software Engineer',
    achievements: [
      'Served as the sole technical lead for a Workato-based automation initiative, building a Ruby connector SDK and repeatable recipe templates that cut typical integration delivery from four months of development to about three weeks.',
      'Built an internal reporting UI and APIs in C#/.NET and TypeScript, used by two–three internal teams to track onboarding metrics and access live data instead of manually assembling reports.',
      'Used Azure Application Insights and log analysis to identify and fix recurring production issues in .NET services, resolving long-standing defects and reducing noise for the support team.',
    ],
  },
  {
    dates: 'Mar 2022 — Apr 2023',
    company: 'Click Boarding · Eden Prairie, MN (Remote)',
    title: 'Principal Technical Support Engineer',
    achievements: [
      'Implemented and supported ATS/HRIS integrations for more than 25 client organizations as a technical point of contact, working with stakeholders at more than 30 client accounts to improve candidate and employee data flow across SmartRecruiters, Oracle, ADP, FADV, and other systems.',
      'Built customizable HTML-based dynamic forms and DotLiquid-based integrations to automate client-specific onboarding processes.',
      'Worked directly with clients to architect and implement onboarding and offboarding workflows.',
    ],
  },
  {
    dates: 'Aug 2020 — Mar 2021',
    company: 'Center Centre UIE · North Andover, MA (Remote)',
    title: 'Web Developer',
    achievements: [
      'Built a location-aware job listing page using Laravel and Blade, improving the relevance of job search results for candidates.',
      'Consolidated multiple Mailchimp audiences, removing duplicates and cutting email marketing fees by 29.8%.',
    ],
  },
]

const skillGroups = [
  { title: 'Languages & frameworks', items: ['C#', '.NET 6/8', 'TypeScript', 'JavaScript', 'Node.js', 'React', 'Vue', 'Express', 'Ruby', 'DotLiquid', 'Entity Framework'] },
  { title: 'Data & infrastructure', items: ['SQL', 'Azure Functions', 'SendGrid', 'Workato', 'PowerShell', 'SSO', 'SAML', 'iPaaS'] },
  { title: 'Web', items: ['HTML5', 'CSS', 'REST APIs', 'Ajax'] },
  { title: 'Debugging & support', items: ['Application Insights', 'Logging & monitoring', 'Production troubleshooting', 'Client-facing technical support'] },
  { title: 'ATS/HRIS platforms', items: ['SAP SuccessFactors', 'SmartRecruiters', 'Oracle', 'ADP', 'FADV'] },
]
</script>

<template>
  <div class="container">
    <PageHeading
      eyebrow="Experience"
      title="Technical depth, grounded in customer reality."
      description="Software engineer specializing in HRIS/ATS integrations, iPaaS solutions, and .NET/TypeScript full-stack development, with experience shipping production features, automating integration workflows, and modernizing legacy services."
    >
      <a class="button" href="/resume.pdf">Download resume</a>
    </PageHeading>
  </div>
  <section class="container section-tight experience-layout">
    <div class="timeline">
      <article v-for="role in roles" :key="`${role.company}-${role.title}`">
        <div class="timeline-date mono">{{ role.dates }}</div>
        <div>
          <p class="eyebrow">{{ role.company }}</p>
          <h2>{{ role.title }}</h2>
          <ul>
            <li v-for="achievement in role.achievements" :key="achievement">{{ achievement }}</li>
          </ul>
        </div>
      </article>
    </div>
    <aside class="skills-panel panel">
      <div class="panel-header"><h3>Working set</h3><span>Core skills</span></div>
      <div class="skills-content">
        <div v-for="group in skillGroups" :key="group.title">
          <strong>{{ group.title }}</strong>
          <div class="tag-list"><span v-for="item in group.items" :key="item" class="tag">{{ item }}</span></div>
        </div>
      </div>
    </aside>
  </section>
</template>
