import { experiences, faqs, mySocials, myProjects, profile } from './constants/index.js'

const { siteUrl } = profile
const text = (value) => (Array.isArray(value) ? value.join(' ') : value)

export const createJsonLd = (dateModified) => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}#website`,
      url: siteUrl,
      name: profile.name,
      inLanguage: 'en',
      publisher: { '@id': `${siteUrl}#person` },
    },
    {
      '@type': 'ProfilePage',
      '@id': `${siteUrl}#page`,
      url: siteUrl,
      name: `${profile.name} | ${profile.jobTitle}`,
      description: profile.summary,
      inLanguage: 'en',
      dateModified,
      isPartOf: { '@id': `${siteUrl}#website` },
      primaryImageOfPage: `${siteUrl}og-image.png`,
      mainEntity: { '@id': `${siteUrl}#person` },
    },
    {
      '@type': 'Person',
      '@id': `${siteUrl}#person`,
      name: profile.name,
      alternateName: 'Kunal',
      url: siteUrl,
      email: `mailto:${profile.email}`,
      jobTitle: profile.jobTitle,
      description: profile.summary,
      homeLocation: { '@type': 'Country', name: 'India' },
      hasOccupation: { '@type': 'Occupation', name: experiences[0].title, skills: experiences[0].skills.join(', ') },
      worksFor: { '@type': 'Organization', name: 'Creator Navigator' },
      knowsAbout: profile.skills,
      sameAs: [
        'https://github.com/kunalvish20/',
        'https://www.linkedin.com/in/kunal-vishwakarma-aa5056366/',
        'https://x.com/kunalvish20',
        'https://codepen.io/kunal20',
      ],
    },
    {
      '@type': 'ItemList',
      '@id': `${siteUrl}#projects`,
      name: `Projects by ${profile.name}`,
      itemListElement: myProjects.map((project, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'CreativeWork',
          name: project.title,
          url: project.href,
          description: `${project.description} ${text(project.subDescription)}`,
          keywords: project.tags.map((tag) => tag.name).join(', '),
          ...(project.image && { image: new URL(project.image, siteUrl).href }),
          contributor: { '@id': `${siteUrl}#person` },
        },
      })),
    },
    {
      '@type': 'FAQPage',
      '@id': `${siteUrl}#faq`,
      mainEntity: faqs.map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    },
  ],
})

export const createLlmsTxt = () => `# ${profile.name}

> ${profile.summary}

- Role: ${profile.jobTitle}
- Location: India, open to remote work worldwide
- Skills: ${profile.skills.join(', ')}
- Email: ${profile.email}

## Site

- [Home](${siteUrl}): Introduction
- [About](${siteUrl}#about): Background and tech stack
- [Work](${siteUrl}#work): Selected projects
- [Experience](${siteUrl}#experience): Work history
- [FAQ](${siteUrl}#faq): Common questions
- [Contact](${siteUrl}#contact): Contact form

## Projects

${myProjects
  .map((project) => `- [${project.title}](${project.href}): ${project.description} ${text(project.subDescription)}`)
  .join('\n')}

## Work experience

${experiences.map((job) => `- ${job.title}, ${job.job} (${job.date}): ${job.contents.map((point) => point.text).join(' ')}`).join('\n')}

## FAQ

${faqs.map(({ question, answer }) => `### ${question}\n\n${answer}`).join('\n\n')}

## Profiles

${mySocials.map((social) => `- [${social.name}](${social.href})`).join('\n')}
`
