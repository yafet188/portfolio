import { Link } from 'react-router-dom'
import Nav from '../components/Nav'
import PageTitle from '../components/PageTitle'
import Footer from '../components/Footer'
import './InnerPage.css'
import './NotFound.css'

export default function NotFound() {
  return (
    <div className="inner-page">
      <Nav />
      <main className="inner-page__body">
        <PageTitle>404</PageTitle>
        <p className="notfound__msg">
          Ooops! Something went wrong. Please go back to <Link to="/">homepage</Link>.
        </p>
      </main>
      <Footer />
    </div>
  )
}
