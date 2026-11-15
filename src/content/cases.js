import { PROJECTS } from '../constants';

/**
 * cases.js — Task 2 rail card data. Card copy is pinned verbatim by the
 * redesign brief; no URLs live here.
 *
 * DudhWala privacy is data-driven from the frozen constants (never hardcoded):
 * PROJECTS carries github: null for it, so we match via !project.github and
 * render the `Private · Live` chip with zero anchors on the card.
 */
const dudhwala = PROJECTS.find((p) => p.title === 'DudhWala');
const dudhwalaPrivate = !dudhwala?.github;

// Rail card copy. No production claims; DudhWala stays private-repo and unverified,
// exactly as its case page marks it.
export const CASES = {
  fisherman: {
    slug: 'fisherman',
    visual: 'GO, CAUTION or NO-GO. Kerala coast.',
    chips: ['AI agent, 2026', '9-node LangGraph'],
    title: 'Fisherman Safety Agent',
    blurb: 'Live ocean data, ranked fishing zones, Malayalam voice advisories.',
    // Living card visual rendered with Raea (see public/media/cards/).
    // Video is muted, decorative and silent for screen readers.
    media: {
      video: {
        src: '/media/cards/fisherman.mp4',
        type: 'video/mp4',
        poster: '/media/cards/fisherman-320.webp',
        width: 840,
        height: 440,
      },
      posterAlt: 'Editorial illustration: a fishing vessel on a teal Kerala coast with a rotating sonar sweep and passing blips.',
    },
  },
  dudhwala: {
    slug: 'dudhwala',
    visual: 'Dairy delivery, door to door',
    chips: dudhwalaPrivate
      ? ['Private repo', 'Expo and Supabase']
      : ['Expo and Supabase', 'Dairy ops'],
    title: 'DudhWala',
    blurb: 'Shops, drivers, GPS-tagged deliveries, payments and PDF reports.',
    media: {
      video: {
        src: '/media/cards/dudhwala.mp4',
        type: 'video/mp4',
        poster: '/media/cards/dudhwala-320.webp',
        width: 840,
        height: 440,
      },
      posterAlt: 'Editorial illustration of a paper delivery map with a dashed route, shop markers and two milk bottles riding the route.',
    },
  },
  coderag: {
    slug: 'coderag',
    visual: 'Ask any codebase anything',
    chips: ['RAG, 2025', 'ChromaDB and rerank'],
    title: 'CodeRAG',
    blurb: 'Multi-repo code Q&A with AST chunking and hybrid search.',
    media: {
      video: {
        src: '/media/cards/coderag.mp4',
        type: 'video/mp4',
        poster: '/media/cards/coderag-320.webp',
        width: 840,
        height: 440,
      },
      posterAlt: 'Editorial illustration of a code index: code strips feeding a branching AST tree into a highlighted context panel.',
    },
  },
  salespilot: {
    slug: 'salespilot',
    visual: 'Leads in, outreach out',
    chips: ['Agent, 2025', 'LangGraph and Postgres'],
    title: 'SalesPilot AI',
    blurb: 'Lead analysis and reviewed outreach over FastAPI and Docker.',
    media: {
      video: {
        src: '/media/cards/salespilot.mp4',
        type: 'video/mp4',
        poster: '/media/cards/salespilot-320.webp',
        width: 840,
        height: 440,
      },
      posterAlt: 'Editorial illustration of the SalesPilot pipeline: a lead card, five workflow stations, and an outreach document assembling from paper strips with a hand-drawn signature.',
    },
  },
  fakereview: {
    slug: 'fakereview',
    visual: 'Fake or original?',
    chips: ['ML, 2025', '86.7% CV accuracy'],
    title: 'Fake Review Detector',
    blurb: 'Logistic-regression classifier served over FastAPI.',
    media: {
      video: {
        src: '/media/cards/fake-review.mp4',
        type: 'video/mp4',
        poster: '/media/cards/fake-review-320.webp',
        width: 840,
        height: 440,
      },
      posterAlt: 'Editorial illustration of a review card whose highlighted tokens flow into a TF-IDF weight-bar panel beside the FAKE and ORIGINAL labels.',
    },
  },
  bingetime: {
    slug: 'bingetime',
    visual: 'Your private show and movie tracker',
    chips: ['Mobile app, Expo', 'Supabase'],
    title: 'BingeTime',
    blurb: 'Private show and movie tracker. TMDb-backed discovery, six themes.',
    media: {
      video: {
        src: '/media/cards/bingetime.mp4',
        type: 'video/mp4',
        poster: '/media/cards/bingetime-320.webp',
        width: 840,
        height: 440,
      },
      posterAlt: 'Editorial illustration of three poster cards, MOVIES, SHOWS and DISCOVER, in the BingeTime collage.',
    },
  },
};

// Rail groupings (verbatim from the brief).
export const FEATURED = ['fisherman', 'dudhwala', 'coderag'];
export const MORE = ['salespilot', 'fakereview', 'bingetime'];
