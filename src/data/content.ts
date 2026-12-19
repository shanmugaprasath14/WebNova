import {
  Globe, Smartphone, ShoppingCart, Code2, Palette, LifeBuoy,
  Cpu, Layers, MonitorSmartphone, TrendingUp, ShieldCheck, Headset,
  type LucideIcon,
} from 'lucide-react'

export const NAV = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Technologies', href: '#technologies' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

export const SERVICES: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Globe, title: 'Website Development', text: 'Fast, responsive business websites and web platforms built with modern frameworks.' },
  { icon: Smartphone, title: 'Mobile Application Development', text: 'Cross-platform mobile apps designed for smooth, reliable everyday use.' },
  { icon: ShoppingCart, title: 'E-commerce Development', text: 'Online stores with secure checkout, product management and a clean shopping flow.' },
  { icon: Code2, title: 'Custom Software Development', text: 'Tailored software, dashboards and internal tools that fit how your business works.' },
  { icon: Palette, title: 'UI/UX Design', text: 'User research, wireframes and polished interfaces that are simple to use.' },
  { icon: LifeBuoy, title: 'Website Maintenance and Support', text: 'Updates, fixes, monitoring and improvements to keep your product healthy.' },
]

// Edit these entries to update the portfolio (set `image` to a screenshot path to show a preview).
export const PROJECTS: { title: string; text: string; tech: string[]; category: string; image?: string; href: string }[] = [
  { title: 'Gym Membership Management System', text: 'Manage members, plans, renewals, attendance and payments from one simple dashboard.', tech: ['React', 'Node.js', 'MongoDB'], category: 'Web Apps', image: '/media/projects/project-gym.jpg', href: '#contact' },
  { title: 'Clinic Landing Page', text: 'A clean, mobile-friendly landing page that presents services and makes booking enquiries easy.', tech: ['React', 'Tailwind CSS'], category: 'Websites', image: '/media/projects/project-clinic.jpg', href: '#contact' },
  { title: 'Billing Management System', text: 'Create invoices, track payments and keep customer billing records organised.', tech: ['React', 'Express.js', 'MySQL'], category: 'Web Apps', image: '/media/projects/project-billing.jpg', href: '#contact' },
  { title: 'Inventory Management System', text: 'Track stock levels, suppliers and movements with clear reports and low-stock visibility.', tech: ['React', 'Node.js', 'MySQL'], category: 'Web Apps', image: '/media/projects/project-inventory.jpg', href: '#contact' },
  { title: 'Clothing Shop Business Website', text: 'A stylish online presence for a clothing store with collections, product details and contact options.', tech: ['Next.js', 'Tailwind CSS'], category: 'Websites', image: '/media/projects/project-clothing.jpg', href: '#contact' },
  { title: 'E-Commerce Website', text: 'A full online store with product catalogue, cart, secure checkout and order management.', tech: ['Next.js', 'Node.js', 'MongoDB'], category: 'Websites', image: '/media/projects/project-ecommerce.jpg', href: '#contact' },
]
export const PROJECT_FILTERS = ['All', 'Websites', 'Web Apps']

export const TECHS = [
  'React', 'Next.js', 'JavaScript', 'TypeScript', 'Tailwind CSS',
  'Node.js', 'Express.js', 'Python', 'FastAPI', 'MongoDB',
  'MySQL', 'Firebase', 'Flutter', 'Figma', 'Git',
]

export const PROCESS = [
  { title: 'Requirement Analysis', text: 'We listen first, clarifying your goals, users and scope.' },
  { title: 'Planning and Research', text: 'We map features, architecture and a clear delivery plan.' },
  { title: 'UI/UX Design', text: 'Wireframes and interface designs you can review before we build.' },
  { title: 'Development', text: 'Clean, maintainable code built in iterations with regular updates.' },
  { title: 'Testing and Quality Assurance', text: 'We test across devices and browsers and fix issues early.' },
  { title: 'Deployment and Support', text: 'We launch your product and stay available for improvements.' },
]

export const STRENGTHS: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Cpu, title: 'Modern Technology', text: 'We build with current, well-supported tools and frameworks.' },
  { icon: Layers, title: 'User-Focused Design', text: 'Interfaces designed around how real people use them.' },
  { icon: MonitorSmartphone, title: 'Responsive Development', text: 'Every build works smoothly on phones, tablets and desktops.' },
  { icon: TrendingUp, title: 'Scalable Solutions', text: 'Architecture that can grow along with your business.' },
  { icon: ShieldCheck, title: 'Quality-Focused Development', text: 'Careful testing and clean code for dependable results.' },
  { icon: Headset, title: 'Ongoing Support', text: 'We stay available after launch for updates and fixes.' },
]

export const FAQS = [
  { q: 'What services does WebNova offer?', a: 'We build websites, mobile applications, e-commerce stores and custom software, and also provide UI/UX design and ongoing maintenance and support.' },
  { q: 'How long does a project take?', a: 'It depends on scope and complexity. After understanding your requirements we share a realistic timeline before development begins.' },
  { q: 'How do I get started?', a: 'Fill in the contact form with a few details about your idea. We will review it and get back to you to discuss the next steps.' },
  { q: 'Will my website work on mobile devices?', a: 'Yes. Every project is built responsively and tested on phones, tablets and desktop screens.' },
  { q: 'Do you provide support after launch?', a: 'Yes. We offer maintenance and support for updates, fixes, monitoring and new features after your product goes live.' },
  { q: 'Which technologies do you use?', a: 'Mainly React, Next.js, TypeScript, Node.js, Python, Flutter and Firebase, chosen to suit each project.' },
]

export const SERVICE_OPTIONS = SERVICES.map((s) => s.title)
