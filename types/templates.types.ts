export interface NavLink {
  id: string;
  label: string;
  href: string;
  children?: NavLink[];
}

export interface HeaderData {
  logo: string;
  logoAlt: string;
  brandName?: string;
  navLinks: NavLink[];
  ctaLabel: string;
  ctaHref: string;
}

export interface HeroSlide {
  id: string;
  eyebrow: string;
  headlineLine1: string;
  headlineLine2: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  image: string;
  imageAlt: string;
}

export interface HeroData {
  eyebrow: string;
  headlineWhite: string;
  headlineAccent: string;
  subtitle: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  quickLinkLabel: string;
  quickLinkHref: string;
  image: string;
  imageAlt: string;
  slides?: HeroSlide[];
}

export interface AffiliationPartner {
  id: string;
  name: string;
  shortCode: string;
  logo?: string;
  category: string;
  recognition: string;
  description: string;
  websiteLabel: string;
  overview: string;
  approvedStreams: string[];
  verificationSteps: string[];
}

export interface AffiliationsData {
  eyebrow: string;
  titleWhite: string;
  titleAccent: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  detailCtaLabel: string;
  image?: string;
  imageAlt?: string;
  partners: AffiliationPartner[];
}

export interface AboutShowcaseItem {
  id: string;
  image: string;
  alt: string;
  styleLabel: string;
}

export interface AboutUsData {
  eyebrow: string;
  titleWhite: string;
  titleAccent: string;
  highlightBrand: string;
  paragraph1: string;
  paragraph2: string;
  extraParagraph?: string;
  ctaLabel: string;
  ctaHref: string;
  showcaseImages: AboutShowcaseItem[];
}

export interface ProgramItem {
  id: string;
  title: string;
  level: string;
  duration: string;
  affiliation: string;
  eligibility: string;
  description: string;
  overview: string;
  highlights: string[];
  careers: string[];
  image: string;
  alt: string;
}

export interface ServicesData {
  eyebrow: string;
  titleWhite: string;
  titleAccent: string;
  subtitle: string;
  viewAllLabel: string;
  viewAllHref: string;
  detailCtaLabel: string;
  items: ProgramItem[];
}

export interface WhyChooseFeature {
  id: string;
  icon: 'instructors' | 'styles' | 'batches' | 'supportive';
  title: string;
  description: string;
}

