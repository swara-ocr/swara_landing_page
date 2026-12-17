import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

// Every page except the home page shares this header and footer.
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <SiteHeader />
      {children}
      <SiteFooter />
    </>
  );
}
