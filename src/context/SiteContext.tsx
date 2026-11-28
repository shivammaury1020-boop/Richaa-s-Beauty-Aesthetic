import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import {
  INITIAL_BUSINESS_CONFIG,
  INITIAL_GALLERY,
  INITIAL_QUALIFICATIONS,
  INITIAL_REVIEWS,
  INITIAL_SERVICES,
  INITIAL_WEBSITE_CONTENT,
} from '../data/initialData';
import {
  createPublicEnquiry,
  subscribeBusinessSettings,
  subscribeGallery,
  subscribeQualifications,
  subscribeReviews,
  subscribeServices,
} from '../services/firestoreRepository';
import type {
  AppRoute,
  BusinessConfig,
  ClientReview,
  ContactEnquiry,
  GalleryItem,
  QualificationRecord,
  TreatmentService,
  WebsiteContent,
} from '../types/site';
import {
  ContactFormInput,
  pathToRoute,
  routeToPath,
} from '../utils/siteLogic';

interface BookingModalState {
  open: boolean;
  treatmentName?: string;
}

interface SiteContextValue {
  route: AppRoute;
  navigate: (nextRoute: AppRoute) => void;
  services: TreatmentService[];
  gallery: GalleryItem[];
  qualifications: QualificationRecord[];
  reviews: ClientReview[];
  businessConfig: BusinessConfig;
  websiteContent: WebsiteContent;
  bookingModal: BookingModalState;
  openBookingModal: (treatmentName?: string) => void;
  closeBookingModal: () => void;
  submitEnquiry: (input: ContactFormInput) => Promise<ContactEnquiry>;
}

const SiteContext = createContext<SiteContextValue | null>(null);

function getInitialRoute(): AppRoute {
  if (typeof window === 'undefined') return { page: 'home' };
  return pathToRoute(window.location.pathname, window.location.search);
}

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [route, setRoute] = useState<AppRoute>(getInitialRoute);
  const [services, setServices] = useState<TreatmentService[]>(INITIAL_SERVICES);
  const [gallery, setGallery] = useState<GalleryItem[]>(INITIAL_GALLERY);
  const [qualifications, setQualifications] = useState<QualificationRecord[]>(
    INITIAL_QUALIFICATIONS
  );
  const [reviews, setReviews] = useState<ClientReview[]>(INITIAL_REVIEWS);
  const [businessConfig, setBusinessConfig] = useState<BusinessConfig>(
    INITIAL_BUSINESS_CONFIG
  );
  const [websiteContent] = useState<WebsiteContent>(INITIAL_WEBSITE_CONTENT);
  const [bookingModal, setBookingModal] = useState<BookingModalState>({
    open: false,
  });

  const navigate = useCallback((nextRoute: AppRoute) => {
    setRoute(nextRoute);
    const targetPath = routeToPath(nextRoute);
    if (typeof window !== 'undefined') {
      if (window.location.pathname + window.location.search !== targetPath) {
        window.history.pushState({}, '', targetPath);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  // Normalize unknown or removed paths (such as /admin) cleanly to /
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const expectedPath = routeToPath(route);
    const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';
    if (route.page === 'home' && currentPath !== '/') {
      window.history.replaceState({}, '', expectedPath);
    }
  }, [route]);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(pathToRoute(window.location.pathname, window.location.search));
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const pageTitles: Record<AppRoute['page'], string> = {
      home: `${businessConfig.brandName} | Luxury Beauty & Aesthetics Salon`,
      about: `About Us | ${businessConfig.brandName}`,
      services: `Treatments & Services | ${businessConfig.brandName}`,
      'service-detail': `Treatment Details | ${businessConfig.brandName}`,
      gallery: `Gallery | ${businessConfig.brandName}`,
      pricing: `Pricing | ${businessConfig.brandName}`,
      reviews: `Client Reviews | ${businessConfig.brandName}`,
      contact: `Contact Us | ${businessConfig.brandName}`,
      'privacy-policy': `Privacy Policy | ${businessConfig.brandName}`,
      'terms-and-conditions': `Terms & Conditions | ${businessConfig.brandName}`,
    };
    document.title = pageTitles[route.page];
  }, [route, businessConfig.brandName]);

  // Public Firestore subscriptions (services, gallery, reviews, qualifications, settings)
  useEffect(() => {
    const unsubSettings = subscribeBusinessSettings((cfg) => {
      setBusinessConfig(cfg);
    });
    const unsubServices = subscribeServices((list) => {
      setServices(list);
    });
    const unsubGallery = subscribeGallery((list) => {
      setGallery(list);
    });
    const unsubReviews = subscribeReviews((list) => {
      setReviews(list);
    });
    const unsubQualifications = subscribeQualifications((list) => {
      setQualifications(list);
    });

    return () => {
      unsubSettings();
      unsubServices();
      unsubGallery();
      unsubReviews();
      unsubQualifications();
    };
  }, []);

  const openBookingModal = useCallback((treatmentName?: string) => {
    setBookingModal({ open: true, treatmentName });
  }, []);

  const closeBookingModal = useCallback(() => {
    setBookingModal({ open: false });
  }, []);

  const submitEnquiry = useCallback(async (input: ContactFormInput) => {
    return await createPublicEnquiry({
      fullName: input.fullName,
      email: input.email,
      phone: input.phone,
      treatmentInterest: input.treatmentInterest,
      message: input.message,
    });
  }, []);

  return (
    <SiteContext.Provider
      value={{
        route,
        navigate,
        services,
        gallery,
        qualifications,
        reviews,
        businessConfig,
        websiteContent,
        bookingModal,
        openBookingModal,
        closeBookingModal,
        submitEnquiry,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite(): SiteContextValue {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error('useSite must be used inside SiteProvider');
  }
  return ctx;
}
