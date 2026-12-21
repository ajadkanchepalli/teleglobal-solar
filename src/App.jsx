import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Sun,
  ShieldCheck,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  CheckCircle2,
  Building2,
  Factory,
  Home,
  Zap,
  BatteryCharging,
  Layers,
  Award,
  Users,
  Wrench,
  FileCheck2,
  Headphones,
  Handshake,
  ExternalLink,
  MessageCircle,
  Play,
  Star,
  CheckSquare,
  Square,
  Compass,
  Droplets,
  Cable,
  Maximize2,
  AlertCircle,
  ChevronRight,
  Sparkles,
  Globe,
  Send
} from 'lucide-react';

// ============================================================================
// SCROLL-REVEAL ANIMATION COMPONENT (IntersectionObserver + Reduced Motion)
// ============================================================================

function RevealOnScroll({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    const node = ref.current;
    if (node) observer.observe(node);
    return () => {
      if (node) observer.unobserve(node);
    };
  }, []);

  const transformClass =
    direction === 'up'
      ? 'translate-y-7'
      : direction === 'left'
      ? '-translate-x-7'
      : direction === 'right'
      ? 'translate-x-7'
      : '';

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out will-change-transform ${
        isVisible ? 'opacity-100 translate-y-0 translate-x-0' : `opacity-0 ${transformClass}`
      } ${className}`}
    >
      {children}
    </div>
  );
}

// ============================================================================
// DATA-DRIVEN CONTENT CONFIGURATION (Easily updatable for TGNE divisions)
// ============================================================================

const CONTACT_INFO = {
  company: 'Teleglobal Network Enterprises',
  shortName: 'TGNE',
  domain: 'tgne.in',
  email: 'sugeeshkumar@tgne.in',
  phonePrimary: '+91 99949 73211',
  phoneSecondary: '+91 95000 73302',
  whatsappNumber: '919994973211',
  address: 'No. 2, Thirumalai Nagar 4th Street, Madambakkam, Chennai – 600126, Tamil Nadu, India',
  mapEmbedUrl:
    'https://www.google.com/maps?q=Madambakkam,+Chennai,+Tamil+Nadu+600126&output=embed',
};

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Solar Solutions', href: '#solutions' },
  { label: 'Products & Brands', href: '#brands' },
  { label: 'Projects', href: '#projects' },
  { label: 'Large-Scale Projects', href: '#large-scale' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact Us', href: '#contact' },
];

const SCROLL_STAGES = [
  {
    id: 1,
    step: '01',
    title: 'The Sun',
    subtitle: 'Golden Hour Over Solar Arrays',
    description:
      'Harnessing India’s abundant solar irradiance through precision-oriented arrays designed for maximum annual kWh yield and long-term degradation resilience.',
    image:
      'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1800&q=85',
    stat: '300+ Sunny Days / Year',
  },
  {
    id: 2,
    step: '02',
    title: 'The Engineering',
    subtitle: 'Structural Mounting & Civil Execution',
    description:
      'Hot-dip galvanized elevated structures, non-penetrating RCC ballast systems, and wind-load-rated anchoring engineered to protect terrace waterproofing.',
    image:
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1800&q=85',
    stat: 'IS-Standard Wind Load Design',
  },
  {
    id: 3,
    step: '03',
    title: 'The Technology',
    subtitle: 'Monocrystalline PV Glass & Smart Inverters',
    description:
      'Tier-1 Mono-PERC and Bifacial solar modules paired with high-efficiency string and hybrid inverters featuring real-time MPPT optimization.',
    image:
      'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1800&q=85',
    stat: 'Up to 22.5% Module Efficiency',
  },
  {
    id: 4,
    step: '04',
    title: 'The Grid',
    subtitle: 'DC-to-AC Conversion & Net Metering',
    description:
      'Seamless synchronization with EB/utility grids, bi-directional net-metering compliance, DC/AC surge protection, and intelligent lithium storage.',
    image:
      'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1800&q=85',
    stat: 'Bi-Directional Grid Sync',
  },
  {
    id: 5,
    step: '05',
    title: 'The Scale',
    subtitle: 'Commercial, Institutional & MW-Scale Plants',
    description:
      'From residential rooftops to industrial manufacturing plants and utility-scale solar parks delivered in collaboration with proven EPC partners.',
    image:
      'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1800&q=85',
    stat: 'kW to MW-Scale Execution',
  },
];

const SOLAR_SOLUTIONS = [
  {
    id: 'residential',
    title: 'Residential Rooftop Solar',
    category: 'On-Grid / Hybrid',
    description:
      'Clean, aesthetic rooftop solar systems for villas and independent homes with full PM Surya Ghar subsidy and net-metering support.',
    image:
      'https://images.unsplash.com/photo-1558449028-b53a39d100fc?auto=format&fit=crop&w=1000&q=80',
    icon: Home,
  },
  {
    id: 'commercial',
    title: 'Commercial Solar Solutions',
    category: 'IT Parks, Schools & Hospitals',
    description:
      'Reduce daytime electricity tariffs and meet ESG goals for offices, educational campuses, retail spaces, and commercial buildings.',
    image:
      'https://images.unsplash.com/photo-1497440001374-f26997328c1b?auto=format&fit=crop&w=1000&q=80',
    icon: Building2,
  },
  {
    id: 'industrial',
    title: 'Industrial Solar Installations',
    category: 'Factories & Warehouses',
    description:
      'High-capacity sheet-roof and RCC solar plants engineered for manufacturing units, warehouses, and heavy industrial loads.',
    image:
      'https://images.unsplash.com/photo-1592833159155-c62df1b65634?auto=format&fit=crop&w=1000&q=80',
    icon: Factory,
  },
  {
    id: 'ongrid',
    title: 'On-Grid Solar Systems',
    category: 'Grid-Tied Net Metering',
    description:
      'Cost-effective grid-synchronized systems that export surplus solar power to the utility grid for maximum bill reduction.',
    image:
      'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1000&q=80',
    icon: Zap,
  },
  {
    id: 'offgrid',
    title: 'Off-Grid Solar Systems',
    category: 'Battery Backup',
    description:
      'Independent power generation with deep-cycle or lithium battery banks for remote locations or areas with frequent power outages.',
    image:
      'https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=1000&q=80',
    icon: BatteryCharging,
  },
  {
    id: 'hybrid',
    title: 'Hybrid Solar Systems',
    category: 'Grid + Storage Intelligence',
    description:
      'Best of both worlds—enjoy net-metering savings during normal grid availability and seamless battery backup during outages.',
    image:
      'https://images.unsplash.com/photo-1548337138-e87d889cc369?auto=format&fit=crop&w=1000&q=80',
    icon: Layers,
  },
  {
    id: 'carport',
    title: 'Solar Carport & Elevated Structures',
    category: 'Dual-Use Architecture',
    description:
      'Weather-protected parking canopies and high-rise elevated terrace structures that maximize usable space beneath solar panels.',
    image:
      'https://images.unsplash.com/photo-1595437193398-f24279553f4f?auto=format&fit=crop&w=1000&q=80',
    icon: Maximize2,
  },
  {
    id: 'groundmount',
    title: 'Large-Scale Ground-Mounted Solar',
    category: 'Open Access & Captive',
    description:
      'MW-scale ground-mounted solar power plants with civil piling, tracker/fixed tilt structures, and HT substation evacuation.',
    image:
      'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1000&q=80',
    icon: Sun,
  },
  {
    id: 'epc',
    title: 'Solar Project Development & EPC',
    category: 'Turnkey Collaboration',
    description:
      'Facilitating commercial, industrial, and utility-scale solar development through strategic collaboration with established EPC partners.',
    image:
      'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1000&q=80',
    icon: Handshake,
  },
];

const TERRACE_CHECKLIST = [
  {
    id: 'area',
    title: 'Clear Area (~80–100 sq ft per kW)',
    detail: 'For example, a 5 kW residential system needs roughly 400–500 sq ft of usable terrace space.',
    icon: Maximize2,
  },
  {
    id: 'shadow',
    title: 'Shadow-Free Zone',
    detail: 'Keep overhead water tanks, staircase/lift rooms, and tall parapets away from the south side.',
    icon: Sun,
  },
  {
    id: 'orientation',
    title: 'Orientation',
    detail: 'South-facing, flat or lightly sloped terrace is preferred for optimal year-round solar generation.',
    icon: Compass,
  },
  {
    id: 'cable',
    title: 'Cable Path & Conduit Route',
    detail: 'Reserve a concealed conduit route from the terrace down to the inverter wall and main meter room.',
    icon: Cable,
  },
  {
    id: 'inverter',
    title: 'Inverter & DB Space',
    detail: 'Plan shaded, well-ventilated wall space near the EB meter/main distribution panel.',
    icon: Zap,
  },
  {
    id: 'earthing',
    title: 'Earthing & Lightning Protection',
    detail: 'Allocate space for earth pits (usually 3 for a home system) and lightning arrestor mounting.',
    icon: ShieldCheck,
  },
  {
    id: 'fixing',
    title: 'Structure Fixing Coordination',
    detail: 'Coordinate before waterproofing/tiling so structures anchor safely to the main slab (subject to structural engineer confirmation).',
    icon: Wrench,
  },
  {
    id: 'access',
    title: 'Safe Access & Cleaning Water',
    detail: 'Ensure safe staircase access, adequate parapet height, and a terrace water tap for periodic panel cleaning.',
    icon: Droplets,
  },
  {
    id: 'eb',
    title: 'EB Supply & Meter Details',
    detail: 'Confirm single-phase or 3-phase supply, sanctioned load, and meter location early in planning.',
    icon: FileCheck2,
  },
];

const EXECUTION_STEPS = [
  { step: '01', title: 'Free Terrace or Drawing Review', desc: 'On-site inspection or CAD/floor plan evaluation.' },
  { step: '02', title: 'Quotation Within 1–2 Days', desc: 'Transparent multi-brand proposal with ROI & generation estimate.' },
  { step: '03', title: 'Tier-1 Panel Installation', desc: 'Engineered mounting, DC/AC cabling, and safety testing.' },
  { step: '04', title: 'Net-Metering & Subsidy Support', desc: 'Complete TANGEDCO / EB and portal documentation assistance.' },
  { step: '05', title: 'After-Sales Service & O&M', desc: 'Long-term performance monitoring and maintenance support.' },
];

const WHY_CHOOSE_PILLARS = [
  { title: 'Multi-Brand Availability', desc: 'Independent sourcing across leading tier-1 module and inverter manufacturers.', icon: Layers },
  { title: 'Quality-Focused Engineering', desc: 'Precision structural design, compliant cabling, and robust protection.', icon: ShieldCheck },
  { title: 'Experienced Technical Team', desc: 'Grounded in telecom infrastructure and electrical engineering since 2015.', icon: Users },
  { title: 'Residential-to-Industrial Scale', desc: 'Capabilities spanning homes, schools, IT campuses, and factories.', icon: Building2 },
  { title: 'Subsidy & Net-Metering Help', desc: 'End-to-end assistance for government subsidy portals and EB approvals.', icon: FileCheck2 },
  { title: 'Customer-Focused Coordination', desc: 'Single-point communication from initial drawing review to commissioning.', icon: Award },
  { title: 'Reliable After-Sales Support', desc: 'Responsive service, cleaning guidance, and warranty coordination.', icon: Headphones },
  { title: 'Established EPC Collaboration', desc: 'Backed by proven execution partners for commercial and MW-scale builds.', icon: Handshake },
];

const BRANDS_DATA = [
  {
    name: 'Tata Power Solar',
    category: 'Solar PV Modules',
    attribution: 'Channel Partner Association via GESA',
    attributionType: 'partner',
    note: 'Associated via GESA Power Engineers Pvt. Ltd., Authorized Channel Partner of Tata Power Solaroof.',
  },
  {
    name: 'Adani Solar',
    category: 'Solar PV Modules',
    attribution: 'Multi-Brand Sourcing',
    attributionType: 'sourcing',
    note: 'High-efficiency Mono-PERC and TOPCon bifacial modules for residential and industrial rooftops.',
  },
  {
    name: 'Vikram Solar',
    category: 'Solar PV Modules',
    attribution: 'Multi-Brand Sourcing',
    attributionType: 'sourcing',
    note: 'Bankable tier-1 PV modules engineered for high-temperature Indian climatic conditions.',
  },
  {
    name: 'Premium Solar',
    category: 'Solar PV Modules',
    attribution: 'Multi-Brand Sourcing',
    attributionType: 'sourcing',
    note: 'Reliable solar modules and integrated rooftop kits suited for value-driven commercial builds.',
  },
  {
    name: 'GoodWe',
    category: 'Inverters',
    attribution: 'Multi-Brand Sourcing',
    attributionType: 'sourcing',
    note: 'Smart string and hybrid inverters featuring seamless app-based energy monitoring.',
  },
  {
    name: 'Solis',
    category: 'Inverters',
    attribution: 'Multi-Brand Sourcing',
    attributionType: 'sourcing',
    note: 'Global inverter leader for residential, C&I, and utility-scale three-phase solar systems.',
  },
  {
    name: 'SolaX',
    category: 'Inverters',
    attribution: 'In Collaboration With',
    attributionType: 'collab',
    note: 'Advanced hybrid inverters and lithium-ion energy storage solutions for uninterrupted power.',
  },
  {
    name: 'Polycab',
    category: 'Cables & Monitoring',
    attribution: 'Multi-Brand Sourcing',
    attributionType: 'sourcing',
    note: 'UV-resistant DC solar cables, AC armoured cables, and electrical Balance of System components.',
  },
  {
    name: 'HDG Structures & BoS',
    category: 'Mounting & BoS',
    attribution: 'In Collaboration With',
    attributionType: 'collab',
    note: 'Hot-dip galvanized elevated structures, non-penetrating ballast blocks, ACDB/DCDB, and earthing kits.',
  },
];

const PROJECTS_DATA = [
  {
    id: 1,
    capacity: '1.6 MW',
    title: 'Appasamy Associates Private Limited',
    location: 'Pondicherry',
    category: 'Industrial',
    type: 'Industrial Ground-Mount / Large Roof',
    attribution: 'Via GESA Power Engineers / Collaboration',
    image: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 2,
    capacity: '500 kW',
    title: 'Classic Tools and Services',
    location: 'Tiruvallur, Tamil Nadu',
    category: 'Industrial',
    type: 'Industrial Rooftop',
    attribution: 'Via GESA Power Engineers / Collaboration',
    image: 'https://images.unsplash.com/photo-1592833159155-c62df1b65634?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 3,
    capacity: '455 kW',
    title: 'TI Clean Mobility Pvt Ltd',
    location: 'Ambattur, Chennai',
    category: 'Industrial',
    type: 'Industrial Rooftop',
    attribution: 'Via GESA Power Engineers / Collaboration',
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 4,
    capacity: '438 kW',
    title: 'Classicwin Engineering Pvt Ltd',
    location: 'Tiruvallur, Tamil Nadu',
    category: 'Industrial',
    type: 'Industrial Rooftop',
    attribution: 'Via GESA Power Engineers / Collaboration',
    image: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 5,
    capacity: '200 kW',
    title: 'Capgemini Technology',
    location: 'Mahindra City, Chennai',
    category: 'Commercial',
    type: 'Commercial / IT Campus',
    attribution: 'Via GESA Power Engineers / Collaboration',
    image: 'https://images.unsplash.com/photo-1497440001374-f26997328c1b?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 6,
    capacity: '165 kW',
    title: 'CEC Flavours and Fragrance',
    location: 'Andhra Pradesh',
    category: 'Industrial',
    type: 'Industrial Rooftop',
    attribution: 'Via GESA Power Engineers / Collaboration',
    image: 'https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 7,
    capacity: '135 kW',
    title: 'Devendra Autocom Pvt Ltd',
    location: 'Ambattur, Chennai',
    category: 'Industrial',
    type: 'Industrial Rooftop',
    attribution: 'Via GESA Power Engineers / Collaboration',
    image: 'https://images.unsplash.com/photo-1548337138-e87d889cc369?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 8,
    capacity: 'Institutional',
    title: 'Maharishi International Residential School',
    location: 'Santhavelur, Sunguvarchatram',
    category: 'Institutional / Campus',
    type: 'Large Roof-Sheet Array',
    attribution: 'Via GESA Power Engineers / Collaboration',
    image: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 9,
    capacity: 'Institutional',
    title: 'Sathyalok Matriculation Higher Secondary School',
    location: 'Porur, Chennai',
    category: 'Institutional / Campus',
    type: 'Terrace Array on Ballast Blocks',
    attribution: 'Via GESA Power Engineers / Collaboration',
    image: 'https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 10,
    capacity: 'Institutional',
    title: 'Sindhi College',
    location: 'Chennai, Tamil Nadu',
    category: 'Institutional / Campus',
    type: 'Completed Rooftop Solar Project',
    attribution: 'Via GESA Power Engineers / Collaboration',
    image: 'https://images.unsplash.com/photo-1521618755572-156ae0cdd74d?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 11,
    capacity: 'Residential',
    title: 'Elevated Array on RCC Terrace',
    location: 'Chennai, Tamil Nadu',
    category: 'Residential',
    type: 'High-Rise Elevated Structure',
    attribution: 'Via GESA Power Engineers / Collaboration',
    image: 'https://images.unsplash.com/photo-1558449028-b53a39d100fc?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 12,
    capacity: 'Residential',
    title: 'Panels Over Covered Parking',
    location: 'Chennai, Tamil Nadu',
    category: 'Residential',
    type: 'Solar Carport / Parking Canopy',
    attribution: 'Via GESA Power Engineers / Collaboration',
    image: 'https://images.unsplash.com/photo-1595437193398-f24279553f4f?auto=format&fit=crop&w=900&q=80',
  },
];

const EPC_NETWORK = [
  {
    name: 'Nimalaan Energies',
    domain: 'nimalaanenergies.com',
    url: 'https://nimalaanenergies.com',
    focus: 'Utility & Industrial Solar EPC',
  },
  {
    name: 'Aralena Infra',
    domain: 'aralenainfra.com',
    url: 'https://aralenainfra.com',
    focus: 'Solar Infrastructure & Project Development',
  },
  {
    name: 'Enercog',
    domain: 'enercog.com',
    url: 'https://enercog.com',
    focus: 'Renewable Energy Engineering & Collaboration',
  },
];

const TESTIMONIALS = [
  {
    id: 1,
    name: 'Rajesh Narayanan',
    role: 'Homeowner, Madambakkam, Chennai',
    project: '5 kW Elevated On-Grid Rooftop',
    rating: 5,
    quote:
      'TGNE guided us right from terrace waterproofing coordination to net-metering approval. Our bi-monthly EB bill dropped drastically, and the elevated structure still lets us use the terrace comfortably.',
  },
  {
    id: 2,
    name: 'Suresh Krishnan',
    role: 'Operations Head, Manufacturing Unit',
    project: 'Commercial / Industrial Solar Consultation',
    rating: 5,
    quote:
      'What stood out was their honest engineering approach. They clearly explained multi-brand module options, generation estimates, and realistic payback periods without any pushy sales talk.',
  },
  {
    id: 3,
    name: 'Arvind Subramanian',
    role: 'Architect & Builder Partner',
    project: 'Solar-Ready Villa Development',
    rating: 5,
    quote:
      'Planning conduits, earthing pits, and shadow-free tank placement during construction saved our clients thousands later. TGNE’s checklist and drawing review made integration effortless.',
  },
];

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [activeStage, setActiveStage] = useState(0);
  const [brandFilter, setBrandFilter] = useState('All');
  const [projectFilter, setProjectFilter] = useState('All');
  const [checkedItems, setCheckedItems] = useState({
    area: true,
    shadow: true,
    orientation: true,
  });

  // Enquiry Form State
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    city: 'Chennai',
    projectType: 'Residential Rooftop',
    capacity: '',
    contactMethod: 'Call',
    message: '',
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Sticky Header Scroll Listener
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Load Google Fonts dynamically for crisp editorial typography
  useEffect(() => {
    const linkId = 'tgne-google-fonts';
    if (!document.getElementById(linkId)) {
      const link = document.createElement('link');
      link.id = linkId;
      link.rel = 'stylesheet';
      link.href =
        'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap';
      document.head.appendChild(link);
    }
  }, []);

  const toggleChecklist = (id) => {
    setCheckedItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const completedChecklistCount = Object.values(checkedItems).filter(Boolean).length;
  const checklistProgress = Math.round((completedChecklistCount / TERRACE_CHECKLIST.length) * 100);

  const filteredBrands = useMemo(() => {
    if (brandFilter === 'All') return BRANDS_DATA;
    return BRANDS_DATA.filter((b) => b.category === brandFilter);
  }, [brandFilter]);

  const filteredProjects = useMemo(() => {
    if (projectFilter === 'All') return PROJECTS_DATA;
    return PROJECTS_DATA.filter((p) => p.category === projectFilter);
  }, [projectFilter]);

  const scrollToContactWithSubject = (subjectText) => {
    setFormData((prev) => ({
      ...prev,
      message: `Interested in: ${subjectText}. Please share a site review schedule and quotation.`,
    }));
    setMobileMenuOpen(false);
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    // ------------------------------------------------------------------------
    // INTEGRATION POINT: Replace with real SMTP / Formspree / CRM API webhook
    // Example: await fetch('https://your-api-endpoint.com/lead', { method: 'POST', body: JSON.stringify(formData) });
    // ------------------------------------------------------------------------
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 7000);
  };

  const generateWhatsAppLink = () => {
    const text = `Hello TGNE Team,%0A%0AI would like to enquire about a Solar Energy Solution.%0A*Name:* ${formData.name || 'Not specified'}%0A*Phone:* ${formData.phone || 'Not specified'}%0A*Location:* ${formData.city || 'Chennai'}%0A*Project Type:* ${formData.projectType}%0A*Required Capacity:* ${formData.capacity || 'Need assessment'}%0A*Preferred Contact:* ${formData.contactMethod}%0A*Notes:* ${formData.message || 'Please contact me to discuss.'}`;
    return `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${text}`;
  };

  return (
    <div
      className="min-h-screen bg-[#FFFFFF] text-[#0A1F44] selection:bg-[#0284C7] selection:text-white overflow-x-hidden"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Custom Styles for Ken Burns, Editorial Font & Reduced Motion */}
      <style>{`
        h1, h2, h3, h4, .font-display {
          font-family: 'Plus Jakarta Sans', sans-serif;
        }
        @keyframes kenBurns {
          0% { transform: scale(1) translate3d(0, 0, 0); }
          100% { transform: scale(1.08) translate3d(-1%, -1%, 0); }
        }
        .animate-ken-burns {
          animation: kenBurns 22s ease-in-out infinite alternate;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-ken-burns { animation: none !important; }
          * { scroll-behavior: auto !important; transition-duration: 0.01ms !important; }
        }
        html { scroll-behavior: smooth; }
      `}</style>

      {/* ================================================================== */}
      {/* STICKY MINIMAL HEADER                                              */}
      {/* ================================================================== */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm py-3'
            : 'bg-gradient-to-b from-[#0A1F44]/90 to-transparent py-4 sm:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <a href="#home" className="flex items-center gap-2.5 group flex-shrink-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#0284C7] flex items-center justify-center shadow-lg shadow-[#0284C7]/25 group-hover:scale-105 transition-transform">
              <img
                src={`${import.meta.env.BASE_URL}tgne.png`}
                alt="TGNE Logo"
                className="h-10 w-auto object-contain rounded-lg"
               />
            </div>
            <div className="leading-tight">
              <span
                className={`block font-display font-extrabold text-base sm:text-lg tracking-tight ${
                  scrolled ? 'text-[#0A1F44]' : 'text-white'
                }`}
              >
                TGNE
              </span>
              <span
                className={`block text-[10px] font-medium uppercase tracking-[0.14em] ${
                  scrolled ? 'text-slate-500' : 'text-slate-300'
                }`}
              >
                Teleglobal Network
              </span>
            </div>
          </a>

          {/* Desktop Navigation (All 8 items cleanly aligned without wrapping) */}
          <nav className="hidden xl:flex items-center gap-5 2xl:gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`text-[13px] font-medium whitespace-nowrap transition-colors hover:text-[#0284C7] ${
                  scrolled ? 'text-slate-700' : 'text-white/90'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right CTAs */}
          <div className="hidden md:flex items-center gap-3 flex-shrink-0">
            <a
              href={`tel:${CONTACT_INFO.phonePrimary.replace(/\s+/g, '')}`}
              className={`inline-flex items-center gap-1.5 text-sm font-medium px-3 py-2 rounded-lg whitespace-nowrap transition-colors ${
                scrolled
                  ? 'text-[#0A1F44] hover:bg-slate-100'
                  : 'text-white/90 hover:bg-white/10'
              }`}
            >
              <Phone className="w-4 h-4 text-[#0284C7]" />
              <span className="hidden lg:inline">{CONTACT_INFO.phonePrimary}</span>
            </a>
            <button
              onClick={() => setQuoteModalOpen(true)}
              className="inline-flex items-center gap-2 bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-lg shadow-[#0284C7]/25 transition-all whitespace-nowrap"
            >
              Get a Quote
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
            className={`xl:hidden p-2.5 rounded-xl transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center ${
              scrolled ? 'text-[#0A1F44] hover:bg-slate-100' : 'text-white hover:bg-white/10'
            }`}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Slide-Down Drawer Menu */}
        <div
          className={`xl:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            mobileMenuOpen ? 'max-h-[85vh] opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="bg-white border-b border-slate-200 shadow-2xl px-4 sm:px-6 pt-3 pb-6 mt-2 space-y-1 max-h-[80vh] overflow-y-auto">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between py-3 px-4 rounded-xl text-sm font-semibold text-[#0A1F44] hover:bg-slate-50 hover:text-[#0284C7] transition-colors min-h-[44px]"
              >
                <span>{link.label}</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </a>
            ))}
            <div className="pt-4 mt-2 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <a
                href={`tel:${CONTACT_INFO.phonePrimary.replace(/\s+/g, '')}`}
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-slate-200 text-sm font-semibold text-[#0A1F44] min-h-[44px]"
              >
                <Phone className="w-4 h-4 text-[#0284C7]" />
                Call Now
              </a>
              <a
                href={`https://wa.me/${CONTACT_INFO.whatsappNumber}?text=Hello%20TGNE%20Team%2C%20I%20would%20like%20to%20enquire%20about%20a%20solar%20energy%20solution.`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#16A34A] text-white text-sm font-semibold min-h-[44px]"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setQuoteModalOpen(true);
                }}
                className="sm:col-span-2 flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-[#0284C7] text-white text-sm font-semibold min-h-[44px] shadow-md"
              >
                Get a Free Quote
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ================================================================== */}
      {/* 1. FULL-SCREEN CINEMATIC HERO BANNER                               */}
      {/* ================================================================== */}
      <section
        id="home"
        className="relative min-h-[92vh] sm:min-h-screen flex items-center justify-center bg-[#0A1F44] overflow-hidden"
      >
        {/* Background Photo with Ken Burns Zoom */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=2200&q=85"
            alt="Teleglobal Network Enterprises utility and rooftop solar arrays"
            className="w-full h-full object-cover object-center animate-ken-burns opacity-65"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A1F44]/95 via-[#0A1F44]/80 to-[#0A1F44]/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A1F44] via-transparent to-transparent" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 sm:pt-32 sm:pb-20 w-full">
          <RevealOnScroll className="max-w-3xl text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white/95 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] mb-5 sm:mb-6">
              <span className="w-2 h-2 rounded-full bg-[#16A34A] animate-pulse" />
              Operating Since 2015 • Chennai, India
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white tracking-tight leading-[1.1] mb-4 sm:mb-6">
              Powering Progress.
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#38BDF8] via-[#0284C7] to-[#F59E0B]">
                Energising Tomorrow.
              </span>
            </h1>

            <p className="text-lg sm:text-2xl font-medium text-slate-200 mb-3 sm:mb-4">
              Your Trusted Partner for Solar Energy Solutions.
            </p>

            <p className="text-sm sm:text-base lg:text-lg text-slate-300 leading-relaxed max-w-2xl mb-8 sm:mb-10">
              From residential rooftops to commercial, industrial and utility-scale solar
              projects, Teleglobal Network Enterprises delivers reliable solar solutions through
              quality products, engineering expertise and professional project execution.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
              <a
                href="#solutions"
                className="inline-flex items-center justify-center gap-2.5 bg-[#0284C7] hover:bg-[#0369A1] text-white font-semibold px-7 py-3.5 sm:py-4 rounded-full shadow-xl shadow-[#0284C7]/30 transition-all hover:-translate-y-0.5 min-h-[48px]"
              >
                Explore Solar Solutions
                <ArrowRight className="w-4 h-4" />
              </a>
              <button
                onClick={() => setQuoteModalOpen(true)}
                className="inline-flex items-center justify-center gap-2.5 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white font-semibold px-7 py-3.5 sm:py-4 rounded-full transition-all min-h-[48px]"
              >
                Request a Quote
              </button>
            </div>

            {/* Key Metrics Row */}
            <div className="mt-10 sm:mt-14 pt-6 sm:pt-8 border-t border-white/15 grid grid-cols-2 sm:grid-cols-3 gap-5 sm:gap-6 max-w-2xl">
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-white">Since 2015</p>
                <p className="text-[11px] sm:text-xs text-slate-300 uppercase tracking-wider mt-1">
                  Engineering Heritage
                </p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#38BDF8]">200+</p>
                <p className="text-[11px] sm:text-xs text-slate-300 uppercase tracking-wider mt-1">
                  Clients via Partner Network
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#F59E0B]">kW to MW</p>
                <p className="text-[11px] sm:text-xs text-slate-300 uppercase tracking-wider mt-1">
                  Multi-Brand Execution
                </p>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 2. 5-STAGE INTERACTIVE VISUAL SCROLL STRIP                         */}
      {/* ================================================================== */}
      <section className="py-14 sm:py-20 lg:py-28 bg-[#0A1F44] text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-12 gap-4 sm:gap-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#38BDF8] mb-2">
                Architectural Process
              </p>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">
                From Sunlight to Utility-Scale Power
              </h2>
            </div>
            <p className="text-slate-300 max-w-md text-sm leading-relaxed">
              Select a stage to explore how TGNE coordinates engineering, tier-1 technology, and
              grid compliance across every installation.
            </p>
          </RevealOnScroll>

          <RevealOnScroll delay={100} className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* Stage Selector Tabs */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              {SCROLL_STAGES.map((stage, idx) => {
                const isActive = activeStage === idx;
                return (
                  <button
                    key={stage.id}
                    onClick={() => setActiveStage(idx)}
                    className={`text-left p-4 sm:p-5 rounded-2xl border transition-all duration-300 min-h-[56px] ${
                      isActive
                        ? 'bg-white/10 border-[#0284C7] shadow-lg shadow-[#0284C7]/10'
                        : 'bg-white/[0.03] border-white/10 hover:bg-white/[0.06]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-3">
                        <span
                          className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                            isActive ? 'bg-[#0284C7] text-white' : 'bg-white/10 text-slate-300'
                          }`}
                        >
                          {stage.step}
                        </span>
                        <h3 className="font-display font-bold text-base sm:text-lg text-white">
                          {stage.title}
                        </h3>
                      </div>
                      <ChevronRight
                        className={`w-4 h-4 flex-shrink-0 transition-transform ${
                          isActive ? 'text-[#38BDF8] translate-x-1' : 'text-slate-500'
                        }`}
                      />
                    </div>
                    <p className="text-xs text-[#F59E0B] font-medium pl-11 sm:pl-12 mb-1">
                      {stage.subtitle}
                    </p>
                    {isActive && (
                      <p className="text-sm text-slate-300 leading-relaxed pl-11 sm:pl-12 mt-2">
                        {stage.description}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Active Stage Image Preview */}
            <div className="lg:col-span-7 relative rounded-3xl overflow-hidden aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:min-h-[400px] border border-white/15 bg-slate-900">
              <img
                src={SCROLL_STAGES[activeStage].image}
                alt={SCROLL_STAGES[activeStage].title}
                className="w-full h-full object-cover object-center transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1F44] via-[#0A1F44]/25 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4">
                <div>
                  <span className="inline-block text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-[#38BDF8] mb-1.5">
                    Stage {SCROLL_STAGES[activeStage].step} / 05
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                    {SCROLL_STAGES[activeStage].title}
                  </h3>
                  <p className="text-slate-200 text-xs sm:text-sm mt-1">
                    {SCROLL_STAGES[activeStage].subtitle}
                  </p>
                </div>
                <div className="self-start sm:self-auto px-3.5 py-2 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold text-white whitespace-nowrap">
                  {SCROLL_STAGES[activeStage].stat}
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 3. ABOUT TGNE (JOURNEY SINCE 2015)                                 */}
      {/* ================================================================== */}
      <section id="about" className="py-14 sm:py-20 lg:py-28 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Editorial Visual */}
            <RevealOnScroll direction="left" className="lg:col-span-6 relative">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-slate-200">
                <img
                  src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=85"
                  alt="TGNE electrical and solar engineering team"
                  className="w-full h-full object-cover object-center"
                  loading="lazy"
                />
              </div>
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:-right-6 bg-[#0A1F44] text-white p-5 sm:p-6 rounded-2xl shadow-xl sm:max-w-xs border border-white/10">
                <p className="text-xs uppercase tracking-widest text-[#F59E0B] font-bold mb-1">
                  Heritage Since 2015
                </p>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  Built on telecom infrastructure & electrical engineering foundations—now focused
                  on renewable solar energy.
                </p>
              </div>
            </RevealOnScroll>

            {/* Editorial Copy */}
            <RevealOnScroll direction="right" delay={100} className="lg:col-span-6 text-left">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0284C7] mb-3">
                About TGNE
              </p>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0A1F44] leading-tight mb-5">
                Engineering Precision Meets Renewable Energy Excellence.
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-4">
                Operating since 2015 in Chennai, Tamil Nadu,{' '}
                <strong className="text-[#0A1F44]">Teleglobal Network Enterprises (TGNE)</strong>{' '}
                brings years of disciplined telecom infrastructure and electrical engineering
                experience into the solar renewable energy sector.
              </p>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-8">
                As an independent, multi-brand solar energy solutions company, we coordinate
                end-to-end projects—from residential rooftops to commercial campuses, industrial
                factories, and utility-scale EPC collaborations.
              </p>

              {/* Vision & Mission Cards */}
              <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
                <div className="p-5 sm:p-6 rounded-2xl bg-[#F8FAFC] border border-slate-200/80">
                  <div className="w-10 h-10 rounded-xl bg-[#0284C7]/10 text-[#0284C7] flex items-center justify-center mb-4">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-[#0A1F44] mb-2">Our Vision</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    To become a trusted and recognised solar energy solutions provider by
                    delivering sustainable, innovative and reliable renewable energy projects.
                  </p>
                </div>

                <div className="p-5 sm:p-6 rounded-2xl bg-[#F8FAFC] border border-slate-200/80">
                  <div className="w-10 h-10 rounded-xl bg-[#16A34A]/10 text-[#16A34A] flex items-center justify-center mb-4">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-[#0A1F44] mb-2">Our Mission</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    To make solar energy accessible and commercially viable through quality
                    products, engineering excellence, professional execution and long-term
                    customer relationships.
                  </p>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 4. OUR 9 SOLAR SOLUTIONS (VISUAL SHOWCASE GRID)                    */}
      {/* ================================================================== */}
      <section id="solutions" className="py-14 sm:py-20 lg:py-28 bg-[#F8FAFC] border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll className="max-w-2xl mb-10 sm:mb-14">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0284C7] mb-3">
              Comprehensive Capabilities
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0A1F44]">
              Our 9 Solar Solutions
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
              Tailored solar architectures for homeowners, institutions, industrial plants, and
              utility-scale investors.
            </p>
          </RevealOnScroll>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-7">
            {SOLAR_SOLUTIONS.map((sol, idx) => {
              const Icon = sol.icon;
              return (
                <RevealOnScroll key={sol.id} delay={(idx % 3) * 80} className="h-full">
                  <div className="group h-full bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">
                    <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
                      <img
                        src={sol.image}
                        alt={sol.title}
                        loading="lazy"
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 opacity-90"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0A1F44]/85 via-transparent to-transparent" />
                      <span className="absolute top-3.5 left-3.5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-white/95 text-[#0A1F44] backdrop-blur-sm">
                        {sol.category}
                      </span>
                      <div className="absolute bottom-3.5 left-3.5 w-10 h-10 rounded-xl bg-[#0284C7] text-white flex items-center justify-center shadow-lg">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>
                    <div className="p-5 sm:p-6 flex flex-col flex-1">
                      <h3 className="font-display font-bold text-base sm:text-lg text-[#0A1F44] mb-2">
                        {sol.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed flex-1 mb-5">
                        {sol.description}
                      </p>
                      <button
                        onClick={() => scrollToContactWithSubject(sol.title)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7] hover:text-[#0A1F44] transition-colors mt-auto min-h-[36px]"
                      >
                        Enquire Now
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 5. INTERACTIVE SOLAR-READY TERRACE CHECKLIST & 5-STEP PROCESS      */}
      {/* ================================================================== */}
      <section className="py-14 sm:py-20 lg:py-28 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Checklist Column */}
            <RevealOnScroll className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#16A34A] mb-3">
                For Homeowners, Builders & Architects
              </p>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0A1F44] mb-4">
                Why Plan Solar During Construction?
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                Coordinating solar readiness early protects terrace waterproofing, eliminates
                exposed cabling, and maximizes usable roof generation. Use this interactive
                checklist to evaluate your site:
              </p>

              {/* Readiness Progress Bar */}
              <div className="mb-6 p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200">
                <div className="flex flex-wrap justify-between gap-2 text-xs font-semibold text-[#0A1F44] mb-2">
                  <span>Solar-Ready Terrace Progress</span>
                  <span>
                    {completedChecklistCount} / {TERRACE_CHECKLIST.length} Checked ({checklistProgress}%)
                  </span>
                </div>
                <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#16A34A] transition-all duration-300"
                    style={{ width: `${checklistProgress}%` }}
                  />
                </div>
              </div>

              {/* Checkable Items */}
              <div className="space-y-3">
                {TERRACE_CHECKLIST.map((item) => {
                  const isChecked = !!checkedItems[item.id];
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => toggleChecklist(item.id)}
                      className={`w-full text-left p-4 rounded-2xl border transition-all flex items-start gap-3.5 min-h-[56px] ${
                        isChecked
                          ? 'bg-[#16A34A]/[0.04] border-[#16A34A]/40'
                          : 'bg-white border-slate-200 hover:border-[#0284C7]/40'
                      }`}
                    >
                      <div className="mt-0.5 flex-shrink-0">
                        {isChecked ? (
                          <CheckSquare className="w-5 h-5 text-[#16A34A]" />
                        ) : (
                          <Square className="w-5 h-5 text-slate-400" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <Icon className="w-4 h-4 text-[#0284C7] flex-shrink-0" />
                          <h4 className="font-semibold text-sm text-[#0A1F44]">{item.title}</h4>
                        </div>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">{item.detail}</p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <p className="mt-4 text-xs text-slate-500 flex items-start sm:items-center gap-1.5 italic">
                <AlertCircle className="w-3.5 h-3.5 text-[#F59E0B] flex-shrink-0 mt-0.5 sm:mt-0" />
                <span>Indicative guidance only. Final design follows a site survey and structural confirmation.</span>
              </p>
            </RevealOnScroll>

            {/* 5-Step Process & Builder Partner CTA */}
            <RevealOnScroll delay={120} className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
              <div className="bg-[#0A1F44] text-white rounded-3xl p-6 sm:p-8 shadow-xl">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#38BDF8] mb-2">
                  Seamless Delivery
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-bold mb-6">
                  5-Step Execution Process
                </h3>
                <div className="space-y-5">
                  {EXECUTION_STEPS.map((s) => (
                    <div key={s.step} className="flex gap-4">
                      <span className="w-8 h-8 rounded-full bg-[#0284C7] text-white text-xs font-bold flex items-center justify-center flex-shrink-0">
                        {s.step}
                      </span>
                      <div>
                        <h4 className="font-semibold text-sm text-white">{s.title}</h4>
                        <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">{s.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Builder & Contractor Partner Programme CTA */}
              <div className="bg-gradient-to-br from-[#F59E0B]/10 via-white to-[#0284C7]/10 border border-[#F59E0B]/30 rounded-3xl p-6 sm:p-7">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#B45309] mb-2">
                  <Handshake className="w-3.5 h-3.5" />
                  Partner Programme
                </span>
                <h4 className="font-display font-bold text-lg text-[#0A1F44] mb-2">
                  Builder & Contractor Partner Programme
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                  Architects, civil contractors, and builders enjoy structured referral benefits
                  on confirmed solar orders plus complimentary drawing reviews for client projects.
                </p>
                <button
                  onClick={() => scrollToContactWithSubject('Builder & Contractor Partner Programme')}
                  className="inline-flex items-center justify-center gap-2 text-sm font-semibold bg-[#0A1F44] hover:bg-[#0284C7] text-white px-5 py-3 rounded-full transition-colors min-h-[44px] w-full sm:w-auto"
                >
                  Partner With TGNE
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 6. WHY CHOOSE TGNE? (8 PILLARS)                                    */}
      {/* ================================================================== */}
      <section className="py-14 sm:py-20 lg:py-24 bg-[#F8FAFC] border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0284C7] mb-3">
              The TGNE Advantage
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0A1F44]">
              Why Choose Teleglobal Network Enterprises?
            </h2>
          </RevealOnScroll>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {WHY_CHOOSE_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <RevealOnScroll key={pillar.title} delay={(idx % 4) * 60}>
                  <div className="h-full bg-white p-5 sm:p-6 rounded-2xl border border-slate-200/80 hover:border-[#0284C7]/40 hover:shadow-md transition-all">
                    <div className="w-11 h-11 rounded-xl bg-[#0284C7]/10 text-[#0284C7] flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display font-bold text-[#0A1F44] text-base mb-1.5">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{pillar.desc}</p>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 7. MULTI-BRAND PARTNERS & PRODUCT PORTFOLIO                        */}
      {/* ================================================================== */}
      <section id="brands" className="py-14 sm:py-20 lg:py-28 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0284C7] mb-2">
                Tier-1 Ecosystem
              </p>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0A1F44]">
                Multi-Brand Partners & Products
              </h2>
              <p className="text-sm text-slate-600 mt-2 max-w-xl">
                Independent multi-brand sourcing with transparent attribution separating direct
                sourcing from authorized channel partner associations.
              </p>
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-2">
              {['All', 'Solar PV Modules', 'Inverters', 'Mounting & BoS', 'Cables & Monitoring'].map(
                (tab) => (
                  <button
                    key={tab}
                    onClick={() => setBrandFilter(tab)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold transition-all min-h-[38px] ${
                      brandFilter === tab
                        ? 'bg-[#0A1F44] text-white shadow-sm'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {tab}
                  </button>
                )
              )}
            </div>
          </RevealOnScroll>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {filteredBrands.map((brand, idx) => (
              <RevealOnScroll key={brand.name} delay={(idx % 3) * 60}>
                <div className="h-full p-5 sm:p-6 rounded-2xl bg-[#F8FAFC] border border-slate-200 hover:border-[#0284C7]/40 transition-all flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                      <h3 className="font-display font-bold text-lg sm:text-xl text-[#0A1F44]">
                        {brand.name}
                      </h3>
                      <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-white border border-slate-200 text-slate-600 whitespace-nowrap">
                        {brand.category}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                      {brand.note}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-slate-200/80">
                    <span
                      className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-3 py-1 rounded-full ${
                        brand.attributionType === 'partner'
                          ? 'bg-[#16A34A]/10 text-[#15803D]'
                          : brand.attributionType === 'collab'
                          ? 'bg-[#F59E0B]/15 text-[#B45309]'
                          : 'bg-[#0284C7]/10 text-[#0369A1]'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" />
                      {brand.attribution}
                    </span>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 8. FEATURED PROJECT PORTFOLIO (FILTERABLE + HONEST ATTRIBUTION)    */}
      {/* ================================================================== */}
      <section id="projects" className="py-14 sm:py-20 lg:py-28 bg-[#F8FAFC] border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0284C7] mb-2">
                Verified Portfolio & Partner Record
              </p>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0A1F44]">
                Featured Project Portfolio
              </h2>
              <p className="text-sm text-slate-600 mt-2 max-w-2xl">
                Showcasing completed industrial, commercial, institutional, and residential solar
                installations. Partner-executed projects are transparently badged as completed{' '}
                <strong>Via GESA Power Engineers / Collaboration</strong>.
              </p>
            </div>

            {/* Credibility Callout */}
            <div className="inline-flex items-center gap-3 px-5 py-3 rounded-2xl bg-[#0A1F44] text-white shadow-md self-start lg:self-auto flex-shrink-0">
              <span className="font-display text-2xl font-extrabold text-[#38BDF8]">200+</span>
              <span className="text-xs text-slate-200 leading-tight">
                Clients served across homes,
                <br />
                campuses & industry (via partner network)
              </span>
            </div>
          </RevealOnScroll>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2 mb-8 sm:mb-10">
            {['All', 'Industrial', 'Institutional / Campus', 'Commercial', 'Residential'].map(
              (tab) => (
                <button
                  key={tab}
                  onClick={() => setProjectFilter(tab)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all min-h-[38px] ${
                    projectFilter === tab
                      ? 'bg-[#0284C7] text-white shadow-sm'
                      : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {tab}
                </button>
              )
            )}
          </div>

          {/* Portfolio Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {filteredProjects.map((project, idx) => (
              <RevealOnScroll key={project.id} delay={(idx % 3) * 70}>
                <div className="group h-full bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
                    <img
                      src={project.image}
                      alt={`${project.title} - ${project.capacity}`}
                      loading="lazy"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A1F44]/90 via-transparent to-transparent" />
                    <span className="absolute top-3.5 left-3.5 text-xs font-bold px-3 py-1 rounded-full bg-[#F59E0B] text-[#0A1F44] shadow">
                      {project.capacity}
                    </span>
                    <span className="absolute bottom-3.5 left-3.5 text-xs font-medium text-white/95 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#38BDF8]" />
                      {project.location}
                    </span>
                  </div>
                  <div className="p-5 sm:p-6 flex flex-col flex-1">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0284C7] mb-1">
                      {project.type}
                    </p>
                    <h3 className="font-display font-bold text-base sm:text-lg text-[#0A1F44] mb-4">
                      {project.title}
                    </h3>
                    <div className="mt-auto pt-3 border-t border-slate-100">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#15803D] bg-[#16A34A]/10 px-3 py-1 rounded-full">
                        <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" />
                        {project.attribution}
                      </span>
                    </div>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 9. LARGE-SCALE SOLAR PROJECTS & EPC COLLABORATION                  */}
      {/* ================================================================== */}
      <section id="large-scale" className="py-14 sm:py-20 lg:py-28 bg-[#0A1F44] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <RevealOnScroll className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F59E0B] mb-3">
                Utility & Industrial Development
              </p>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight mb-5">
                Connecting Large-Scale Demand with Proven EPC Execution.
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-8">
                Teleglobal Network Enterprises is developing strategic relationships with
                established solar EPC companies and project developers to facilitate large-scale
                renewable energy opportunities. Through our industry network, we aim to connect
                prospective customers, landowners, commercial establishments and project investors
                with experienced EPC partners capable of executing large-scale solar developments.
              </p>

              {/* Capabilities Pills */}
              <div className="flex flex-wrap gap-2.5 sm:gap-3 mb-8">
                {[
                  'MW-Scale Solar Projects',
                  'Utility-Scale Development',
                  'Ground-Mounted Plants',
                  'Industrial Solar Parks',
                  'EPC / Turnkey Collaboration',
                ].map((cap) => (
                  <span
                    key={cap}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 border border-white/15 text-xs font-medium text-white"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#38BDF8] flex-shrink-0" />
                    {cap}
                  </span>
                ))}
              </div>

              <button
                onClick={() => scrollToContactWithSubject('Large-Scale MW Solar / EPC Collaboration')}
                className="inline-flex items-center justify-center gap-2 bg-[#0284C7] hover:bg-[#0369A1] text-white font-semibold px-6 py-3.5 rounded-full transition-colors min-h-[48px] w-full sm:w-auto"
              >
                Discuss a Large-Scale Project
                <ArrowRight className="w-4 h-4" />
              </button>
            </RevealOnScroll>

            {/* Industry Network / EPC Discussion Contacts */}
            <RevealOnScroll delay={120} className="lg:col-span-5">
              <div className="bg-white/5 border border-white/15 rounded-3xl p-6 sm:p-7 backdrop-blur-sm">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#38BDF8] mb-2">
                  <Globe className="w-4 h-4" />
                  Industry Network
                </div>
                <h3 className="font-display text-xl font-bold mb-2">
                  EPC Ecosystem Collaborations
                </h3>
                <p className="text-xs text-slate-400 mb-6 leading-relaxed">
                  Displayed as ecosystem collaborations under discussion for large-scale
                  opportunities (not exclusive partnerships).
                </p>

                <div className="space-y-3">
                  {EPC_NETWORK.map((partner) => (
                    <a
                      key={partner.name}
                      href={partner.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors group"
                    >
                      <div>
                        <p className="font-semibold text-sm text-white group-hover:text-[#38BDF8] transition-colors">
                          {partner.name}
                        </p>
                        <p className="text-xs text-slate-400">{partner.focus}</p>
                        <p className="text-[11px] text-[#38BDF8] mt-0.5">{partner.domain}</p>
                      </div>
                      <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-white flex-shrink-0" />
                    </a>
                  ))}
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 10. CUSTOMER TESTIMONIALS & REVIEWS                                */}
      {/* ================================================================== */}
      <section id="testimonials" className="py-14 sm:py-20 lg:py-28 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0284C7] mb-2">
                Client Feedback
              </p>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0A1F44]">
                Customer Testimonials & Reviews
              </h2>
            </div>

            {/* Google Reviews Badge */}
            <div className="inline-flex items-center gap-3 px-5 py-3 rounded-2xl bg-[#F8FAFC] border border-slate-200 shadow-sm self-start md:self-auto">
              <div className="flex text-[#F59E0B]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <div className="text-xs">
                <p className="font-bold text-[#0A1F44]">Google Reviews</p>
                <p className="text-slate-500">Verified Client Feedback</p>
              </div>
            </div>
          </RevealOnScroll>

          {/* Text Reviews */}
          <div className="grid md:grid-cols-3 gap-5 sm:gap-7 mb-8 sm:mb-10">
            {TESTIMONIALS.map((t, idx) => (
              <RevealOnScroll key={t.id} delay={idx * 80}>
                <div className="h-full p-6 sm:p-7 rounded-3xl bg-[#F8FAFC] border border-slate-200/80 flex flex-col justify-between">
                  <div>
                    <div className="flex text-[#F59E0B] mb-4">
                      {[...Array(t.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed mb-6">“{t.quote}”</p>
                  </div>
                  <div className="pt-4 border-t border-slate-200">
                    <p className="font-display font-bold text-[#0A1F44] text-sm">{t.name}</p>
                    <p className="text-xs text-slate-500">{t.role}</p>
                    <span className="inline-block mt-2 text-[11px] font-semibold text-[#0284C7]">
                      {t.project}
                    </span>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>

          {/* Video Testimonial Placeholders */}
          <div className="grid sm:grid-cols-2 gap-5 sm:gap-6">
            {[
              {
                title: 'Residential Rooftop Walkthrough — Chennai',
                subtitle: 'Customer story & post-installation review',
                image:
                  'https://images.unsplash.com/photo-1558449028-b53a39d100fc?auto=format&fit=crop&w=900&q=80',
              },
              {
                title: 'Commercial & Industrial Engineering Spotlight',
                subtitle: 'On-site commissioning & net-metering overview',
                image:
                  'https://images.unsplash.com/photo-1497440001374-f26997328c1b?auto=format&fit=crop&w=900&q=80',
              },
            ].map((vid, idx) => (
              <RevealOnScroll key={vid.title} delay={idx * 100}>
                <div className="relative aspect-[16/9] rounded-3xl overflow-hidden bg-slate-900 group border border-slate-200">
                  <img
                    src={vid.image}
                    alt={vid.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-center opacity-70 group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-[#0A1F44]/50 flex flex-col items-center justify-center p-5 text-center">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/95 text-[#0A1F44] flex items-center justify-center shadow-xl mb-3 group-hover:scale-110 transition-transform">
                      <Play className="w-5 h-5 sm:w-6 sm:h-6 ml-0.5 fill-current" />
                    </div>
                    <h4 className="font-display font-bold text-white text-sm sm:text-base">{vid.title}</h4>
                    <p className="text-xs text-slate-200 mt-1">{vid.subtitle}</p>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 11. FINAL ENQUIRY BANNER, DEDICATED CUSTOMER REQUEST FORM & MAP    */}
      {/* ================================================================== */}
      <section id="contact" className="py-14 sm:py-20 lg:py-28 bg-[#F8FAFC] border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0284C7] mb-3">
              Start Your Solar Journey
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0A1F44] mb-4">
              Let's Power Your Future with Solar Energy.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Whether you are planning a residential rooftop installation, a commercial solar
              project or a large-scale solar development, our team is ready to assist.
            </p>
          </RevealOnScroll>

          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Dedicated Customer Request Form */}
            <RevealOnScroll className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 lg:p-10 shadow-sm border border-slate-200">
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0A1F44] mb-2">
                Customer Request Form
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mb-6">
                Fill out your project details below for a free terrace or drawing review and customized quotation.
              </p>

              {formSubmitted && (
                <div className="mb-6 p-4 rounded-2xl bg-[#16A34A]/10 border border-[#16A34A]/30 text-[#15803D] text-sm font-medium flex items-center gap-2.5">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                  <span>
                    Thank you! Your solar request has been recorded. Our engineering team will
                    reach out via your preferred contact method shortly.
                  </span>
                </div>
              )}

              <form onSubmit={handleFormSubmit} className="space-y-4 sm:space-y-5">
                <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Customer Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Full Name"
                      className="w-full min-h-[44px] px-4 py-3 rounded-xl border border-slate-200 focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20 outline-none text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 99949 73211"
                      className="w-full min-h-[44px] px-4 py-3 rounded-xl border border-slate-200 focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20 outline-none text-sm"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full min-h-[44px] px-4 py-3 rounded-xl border border-slate-200 focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20 outline-none text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      City / Location *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      placeholder="Chennai, Tamil Nadu"
                      className="w-full min-h-[44px] px-4 py-3 rounded-xl border border-slate-200 focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20 outline-none text-sm"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Project Type *
                    </label>
                    <select
                      required
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className="w-full min-h-[44px] px-4 py-3 rounded-xl border border-slate-200 focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20 outline-none text-sm bg-white"
                    >
                      <option>Residential Rooftop</option>
                      <option>Commercial Solar</option>
                      <option>Industrial Solar</option>
                      <option>Large-Scale EPC</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Required Solar Capacity (kW / MW)
                    </label>
                    <input
                      type="text"
                      value={formData.capacity}
                      onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
                      placeholder="e.g., 5 kW / 100 kW / 1 MW"
                      className="w-full min-h-[44px] px-4 py-3 rounded-xl border border-slate-200 focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20 outline-none text-sm"
                    />
                  </div>
                </div>

                {/* Preferred Contact Method */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2">
                    Preferred Contact Method
                  </label>
                  <div className="grid grid-cols-3 gap-2.5">
                    {['Call', 'WhatsApp', 'Email'].map((method) => (
                      <button
                        type="button"
                        key={method}
                        onClick={() => setFormData({ ...formData, contactMethod: method })}
                        className={`min-h-[44px] rounded-xl text-xs font-semibold border transition-all ${
                          formData.contactMethod === method
                            ? 'bg-[#0A1F44] text-white border-[#0A1F44]'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {method}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Additional Requirements / Message
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Share your roof type, monthly EB bill, or construction timeline..."
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20 outline-none text-sm resize-none"
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    type="submit"
                    className="flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 bg-[#0284C7] hover:bg-[#0369A1] text-white font-semibold py-3.5 px-6 rounded-xl shadow-md transition-colors"
                  >
                    <Send className="w-4 h-4" />
                    Submit Request
                  </button>
                  <a
                    href={generateWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold py-3.5 px-6 rounded-xl shadow-md transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Send via WhatsApp
                  </a>
                </div>
              </form>
            </RevealOnScroll>

            {/* Direct Contact Details & Embedded Map */}
            <RevealOnScroll delay={120} className="lg:col-span-5 space-y-6">
              <div className="bg-[#0A1F44] text-white rounded-3xl p-6 sm:p-8 space-y-5 shadow-xl">
                <h3 className="font-display text-xl font-bold">Direct Contact</h3>

                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="flex items-start gap-3.5 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#0284C7] transition-colors">
                    <Mail className="w-5 h-5 text-[#38BDF8] group-hover:text-white" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">Email</p>
                    <p className="text-sm font-medium text-white group-hover:text-[#38BDF8] break-all">
                      {CONTACT_INFO.email}
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-[#38BDF8]" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Phone / WhatsApp</p>
                    <a
                      href={`tel:${CONTACT_INFO.phonePrimary.replace(/\s+/g, '')}`}
                      className="block text-sm font-medium text-white hover:text-[#38BDF8]"
                    >
                      {CONTACT_INFO.phonePrimary}
                    </a>
                    <a
                      href={`tel:${CONTACT_INFO.phoneSecondary.replace(/\s+/g, '')}`}
                      className="block text-sm font-medium text-white hover:text-[#38BDF8] mt-0.5"
                    >
                      {CONTACT_INFO.phoneSecondary}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-[#38BDF8]" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Office Address</p>
                    <p className="text-sm text-slate-200 leading-relaxed">{CONTACT_INFO.address}</p>
                  </div>
                </div>
              </div>

              {/* Embedded Google Map */}
              <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-sm h-64 bg-slate-200">
                <iframe
                  title="TGNE Office Location - Madambakkam, Chennai"
                  src={CONTACT_INFO.mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* CORPORATE FOOTER                                                   */}
      {/* ================================================================== */}
      <footer className="bg-[#0A1F44] text-slate-300 border-t border-white/10 py-12 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 md:grid-cols-12 gap-8 sm:gap-10 pb-10 border-b border-white/10">
            <div className="sm:col-span-2 md:col-span-5">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-9 h-9 rounded-xl bg-[#0284C7] flex items-center justify-center">
                  <Sun className="w-5 h-5 text-white" />
                </div>
                <span className="font-display font-extrabold text-xl text-white tracking-tight">
                  TGNE
                </span>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
                Teleglobal Network Enterprises — Powering Progress. Energising Tomorrow. An
                independent multi-brand solar energy solutions and engineering company serving
                Chennai and beyond since 2015.
              </p>
            </div>

            <div className="md:col-span-3">
              <h4 className="font-display font-bold text-white text-sm mb-4">Quick Links</h4>
              <ul className="space-y-2.5 text-sm">
                {NAV_LINKS.slice(0, 5).map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="hover:text-[#38BDF8] transition-colors">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4">
              <h4 className="font-display font-bold text-white text-sm mb-4">Connect</h4>
              <ul className="space-y-2.5 text-sm">
                <li className="break-all">{CONTACT_INFO.email}</li>
                <li>{CONTACT_INFO.phonePrimary} / {CONTACT_INFO.phoneSecondary}</li>
                <li className="text-slate-400">{CONTACT_INFO.address}</li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 text-center sm:text-left">
            <p>© {new Date().getFullYear()} Teleglobal Network Enterprises (tgne.in). All rights reserved.</p>
            <p>Solar Energy Solutions • Engineering • Multi-Brand Sourcing</p>
          </div>
        </div>
      </footer>

      {/* ================================================================== */}
      {/* QUICK-OPEN QUOTE MODAL (Triggered from Header / Hero CTA)          */}
      {/* ================================================================== */}
      {quoteModalOpen && (
        <div
          className="fixed inset-0 z-[60] bg-[#0A1F44]/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setQuoteModalOpen(false)}
        >
          <div
            className="bg-white rounded-3xl w-full max-w-lg max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setQuoteModalOpen(false)}
              aria-label="Close Quote Modal"
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 text-slate-500 min-h-[40px] min-w-[40px] flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="font-display text-2xl font-bold text-[#0A1F44] mb-1 pr-8">
              Request a Solar Quote
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 mb-6">
              Get a free terrace/drawing review and transparent multi-brand quotation within 1–2 days.
            </p>
            <form
              onSubmit={(e) => {
                handleFormSubmit(e);
                setQuoteModalOpen(false);
                const el = document.getElementById('contact');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="space-y-4"
            >
              <input
                type="text"
                required
                placeholder="Customer Name *"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full min-h-[44px] px-4 py-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-[#0284C7]"
              />
              <input
                type="tel"
                required
                placeholder="Mobile Number *"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full min-h-[44px] px-4 py-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-[#0284C7]"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <select
                  value={formData.projectType}
                  onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                  className="w-full min-h-[44px] px-4 py-3 rounded-xl border border-slate-200 text-sm bg-white outline-none focus:border-[#0284C7]"
                >
                  <option>Residential Rooftop</option>
                  <option>Commercial Solar</option>
                  <option>Industrial Solar</option>
                  <option>Large-Scale EPC</option>
                </select>
                <input
                  type="text"
                  placeholder="Capacity (e.g. 5 kW)"
                  value={formData.capacity}
                  onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
                  className="w-full min-h-[44px] px-4 py-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-[#0284C7]"
                />
              </div>
              <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
                <button
                  type="submit"
                  className="flex-1 min-h-[46px] bg-[#0284C7] hover:bg-[#0369A1] text-white font-semibold rounded-xl text-sm transition-colors"
                >
                  Submit Request
                </button>
                <a
                  href={generateWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-h-[46px] inline-flex items-center justify-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold rounded-xl text-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </a>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================================================================== */}
      {/* FLOATING WHATSAPP ENQUIRY BUTTON                                   */}
      {/* ================================================================== */}
      <a
        href={`https://wa.me/${CONTACT_INFO.whatsappNumber}?text=Hello%20TGNE%20Team%2C%20I%20would%20like%20to%20enquire%20about%20a%20solar%20energy%20solution.`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Enquiry"
        className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 flex items-center gap-2.5 bg-[#16A34A] hover:bg-[#15803D] text-white p-3.5 sm:px-4 sm:py-3.5 rounded-full shadow-2xl shadow-[#16A34A]/40 transition-transform hover:scale-105"
      >
        <MessageCircle className="w-6 h-6" />
        <span className="hidden sm:inline text-sm font-semibold">WhatsApp Enquiry</span>
      </a>
    </div>
  );
}
