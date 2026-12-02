import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiBarChart2, FiChevronDown, FiFileText, FiImage, FiLink, FiLock, FiSearch, FiShield, FiZap } from 'react-icons/fi'
import { Skeleton } from '../components/ui'
import { useAuth } from '../context/AuthContext'
import useFetch from '../hooks/useFetch'
import { dashApi } from '../services/api'

const steps = [
  { icon: FiFileText, title: 'Submit news', text: 'Paste a headline or article, enter a link, or upload a screenshot.' },
  { icon: FiZap, title: 'Model analysis', text: 'A trained TF-IDF text classifier scores the writing patterns in the text.' },
  { icon: FiSearch, title: 'Review the evidence', text: 'See the verdict, confidence, influential words and related fact-checks.' },
]
const features = [
  { icon: FiFileText, title: 'Text analysis', text: 'Headline and full-article classification with keyword explanations.' },
  { icon: FiLink, title: 'URL analysis', text: 'Server-side article extraction with SSRF protection.' },
  { icon: FiImage, title: 'Screenshot OCR', text: 'Extract text from images, edit it, then analyse.' },
  { icon: FiSearch, title: 'Fact-check lookup', text: 'Search existing fact-checks through the Google Fact Check Tools API.' },
  { icon: FiBarChart2, title: 'Analytics dashboard', text: 'Charts built from your real saved analyses.' },
  { icon: FiLock, title: 'Private history', text: 'JWT-protected accounts; each user only sees their own records.' },
]
const why = [
  ['Honest by design', 'Results say "Likely Real/Fake", never "true/false". Confidence is a model score, not a truth probability.'],
  ['Explainable', 'Influential words come from the trained model weights; nothing is invented.'],
  ['Transparent evaluation', 'Metrics describe a held-out split of the training dataset, not real-world fact-check accuracy.'],
  ['Secure', 'Hashed passwords, rate limiting, upload validation and blocked internal URLs.'],
]
const stack = ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Recharts', 'FastAPI', 'Pydantic', 'scikit-learn', 'NLTK', 'TF-IDF', 'MongoDB Atlas', 'Tesseract OCR', 'JWT']
const faq = [
  ['Does "Likely Real" mean the news is true?', 'No. The model only classifies writing patterns learned from a labelled dataset. It cannot verify facts. Use the fact-check lookup and trusted sources for verification.'],
  ['What does the confidence percentage mean?', 'It is the model\'s own score for the predicted class. It is not the probability that the story is factually correct.'],
  ['Why can a result be inconclusive?', 'When the two class scores are too close, the app refuses to guess and marks the result inconclusive.'],
  ['Is my history private?', 'Yes. Every analysis is tied to your account and other users cannot open it.'],
  ['Which files can I upload?', 'JPG, JPEG and PNG screenshots up to 5 MB. Text is extracted with OCR and you can edit it before analysing.'],
]

function Stat({ label, value, loading }) {
  return (
    <div className="glass-card p-6 text-center">
      {loading ? <Skeleton className="mx-auto h-9 w-24" /> : <div className="text-accent text-3xl font-extrabold">{value}</div>}
      <div className="text-muted mt-1 text-sm">{label}</div>
    </div>
  )
}

