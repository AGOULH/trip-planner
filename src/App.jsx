import { useState } from 'react'
import ApiKeySetup from './components/ApiKeySetup'
import TripForm from './components/TripForm'
import ResultView from './components/ResultView'
import Loader from './components/Loader'
import { generateTripPlan } from './services/gemini'

const API_KEY_STORAGE_KEY = 'trip_planner_gemini_api_key'

function App() {
  const [apiKey, setApiKey] = useState(() => localStorage.getItem(API_KEY_STORAGE_KEY) || '')
  const [plan, setPlan] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSaveApiKey = (value) => {
    setApiKey(value)
    localStorage.setItem(API_KEY_STORAGE_KEY, value)
  }

  const handleSubmitTrip = async (trip) => {
    setError('')
    setPlan(null)

    if (!apiKey) {
      setError('الرجاء إدخال مفتاح Google Gemini API أولًا')
      return
    }

    setLoading(true)
    try {
      const result = await generateTripPlan({ apiKey, trip })
      setPlan(result)
    } catch (err) {
      setError(err.message || 'حدث خطأ أثناء إنشاء الخطة')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app-shell">
      <header className="passport-cover">
        <svg className="passport-emblem" viewBox="0 0 64 64" aria-hidden="true">
          <circle cx="32" cy="32" r="26" />
          <ellipse cx="32" cy="32" rx="11" ry="26" />
          <path d="M6 32h52M10 19h44M10 45h44" />
        </svg>
        <h1>مخطط الرحلات العائلية</h1>
        <p>خطّط رحلتك العائلية القادمة بمساعدة الذكاء الاصطناعي</p>
      </header>

      <main className="app-main">
        <ApiKeySetup apiKey={apiKey} onSave={handleSaveApiKey} />
        <TripForm onSubmit={handleSubmitTrip} submitting={loading} />

        {loading && <Loader label="جارٍ إنشاء خطة الرحلة، قد يستغرق ذلك دقيقة..." />}
        {error && <p className="card error-card">{error}</p>}
        {plan && <ResultView plan={plan} />}
      </main>
    </div>
  )
}

export default App
