import { Link } from 'react-router-dom'
import SEO from '../components/seo/SEO'
import { FiArrowRight } from 'react-icons/fi'

export default function NotFound() {
  return (
    <>
      <SEO title="Page not found | Jahanzaib Javed" description="This page does not exist. Browse the services, the blog or the selected work instead." path="/404" noindex />
      <section className="min-h-[80vh] flex items-center justify-center px-6 pt-28 pb-20 text-center">
        <div>
          <p className="font-heading font-bold text-8xl sm:text-9xl text-gradient mb-4">404</p>
          <h1 className="font-heading font-bold text-3xl text-white mb-3">This page could not be found</h1>
          <p className="font-body text-textSecondary mb-8 max-w-md mx-auto">The link may be old, or the page may have moved. These might help:</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/" className="btn-primary">Home <FiArrowRight size={16} /></Link>
            <Link to="/services" className="btn-outline">Services</Link>
            <Link to="/blog" className="btn-outline">Blog</Link>
          </div>
        </div>
      </section>
    </>
  )
}