export default function Home() {
  const { user } = useAuth()
  const [open, setOpen] = useState(0)
  const pub = useFetch(() => dashApi.publicStats(), [])
  const m = pub.data?.model
  const datasetName = m?.dataset?.toUpperCase()

  return (
    <>
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-cyan/40 bg-brand-cyan/10 px-4 py-1 text-xs font-bold text-accent">
            <span className="h-2 w-2 animate-pulse rounded-full bg-brand-cyan" /> News analysis and evidence review
          </span>
          <h1 className="mt-6 text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
            Analyze the story.<br />
            <span className="bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-violet bg-clip-text text-transparent">Review the evidence.</span>
          </h1>
          <p className="text-muted mt-6 max-w-xl text-lg leading-relaxed">
            Paste a headline, share a link or upload a screenshot. The model classifies writing patterns and can surface existing fact-checks; it does not determine whether a story is true.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to={user ? '/check' : '/signup'} className="btn-primary">Check News Now</Link>
            <a href="#features" className="btn-outline">Explore Features</a>
          </div>
          <ul className="text-muted mt-6 flex flex-wrap gap-x-5 gap-y-1 text-xs">
            <li>✓ Explainable results</li><li>✓ Private history</li><li>✓ PDF reports</li>
          </ul>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.15 }}
          className="glass-card p-7" aria-label="Using model results responsibly">
          <span className="text-accent text-xs font-bold uppercase tracking-wider">How to use an analysis</span>
          <h2 className="mt-3 text-2xl font-extrabold">A model signal is not a fact verdict.</h2>
          <p className="text-muted mt-3 text-sm leading-relaxed">
            The classifier learned patterns from a fixed dataset. New events, different languages, and unfamiliar sources may not match those patterns.
          </p>
          <ul className="text-muted mt-5 space-y-3 text-sm">
            <li>• Read the source article and check its publication date.</li>
            <li>• Compare the claim with independent, reputable reporting.</li>
            <li>• Treat model confidence as a score, not the probability that a claim is true.</li>
          </ul>
        </motion.div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <h2 className="text-3xl font-extrabold">How it works</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <div key={title} className="glass-card relative p-6">
              <span className="text-muted absolute right-5 top-4 text-4xl font-extrabold opacity-30">{i + 1}</span>
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-brand-cyan to-brand-violet text-[#06101f]"><Icon /></span>
              <h3 className="mt-4 text-lg font-bold">{title}</h3><p className="text-muted mt-2 text-sm">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-12 sm:px-6">
        <h2 className="text-3xl font-extrabold">Key features</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, text }) => (
            <div key={title} className="glass-card p-6 transition hover:-translate-y-1">
              <Icon className="text-accent text-2xl" /><h3 className="mt-4 font-bold">{title}</h3><p className="text-muted mt-1 text-sm">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <h2 className="text-3xl font-extrabold">Platform statistics</h2>
        <p className="text-muted mt-1 text-sm">Live numbers from the database.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Stat label="News analysed" value={pub.data?.total_analyses?.toLocaleString()} loading={pub.loading} />
          <Stat label="Registered users" value={pub.data?.total_users?.toLocaleString()} loading={pub.loading} />
          <Stat label={datasetName ? `${datasetName} test-set accuracy` : 'Test-set accuracy'} value={m ? `${(m.accuracy * 100).toFixed(1)}%` : 'Not trained'} loading={pub.loading} />
          <Stat label={datasetName ? `${datasetName} test-set F1-score` : 'Test-set F1-score'} value={m ? `${(m.f1 * 100).toFixed(1)}%` : 'Not trained'} loading={pub.loading} />
        </div>
        <p className="text-muted mt-3 text-xs">These scores measure performance on a held-out portion of the named dataset. They are not a measure of real-world fact-checking accuracy.</p>
        {pub.error && <p className="text-muted mt-3 text-xs">Statistics are unavailable while the backend is offline.</p>}
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <h2 className="text-3xl font-extrabold">Why choose us</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {why.map(([t, d]) => (
            <div key={t} className="glass-card flex gap-4 p-6"><FiShield className="text-accent mt-1 shrink-0 text-xl" /><div><h3 className="font-bold">{t}</h3><p className="text-muted mt-1 text-sm">{d}</p></div></div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <h2 className="text-3xl font-extrabold">Technology stack</h2>
        <div className="mt-6 flex flex-wrap gap-3">{stack.map((s) => <span key={s} className="glass-card px-4 py-2 text-sm font-semibold">{s}</span>)}</div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <h2 className="text-3xl font-extrabold">FAQ</h2>
        <div className="mt-6 space-y-3">
          {faq.map(([q, a], i) => (
            <div key={q} className="glass-card">
              <button className="flex w-full cursor-pointer items-center justify-between gap-4 p-4 text-left font-semibold" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                {q}<FiChevronDown className={`shrink-0 transition ${open === i ? 'rotate-180' : ''}`} />
              </button>
              {open === i && <p className="text-muted px-4 pb-4 text-sm">{a}</p>}
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
