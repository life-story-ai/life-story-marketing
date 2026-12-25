import type { SourceLocale, ImpactPageContent, Locale } from './types';
import { pathsInEveryLanguage } from '../lib/i18n';
import { translatedPages } from './translated-pages';

const impactContent: Record<SourceLocale, ImpactPageContent> = {
  en: {
    locale: 'en',
    path: '/impact',
    title: 'Impact',
    description:
      "Writing one's story, whether it's an autobiography, a family memoir, a diary, a travelogue or the story of a birth or encounter, has many documented benefits for mental health, social ties and the preservation of cultural heritage.",
    seoTitle: 'We have a positive impact | Life Story AI',
    seoDescription:
      'Discover how Life Story AI supports mental health, intergenerational understanding, social connection, and cultural heritage through storytelling.',
    heroTitle: 'We are an impact-driven startup',
    introHtml:
      "Writing one's story - whether it's an autobiography, a family memoir, a diary, a travelogue or the story of a birth or encounter - has many documented benefits. Whether for <strong>mental health</strong>, <strong>social ties</strong> or the preservation of <strong>cultural heritage</strong>.",
    benefits: [
      {
        title: 'Psychological well-being',
        description:
          'several studies show that expressive writing (life stories, diaries, etc.) has tangible effects on mental health.',
        image: 'impactPsychologicalWellBeing',
        alt: 'Illustration representing psychological well-being',
      },
      {
        title: 'Intergenerational understanding',
        description:
          'the writing and transmission of life stories plays a key role in intergenerational dialogue, strengthening intergenerational solidarity.',
        image: 'impactIntergenerationalUnderstanding',
        alt: 'Illustration representing intergenerational understanding',
      },
      {
        title: 'Social connection',
        description:
          'sharing personal stories with others (family, friends or groups) creates common ground and a shared history with those closest to you.',
        image: 'impactSocialConnection',
        alt: 'Illustration representing social connection',
      },
      {
        title: 'Preservation of cultural heritage',
        description:
          'writing life stories contributes to collective memory and the preservation of intangible cultural heritage.',
        image: 'impactCulturalHeritage',
        alt: 'Illustration representing the preservation of cultural heritage',
      },
    ],
    bodyHtml: `
      <p>The United Nations Sustainable Development Goals (SDGs) are a global blueprint for a more just and sustainable future. At Life Story AI, we are proud that our core mission aligns directly with the specific targets of several of these goals, turning each personal story into a contribution to collective progress.</p>
      <p><strong>Here is how we fit into this global framework</strong>:</p>
      <h3>SDG 3: Good Health and Well-being</h3>
      <p>Target 3.4 aims to "by 2030, reduce by one third premature mortality from non-communicable diseases through prevention and treatment and promote mental health and well-being."<br>Our contribution: By offering a tool for expressive writing, Life Story AI actively participates in promoting mental health and well-being. Documenting one's life journey is a recognized method for improving emotional health, clarifying thoughts, and mitigating the effects of stress and isolation.</p>
      <h3>SDG 11: Sustainable Cities and Communities</h3>
      <p>Target 11.4 is explicit: "Strengthen efforts to protect and safeguard the world's cultural and natural heritage."<br>Our contribution: We directly address this target by providing a modern, accessible way to preserve the intangible cultural heritage embodied in life stories. Each recorded story is a facet of our collective memory, safeguarded and protected for future generations.</p>
      <h3>SDG 10: Reduced Inequalities</h3>
      <p>Target 10.2 aims to "by 2030, empower and promote the social, economic and political inclusion of all, irrespective of age, sex, disability, race, ethnicity, origin, religion or economic or other status."<br>Our contribution: Our platform gives a voice to everyone, especially older adults whose stories hold invaluable wisdom. By facilitating intergenerational dialogue and the sharing of experiences, we combat isolation and work towards a more inclusive society where every individual, regardless of age, is valued.</p>
      <h3>SDG 4: Quality Education</h3>
      <p>Target 4.7 aims to ensure that all learners acquire the knowledge and skills needed to promote sustainable development, including through "promotion of a culture of peace and non-violence, global citizenship and appreciation of cultural diversity and of culture's contribution to sustainable development."<br>Our contribution: The life stories generated with our AI become unique educational resources. They offer authentic perspectives on history, culture, and human values, fostering a deeper understanding of the world and a direct appreciation for cultural diversity.</p>
    `,
    cta: {
      title: 'We are a mission-led startup focused on creating positive social and health impact through storytelling',
      subtitle: 'The Benefits of Writing Life Stories',
      label: 'Read the full article on our blog',
      href: '/blog/benefits-of-writing-life-stories',
    },
  },
  fr: {
    locale: 'fr',
    path: '/fr/impact',
    title: 'Impact',
    description:
      "Écrire son histoire – qu'il s'agisse d'une autobiographie, de mémoires familiales, d'un journal intime, d'un carnet de voyage ou de l'histoire d'une naissance ou d'une rencontre – présente de nombreux avantages documentés, qu'il s'agisse de santé mentale, de lien social ou de préservation du patrimoine culturel.",
    seoTitle: 'Nous sommes une startup à impact | Life Story AI',
    seoDescription:
      'Découvrez comment Life Story AI soutient la santé mentale, le dialogue intergénérationnel, le lien social et le patrimoine culturel grâce aux récits de vie.',
    heroTitle: 'Nous sommes une startup à impact',
    introHtml:
      "Écrire son histoire – qu'il s'agisse d'une autobiographie, de mémoires familiales, d'un journal intime, d'un carnet de voyage ou de l'histoire d'une naissance ou d'une rencontre – présente de nombreux avantages documentés, qu'il s'agisse de santé mentale, de lien social ou de préservation du patrimoine culturel.",
    benefits: [
      {
        title: 'Bien-être psychologique',
        description:
          "Plusieurs études montrent que l'écriture expressive (récits de vie, journaux intimes, etc.) a des effets tangibles sur la santé mentale.",
        image: 'impactPsychologicalWellBeing',
        alt: 'Illustration représentant le bien-être psychologique',
      },
      {
        title: 'Compréhension intergénérationnelle',
        description:
          "L'écriture et la transmission des récits de vie jouent un rôle clé dans le dialogue intergénérationnel, le renforcement de la solidarité intergénérationnelle et la promotion de l'égalité entre les hommes et les femmes.",
        image: 'impactIntergenerationalUnderstanding',
        alt: 'Illustration représentant la compréhension intergénérationnelle',
      },
      {
        title: 'Lien social',
        description:
          "Le fait de partager des histoires personnelles avec d'autres (famille, amis ou groupes) crée un terrain d'entente et une histoire commune avec les personnes les plus proches.",
        image: 'impactSocialConnection',
        alt: 'Illustration représentant le lien social',
      },
      {
        title: 'Préservation du patrimoine culturel',
        description:
          "L'écriture de récits de vie contribue à la mémoire collective et à la préservation du patrimoine culturel immatériel.",
        image: 'impactCulturalHeritage',
        alt: 'Illustration représentant la préservation du patrimoine culturel',
      },
    ],
    bodyHtml: `
      <p>Les Objectifs de développement durable (ODD) des Nations unies constituent un plan d'action mondial pour un avenir plus juste et durable.</p>
      <p>Chez Life Story AI, nous sommes fiers que notre mission principale s'aligne directement avec les cibles spécifiques de plusieurs de ces objectifs, transformant chaque histoire personnelle en une contribution au progrès collectif.</p>
      <p>Voici comment nous nous inscrivons dans ce cadre mondial :</p>
      <h3>ODD 3 : Bonne santé et bien-être</h3>
      <p>La cible 3.4 vise à « d'ici à 2030, réduire d'un tiers, par la prévention et le traitement, le taux de mortalité prématurée due à des maladies non transmissibles et promouvoir la santé mentale et le bien-être ».<br>Notre contribution : en proposant un outil d'écriture expressive, Life Story AI participe activement à la promotion de la santé mentale et du bien-être. Documenter son parcours de vie est une méthode reconnue pour améliorer la santé émotionnelle, clarifier ses pensées et atténuer les effets du stress et de l'isolement.</p>
      <h3>ODD 11 : Villes et communautés durables</h3>
      <p>La cible 11.4 est très explicite : « Renforcer les efforts de protection et de sauvegarde du patrimoine culturel et naturel mondial ».<br>Notre contribution : nous contribuons directement à cet objectif en offrant un moyen moderne et accessible de préserver le patrimoine culturel immatériel que représentent les récits de vie. Chaque histoire enregistrée est une facette de la mémoire collective qui est ainsi sauvegardée et protégée pour les générations futures.</p>
      <h3>ODD 10 : Inégalités réduites</h3>
      <p>La cible 10.2 a pour but, « d'ici à 2030, d'autonomiser toutes les personnes et de favoriser leur intégration sociale, économique et politique, indépendamment de leur âge, de leur sexe, de leur handicap, de leur race, de leur appartenance ethnique, de leurs origines, de leur religion ou de leur statut économique ou autre ».<br>Notre contribution : notre plateforme donne une voix à chacun, notamment aux aînés dont les histoires sont une source de sagesse inestimable. En facilitant le dialogue intergénérationnel et le partage d'expériences, nous luttons contre l'isolement et œuvrons pour une société plus inclusive où chaque individu, quel que soit son âge, est valorisé.</p>
      <h3>ODD 4 : Éducation de qualité</h3>
      <p>La cible 4.7 vise à faire en sorte que tous les élèves acquièrent les connaissances et compétences nécessaires pour promouvoir le développement durable, notamment par « la promotion d'une culture de paix et de non-violence, de la citoyenneté mondiale et de l'appréciation de la diversité culturelle et de la contribution de la culture au développement durable ».<br>Notre contribution : les récits de vie créés avec notre IA deviennent des ressources éducatives uniques. Ils offrent des perspectives authentiques sur l'histoire, la culture et les valeurs humaines, favorisant une meilleure compréhension du monde et une appréciation directe de la diversité culturelle.</p>
    `,
    cta: {
      title: 'Nous sommes une startup qui vise un impact social et sanitaire positif par le récit',
      subtitle: "Les bienfaits de l'écriture de récits de vie",
      label: "Lire l'article complet sur notre blog",
      href: '/fr/blog/benefits-of-writing-life-stories',
    },
  },
};

export function getImpactPageContent(locale: Locale): ImpactPageContent {
  const languagePaths = pathsInEveryLanguage('/impact');
  if (locale === 'en' || locale === 'fr') return { ...impactContent[locale], languagePaths };

  const english = impactContent.en;
  const { impact } = translatedPages[locale];
  return {
    ...impact,
    locale,
    path: languagePaths[locale]!,
    languagePaths,
    benefits: english.benefits.map((benefit, index) => ({ ...impact.benefits[index], image: benefit.image })),
    cta: { ...impact.cta, href: english.cta.href },
  };
}
