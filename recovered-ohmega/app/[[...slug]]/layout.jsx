import { notFound } from 'next/navigation';
import { projects as projectCatalog, projectTags } from '../portfolio-data';

const landingPages = ["about","projects","research","experience","certifications","software","engagement","contact"];
const siteUrl = 'https://b-diaw.com';

// Routes and SEO metadata use the same catalogue as the visible project list.
// This prevents newly added projects from returning 404 at their detail URLs.
const projects = Object.fromEntries(
  projectCatalog.map(project => [
    project.slug,
    {
      title: project.title,
      description: project.body.en,
      keywords: [
        ...(projectTags[project.slug]?.skills?.en || []),
        ...(projectTags[project.slug]?.tools || []),
      ].slice(0, 15),
    },
  ])
);

// Public content is generated once per deployment, without a server invocation
// on each visit. Analytics continue through their separate, dynamic API routes.
export const dynamicParams = false;
export function generateStaticParams() {
  return [
    { slug: [] },
    ...landingPages.map(slug=>({slug:[slug]})),
    {slug:["projects","aerovolt"]},
    ...Object.keys(projects).map(slug => ({ slug: ['projects', slug] })),
  ];
}

export async function generateMetadata({ params }) {
  const resolved = await params;
  const slugParts = resolved?.slug || [];
  const slug = Array.isArray(slugParts) ? slugParts[slugParts.length - 1] : slugParts;
  const project = projects[slug];

  if (!project) {
    return {
      title: slugParts.join("/") === "projects/aerovolt" ? "AeroVolt" : (slug ? slug.charAt(0).toUpperCase()+slug.slice(1) : undefined),
      alternates: { canonical: slugParts.length ? "/"+slugParts.join("/") : "/" },
      ...(slugParts.length ? { openGraph: {type:"website",url:siteUrl+"/"+slugParts.join("/"),title:"Birane Idriss DIAW",description:"Electrical Power and Control Systems Engineering",images:[{url:"/bd-share-v4.png",width:1200,height:630,alt:"Birane Idriss DIAW"}]} } : {}),
    };
  }

  const path = `/projects/${slug}`;
  return {
    title: project.title,
    description: project.description,
    keywords: project.keywords,
    alternates: { canonical: path },
    openGraph: {
      type: 'article',
      url: siteUrl + path,
      title: project.title,
      description: project.description,
      images: [{ url: '/bd-share-v4.png', width: 1200, height: 630, alt: 'BD — Birane Idriss DIAW' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: project.title,
      description: project.description,
      images: ['/bd-share-v4.png'],
    },
  };
}

export default async function ProjectSeoLayout({ children, params }) {
  const resolved = await params;
  const slugParts = Array.isArray(resolved?.slug)
    ? resolved.slug
    : resolved?.slug
      ? [resolved.slug]
      : [];

  const isHome = slugParts.length === 0;
  const isProjectPath =
    slugParts.length === 2 &&
    slugParts[0] === 'projects' &&
    Boolean(projects[slugParts[1]]);

  const isLanding=slugParts.length===1&&landingPages.includes(slugParts[0]);
  const isAero=slugParts.join("/")==="projects/aerovolt";
  if (!isHome && !isProjectPath && !isLanding && !isAero) {
    notFound();
  }

  const slug = isProjectPath ? slugParts[1] : null;
  const project = slug ? projects[slug] : null;

  const jsonLd = project
    ? [
        {
          '@context': 'https://schema.org',
          '@type': 'TechArticle',
          '@id': `${siteUrl}/projects/${slug}#article`,
          headline: project.title,
          name: project.title,
          description: project.description,
          url: `${siteUrl}/projects/${slug}`,
          mainEntityOfPage: `${siteUrl}/projects/${slug}`,
          isPartOf: { '@id': siteUrl + '/#website' },
          inLanguage: 'en',
          author: {
            '@type': 'Person',
            '@id': siteUrl + '/#birane-diaw',
            name: 'Birane Idriss DIAW',
          },
          keywords: project.keywords.join(', '),
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Birane Idriss DIAW — BD',
              item: siteUrl + '/',
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: project.title,
              item: `${siteUrl}/projects/${slug}`,
            },
          ],
        },
      ]
    : null;

  return (
    <>
      {jsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      ) : null}
      {children}
    </>
  );
}
