import 'lenis/dist/lenis.css';
import Footer from '../../components/Footer';
import Motion from '../../components/Motion';
import Navbar from '../../components/Navbar';
import styles from './site.module.css';

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <a href="#main" className={styles.skip}>
        Skip to content
      </a>
      <Navbar />
      <main id="main" tabIndex={-1} className={styles.main}>
        {children}
      </main>
      <Footer />
      <Motion />
    </>
  );
}
