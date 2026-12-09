import { createClient } from 'next-sanity'
import imageUrlBuilder from '@sanity/image-url'
import { apiVersion, dataset, projectId } from '@/sanity/env'

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false,
})

/**
 * Server-side fetch with Next.js ISR caching.
 * Use this in server components instead of useSanityQuery.
 */
export async function sanityFetch<T>(
  query: string,
  params?: Record<string, unknown>,
  revalidate: number | false = 60
): Promise<T> {
  return client.fetch<T>(query, params ?? {}, {
    next: { revalidate },
  })
}

const builder = imageUrlBuilder(client)

export function urlFor(source: any) {
  return builder.image(source)
}

// Optimized GROQ queries with specific field selection
export const homePageQuery = `*[_type == "homePage"][0] {
  title,
  hero {
    title,
    subtitle,
    backgroundImage {
      asset,
      crop,
      hotspot,
      "dimensions": asset->metadata.dimensions
    },
    backgroundImages[] {
      asset,
      crop,
      hotspot,
      "dimensions": asset->metadata.dimensions
    },
    primaryButton
  },
  mission {
    title,
    content,
    learnMoreLink
  },
  focusAreas {
    title,
    subtitle,
    focusAreas[] {
      title,
      description,
      icon,
      image
    }
  },
  events {
    title,
    subtitle,
    events[] {
      title,
      description,
      date,
      location,
      image,
      registrationLink
    }
  },
  forum {
    title,
    subtitle,
    description,
    ctaButton,
    backgroundImage
  },
  newsletter {
    title,
    subtitle,
    description,
    placeholderText,
    buttonText,
    backgroundImage
  },
  seo
}`

// GROQ query for the About page
export const aboutPageQuery = `*[_type == "aboutPage"][0] {
  title,
  hero {
    title,
    subtitle,
    image
  },
  history {
    title,
    content
  },
  objectives {
    title,
    objectives[] {
      title,
      description,
      icon
    }
  },
  principles {
    title,
    principles[] {
      title,
      description
    }
  },
  team {
    title,
    subtitle,
    members[] {
      name,
      position,
      bio,
      image
    }
  },
  cta {
    title,
    description,
    primaryButton,
    secondaryButton
  },
  seo
}`

// GROQ query for the Events page
export const eventsPageQuery = `*[_type == "eventsPage"][0] {
  title,
  hero {
    title,
    intro,
    availableResources[] {
      title,
      author
    }
  },
  upcomingEvents {
    title,
    events[] {
      title,
      description,
      startDate,
      endDate,
      location,
      isVirtual,
      timeZone,
      startTime,
      endTime,
      registrationRequired,
      registrationLink,
      image,
      featured
    }
  },
  pastEvents {
    title,
    subtitle,
    events[] {
      title,
      description,
      startDate,
      endDate,
      image,
      summaryLink,
      materialsLink,
      highlights
    }
  },
  hostEvent {
    title,
    description,
    ctaButton,
    image
  },
  seo
}`

// GROQ query for the Resources page
export const resourcesPageQuery = `*[_type == "resourcesPage"][0] {
  title,
  hero {
    title,
    subtitle,
    intro,
    availableResources[] {
      title,
      author
    }
  },
  searchSection {
    placeholder
  },
  featuredResources {
    title,
    subtitle,
    resources[] {
      title,
      description,
      type,
      authors,
      publicationDate,
      tags,
      readLink,
      downloadLink,
      fileSize,
      fileFormat,
      featured,
      thumbnail
    }
  },
  videos {
    title,
    subtitle,
    videoList[] {
      title,
      description,
      type,
      duration,
      speaker,
      date,
      thumbnail,
      videoUrl,
      transcriptLink,
      tags,
      featured,
      language,
      accessibility
    }
  },
  resourceCategories {
    title,
    subtitle,
    categories[] {
      title,
      description,
      icon,
      buttonText,
      resourceCount,
      action,
      targetPage
    }
  },
  submitResource {
    title,
    description,
    ctaButton,
    image
  },
  seo
}`

// GROQ query for the Forum page
export const forumPageQuery = `*[_type == "forumPage"][0] {
  title,
  hero {
    title,
    subtitle,
    ctaButton
  },
  searchSection {
    placeholder
  },
  popularDiscussions {
    title,
    discussions[] {
      title,
      description,
      tags,
      replyCount,
      participantCount,
      lastActivity,
      author {
        name,
        title,
        avatar
      },
      featured,
      category,
      link,
      status
    }
  },
  discussionCategories {
    title,
    subtitle,
    categories[] {
      title,
      description,
      discussionCount,
      action,
      targetPage,
      icon
    }
  },
  startDiscussion {
    title,
    description,
    ctaButton,
    image
  },
  seo
}`

// GROQ query for the Contact page
export const contactPageQuery = `*[_type == "contactPage"][0] {
  title,
  hero {
    title,
    subtitle
  },
  contactForm {
    title,
    description,
    successMessage {
      title,
      description
    },
    formFields {
      firstName {
        label,
        placeholder,
        required
      },
      lastName {
        label,
        placeholder,
        required
      },
      email {
        label,
        placeholder,
        required
      },
      subject {
        label,
        placeholder,
        required
      },
      message {
        label,
        placeholder,
        required,
        minHeight
      }
    },
    submitButton {
      text,
      loadingText
    }
  },
  contactInformation {
    title,
    description,
    contactMethods[] {
      type,
      icon,
      title,
      details,
      link
    },
    mapImage
  },
  faq {
    title,
    subtitle,
    questions[] {
      question,
      answer,
      category,
      featured
    }
  },
  seo
}`

export const eventsQuery = `*[_type == "homePage"][0].events.events[] {
  title,
  description,
  date,
  location,
  image,
  registrationLink
}`

export const focusAreasQuery = `*[_type == "homePage"][0].focusAreas.focusAreas[] {
  title,
  description,
  icon,
  image
}`

// GROQ query for the Current Topics page
export const currentTopicsPageQuery = `*[_type == "currentTopicsPage"][0] {
  hero {
    title,
    subtitle
  },
  topicsSection {
    title,
    subtitle
  },
  topics[] {
    title,
    description,
    categories,
    status,
    updated,
    icon,
    links[] {
      label,
      url
    }
  },
  cta {
    title,
    description,
    buttonText
  },
  seo
}`

// GROQ query for site-wide settings
export const siteSettingsQuery = `*[_type == "siteSettings"][0] {
  title,
  logo,
  navigation {
    menuItems[] {
      label,
      link,
      order
    }
  },
  footer {
    description,
    quickLinks {
      title,
      links[] {
        label,
        link
      }
    },
    contactInfo {
      title,
      email,
      phone,
      address
    },
    socialMedia {
      title,
      platforms[] {
        platform,
        url,
        enabled
      }
    },
    copyright
  },
  ctaButtons {
    signInButton {
      text,
      variant
    },
    joinUsButton {
      text,
      variant
    }
  }
}`
