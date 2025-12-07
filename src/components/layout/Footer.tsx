'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Github, Twitter, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  companyName: 'TechFlow',
  tagline: 'Streamline your business operations with intelligent automation and analytics',
  description:
    'Empowering businesses with cutting-edge SaaS solutions for the modern digital landscape.',

  // Company Links
  companyLinks: [
    { label: 'About Us', href: '/about' },
    { label: 'Careers', href: '/careers' },
  ],

  // Legal Links
  legalLinks: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
  ],

  // Social Links
  socialLinks: [
    { platform: 'Twitter', href: 'https://twitter.com/techflow', icon: 'Twitter' },
    { platform: 'LinkedIn', href: 'https://linkedin.com/company/techflow', icon: 'Linkedin' },
  ],

  // Contact Info
  contactEmail: 'hello@techflow.com',
  contactPhone: '+1 (555) 123-4567',
  address: '123 Innovation Drive, Tech Valley, CA 94000',

  // Newsletter
  newsletterTitle: 'Stay Updated',
  newsletterDescription: 'Get the latest updates on product releases and industry insights.',
  newsletterPlaceholder: 'Enter your email',
  newsletterButtonText: 'Subscribe',

  // Copyright
  copyrightText: '© 2024 TechFlow. All rights reserved.',

  // CTA
  ctaTitle: 'Ready to Transform Your Business?',
  ctaDescription: 'Join thousands of companies already using our platform.',
  ctaButtonText: 'Get Started Free',
  ctaHref: '/signup',
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  const handleNavigation = (href: string) => {
    if (href.startsWith('http')) {
      window.open(href, '_blank', 'noopener,noreferrer');
    } else {
      navigate(href);
    }
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Newsletter signup logic would go here
  };

  const renderSocialIcon = (iconName: string) => {
    switch (iconName) {
      case 'Twitter':
        return <Twitter className="h-5 w-5" />;
      case 'Linkedin':
        return <Linkedin className="h-5 w-5" />;
      case 'Github':
        return <Github className="h-5 w-5" />;
      default:
        return <Mail className="h-5 w-5" />;
    }
  };

  return (
    <footer id="footer" className="bg-background text-foreground border-t border-border">
      {/* CTA Section */}
      <div className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              <span data-editable="ctaTitle">{config.ctaTitle}</span>
            </h2>
            <p className="text-xl mb-8 text-primary-foreground/90">
              <span data-editable="ctaDescription">{config.ctaDescription}</span>
            </p>
            <Button
              size="lg"
              onClick={() => handleNavigation(config.ctaHref)}
              className="bg-background text-foreground hover:bg-background/90"
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
            >
              <span data-editable="ctaButtonText">{config.ctaButtonText}</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-4 md:grid-cols-2">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <h3 className="text-2xl font-bold mb-4">
                <span data-editable="companyName">{config.companyName}</span>
              </h3>
              <p className="text-muted-foreground mb-6 max-w-md">
                <span data-editable="description">{config.description}</span>
              </p>

              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Mail className="h-4 w-4" />
                  <span data-editable="contactEmail">{config.contactEmail}</span>
                </div>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Phone className="h-4 w-4" />
                  <span data-editable="contactPhone">{config.contactPhone}</span>
                </div>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span data-editable="address">{config.address}</span>
                </div>
              </div>
            </div>

            {/* Company Links */}
            <div>
              <h4 className="font-semibold mb-6">Company</h4>
              <ul className="space-y-4">
                {config.companyLinks.map((link, idx) => (
                  <li key={idx}>
                    <button
                      onClick={() => handleNavigation(link.href)}
                      className="text-muted-foreground hover:text-foreground transition-colors"
                      data-editable-href={`companyLinks[${idx}].href`}
                      data-href={link.href}
                    >
                      <span data-editable={`companyLinks[${idx}].label`}>{link.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h4 className="font-semibold mb-4">
                <span data-editable="newsletterTitle">{config.newsletterTitle}</span>
              </h4>
              <p className="text-muted-foreground mb-6">
                <span data-editable="newsletterDescription">{config.newsletterDescription}</span>
              </p>
              <form
                onSubmit={handleNewsletterSubmit}
                className="space-y-3"
                data-form-id="6934ca3f3ae1af107ff3e0fc"
              >
                <input
                  type="email"
                  placeholder={config.newsletterPlaceholder}
                  className="w-full px-3 py-2 bg-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                  data-editable="newsletterPlaceholder"
                />
                <Button type="submit" className="w-full">
                  <span data-editable="newsletterButtonText">{config.newsletterButtonText}</span>
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <Separator />

      {/* Bottom Footer */}
      <div className="py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
            {/* Copyright */}
            <p className="text-muted-foreground text-sm">
              <span data-editable="copyrightText">{config.copyrightText}</span>
            </p>

            {/* Legal Links */}
            <div className="flex items-center gap-6">
              {config.legalLinks.map((link, idx) => (
                <button
                  key={idx}
                  onClick={() => handleNavigation(link.href)}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  data-editable-href={`legalLinks[${idx}].href`}
                  data-href={link.href}
                >
                  <span data-editable={`legalLinks[${idx}].label`}>{link.label}</span>
                </button>
              ))}
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              {config.socialLinks.map((social, idx) => (
                <button
                  key={idx}
                  onClick={() => handleNavigation(social.href)}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  aria-label={social.platform}
                  data-editable-href={`socialLinks[${idx}].href`}
                  data-href={social.href}
                >
                  {renderSocialIcon(social.icon)}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