export interface WhyChooseUsData {
  eyebrow: string;
  titleWhite: string;
  titleAccent: string;
  tagline: string;
  bullets: string[];
  centerImage: string;
  centerImageAlt: string;
  features: WhyChooseFeature[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  qualification: string;
  department: string;
  experience: string;
  bio: string;
  officeHours: string;
  subjects: string[];
  image: string;
  alt: string;
}

export interface TeamData {
  eyebrow: string;
  titleWhite: string;
  titleAccent: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  profileCtaLabel: string;
  members: TeamMember[];
}

export interface GalleryItem {
  id: string;
  image: string;
  alt: string;
  caption: string;
  category: string;
}

export interface GalleryData {
  eyebrow: string;
  titleWhite: string;
  titleAccent: string;
  subtitle: string;
  ctaLabel?: string;
  ctaHref?: string;
  loadMoreLabel?: string;
  noMoreLabel?: string;
  items: GalleryItem[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FaqData {
  eyebrow: string;
  titleWhite: string;
  titleAccent: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  items: FaqItem[];
}

export interface ContactData {
  eyebrow: string;
  titleWhite: string;
  titleAccent: string;
  titleEnd: string;
  subtitle?: string;
  image: string;
  imageAlt: string;
  namePlaceholder: string;
  phonePlaceholder: string;
  emailPlaceholder: string;
  subjectPlaceholder: string;
  messagePlaceholder: string;
  submitLabel: string;
  successMessage: string;
  errorMessage: string;
}

export interface BreadcrumbPath {
  id: string;
  label: string;
  href?: string;
}

export interface PageBannerData {
  eyebrow: string;
  title: string;
  titleAccent: string;
  subtitle: string;
  bgImage?: string;
  bgImageAlt?: string;
  paths: BreadcrumbPath[];
}

export interface MissionVisionItem {
  id: string;
  title: string;
  description: string;
  points: string[];
}

export interface MissionVisionData {
  items: MissionVisionItem[];
}

export interface CoreValueItem {
  id: string;
  title: string;
  description: string;
}

export interface CoreValuesData {
  title: string;
  subtitle: string;
  values: CoreValueItem[];
}

export interface AboutPageData {
  banner: PageBannerData;
  missionVision: MissionVisionItem[];
  valuesTitle: string;
  valuesSubtitle: string;
  values: {
    id: string;
    title: string;
    description: string;
  }[];
}

export interface AdmissionsStep {
  id: string;
  stepNumber: string;
  title: string;
  description: string;
}

export interface ScholarshipTier {
  id: string;
  title: string;
  criteria: string;
  benefit: string;
}

export interface AdmissionsPageData {
  banner: PageBannerData;
  stepsEyebrow: string;
  stepsTitle: string;
  stepsTitleAccent: string;
  steps: AdmissionsStep[];
  scholarshipsEyebrow: string;
  scholarshipsTitle: string;
  scholarshipsTitleAccent: string;
  scholarships: ScholarshipTier[];
}

export interface CertificateShowcaseItem {
  id: string;
  title: string;
  issuer: string;
  image: string;
  alt: string;
}

export interface AffiliationsPageData {
  banner: PageBannerData;
  verificationTitle: string;
  verificationSubtitle: string;
  verificationPoints: string[];
  backLabel: string;
  streamsTitle: string;
  stepsTitle: string;
  notFoundTitle: string;
  notFoundSubtitle: string;
  certificates?: CertificateShowcaseItem[];
}

export interface ProgramsPageData {
  banner: PageBannerData;
  filterAllLabel: string;
  applyButtonLabel: string;
  backToProgramsLabel: string;
  affiliationLabel: string;
  durationLabel: string;
  eligibilityLabel: string;
  highlightsTitle: string;
  careersTitle: string;
  notFoundTitle: string;
  notFoundSubtitle: string;
}

export interface FacultyPageData {
  banner: PageBannerData;
  backLabel: string;
  departmentLabel: string;
  experienceLabel: string;
  officeHoursLabel: string;
  subjectsTitle: string;
  notFoundTitle: string;
  notFoundSubtitle: string;
}

export interface ContactPageData {
  banner: PageBannerData;
  officeHoursTitle: string;
  officeHours: string;
  helplineTitle: string;
  helplineNote: string;
}

export interface InfoCardItem {
  id: string;
  badge: string;
  title: string;
  meta: string;
  description: string;
  points: string[];
  image?: string;
  imageAlt?: string;
}

export interface InfoSectionPageData {
  banner: PageBannerData;
  introTitle: string;
  introSubtitle: string;
  ctaLabel: string;
  ctaHref: string;
  items: InfoCardItem[];
}

export interface BlogArticle {
  id: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  title: string;
  excerpt: string;
  paragraphs: string[];
  takeaways: string[];
  image: string;
  alt: string;
}

export interface BlogPageData {
  banner: PageBannerData;
  homeEyebrow: string;
  homeTitleWhite: string;
  homeTitleAccent: string;
  homeSubtitle: string;
  viewAllLabel: string;
  readMoreLabel: string;
  backLabel: string;
  takeawaysTitle: string;
  moreArticlesTitle: string;
  notFoundTitle: string;
  notFoundSubtitle: string;
  articles: BlogArticle[];
}

export interface LegalSection {
  id: string;
  heading: string;
  body: string;
}

export interface LegalPageData {
  banner: PageBannerData;
  lastUpdated: string;
  sections: LegalSection[];
}

export interface SitemapGroup {
  id: string;
  title: string;
  description: string;
  links: NavLink[];
}

export interface SitemapPageData {
  banner: PageBannerData;
  groups: SitemapGroup[];
}

export interface NotFoundPageData {
  codeLabel: string;
  eyebrow: string;
  title: string;
  description: string;
  homeCtaLabel: string;
  homeCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  quickLinksTitle: string;
  quickLinks: NavLink[];
}

export interface ThankYouPageData {
  banner: PageBannerData;
  badge: string;
  title: string;
  description: string;
  nextStepsTitle: string;
  nextSteps: string[];
  homeCtaLabel: string;
  homeCtaHref: string;
  programsCtaLabel: string;
  programsCtaHref: string;
}

export interface SocialLinkItem {
  id: string;
  platform: 'facebook' | 'instagram' | 'youtube' | 'linkedin';
  label: string;
  href: string;
}

export interface FooterData {
  logo: string;
  logoAlt: string;
  brandName?: string;
  taglineWhite: string;
  taglineAccent: string;
  quickLinksTitle: string;
  quickLinks: NavLink[];
  addressTitle: string;
  address: string;
  emailTitle: string;
  email: string;
  emailHref: string;
  phoneTitle: string;
  phone: string;
  phoneHref: string;
  socialLinks: SocialLinkItem[];
  copyrightPrefix: string;
  copyrightBrand: string;
  copyrightSuffix: string;
  poweredByPrefix: string;
  poweredByLabel: string;
  poweredByUrl: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  program: string;
  quote: string;
  rating: number;
}

export interface TestimonialsData {
  eyebrow: string;
  titleWhite: string;
  titleAccent: string;
  subtitle: string;
  items: TestimonialItem[];
}

export interface EventItem {
  id: string;
  category: string;
  date: string;
  time: string;
  location: string;
  instructor: string;
  spots: string;
  title: string;
  excerpt: string;
  overview: string;
  highlights: string[];
  image: string;
  alt: string;
}

export interface EventsPageData {
  banner: PageBannerData;
  introTitle: string;
  introSubtitle: string;
  detailCtaLabel: string;
  bookCtaLabel: string;
  backLabel: string;
  dateLabel: string;
  timeLabel: string;
  locationLabel: string;
  instructorLabel: string;
  spotsLabel: string;
  highlightsTitle: string;
  notFoundTitle: string;
  notFoundSubtitle: string;
  items: EventItem[];
}

export interface ThemeConfig {
  fontFamily: string;
  displayFontFamily: string;
}

export interface FitnessYogaSections {
  Header: { variants: { FitnessYogaHeader: HeaderData } };
  Hero: { variants: { FitnessYogaHero: HeroData } };
  Certifications: { variants: { FitnessYogaCertifications: AffiliationsData } };
  AboutUs: { variants: { FitnessYogaAboutUs: AboutUsData } };
  Classes: { variants: { FitnessYogaClasses: ServicesData } };
  WhyChooseUs: { variants: { FitnessYogaWhyChooseUs: WhyChooseUsData } };
  Instructors: { variants: { FitnessYogaInstructors: TeamData } };
  Gallery: { variants: { FitnessYogaGallery: GalleryData } };
  GalleryPage: { variants: { FitnessYogaGalleryPage: PageBannerData } };
  Testimonials: { variants: { FitnessYogaTestimonials: TestimonialsData } };
  Faq: { variants: { FitnessYogaFaq: FaqData } };
  Contact: { variants: { FitnessYogaContact: ContactData } };
  AboutPage: { variants: { FitnessYogaAboutPage: AboutPageData } };
  MissionVision: { variants: { FitnessYogaMissionVision: MissionVisionData } };
  CoreValues: { variants: { FitnessYogaCoreValues: CoreValuesData } };
  CertificationsPage: { variants: { FitnessYogaCertificationsPage: AffiliationsPageData } };
  ClassesPage: { variants: { FitnessYogaClassesPage: ProgramsPageData } };
  InstructorsPage: { variants: { FitnessYogaInstructorsPage: FacultyPageData } };
  MembershipPage: { variants: { FitnessYogaMembershipPage: AdmissionsPageData } };
  ContactPage: { variants: { FitnessYogaContactPage: ContactPageData } };
  TransformationsPage: { variants: { FitnessYogaTransformationsPage: InfoSectionPageData } };
  AssessmentsPage: { variants: { FitnessYogaAssessmentsPage: InfoSectionPageData } };
  SchedulePage: { variants: { FitnessYogaSchedulePage: InfoSectionPageData } };
  WorkshopsPage: { variants: { FitnessYogaWorkshopsPage: InfoSectionPageData } };
  EventsPage: { variants: { FitnessYogaEventsPage: EventsPageData } };
  CommunityPage: { variants: { FitnessYogaCommunityPage: InfoSectionPageData } };
  ResourcesPage: { variants: { FitnessYogaResourcesPage: InfoSectionPageData } };
  RetreatsPage: { variants: { FitnessYogaRetreatsPage: InfoSectionPageData } };
  MindfulnessPage: { variants: { FitnessYogaMindfulnessPage: InfoSectionPageData } };
  DownloadsPage: { variants: { FitnessYogaDownloadsPage: InfoSectionPageData } };
  FaqPage: { variants: { FitnessYogaFaqPage: PageBannerData } };
  BlogPage: { variants: { FitnessYogaBlogPage: BlogPageData } };
  PrivacyPage: { variants: { FitnessYogaPrivacyPage: LegalPageData } };
  TermsPage: { variants: { FitnessYogaTermsPage: LegalPageData } };
  SitemapPage: { variants: { FitnessYogaSitemapPage: SitemapPageData } };
  NotFoundPage: { variants: { FitnessYogaNotFoundPage: NotFoundPageData } };
  ThankYouPage: { variants: { FitnessYogaThankYouPage: ThankYouPageData } };
}

export interface PageComponentRef {
  key: keyof FitnessYogaSections;
  component: string;
}

export interface FitnessYogaTemplateData {
  common: {
    theme: ThemeConfig;
    Footer: FooterData;
  };
  categories: {
    FitnessYoga: {
      sections: FitnessYogaSections;
    };
  };
  pages: Record<string, { components: PageComponentRef[] }>;
}
