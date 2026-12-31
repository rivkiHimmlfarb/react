import { useState } from 'react'
import Button from '../components/Button.jsx'
import { useCounter } from '../hooks/useCounter.js'
import './Home.css'

/**
 * דף הבית — נקודת ההתחלה של היישום.
 */
function Home() {
  const [count, { increment, decrement, reset }] = useCounter(0)
  const [color, setColor] = useState('#7c3aed')
  const [note, setNote] = useState('')
  const [notes, setNotes] = useState([])

  const addNote = () => {
    const text = note.trim()
    if (!text) return
    setNotes((prev) => [text, ...prev])
    setNote('')
  }

  const removeNote = (index) => {
    setNotes((prev) => prev.filter((_, i) => i !== index))
  }

  return (
    <main className="home">
      <section id="home" className="home__hero">
        <span className="home__badge">✨ גרסה צבעונית חדשה</span>
        <h1 className="home__title">פרויקט בריאקט — ברוכים הבאים</h1>
        <p className="home__subtitle">
          מוזמנים ללחוץ על הכפתור ולהתחיל לספור
        </p>
        <div className="home__actions">
          <Button onClick={increment}>+</Button>
          <Button variant="secondary" onClick={decrement}>
            −
          </Button>
          <Button variant="ghost" onClick={reset}>
            איפוס
          </Button>
        </div>
        <p className="home__count" aria-live="polite">
          המספר: <strong>{count}</strong>
        </p>
      </section>

      <section className="home__grid">
        <div className="home__card home__card--violet">
          <h2>בוחר צבע</h2>
          <p>בחרו צבע כדי לראות את השינוי:</p>
          <div className="home__color-row">
            <input
              type="color"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              aria-label="בחירת צבע"
            />
            <span
              className="home__color-preview"
              style={{ backgroundColor: color }}
              aria-hidden="true"
            />
            <code>{color}</code>
          </div>
        </div>

        <div className="home__card home__card--pink">
          <h2>רשימת הערות</h2>
          <div className="home__note-form">
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addNote()}
              placeholder="הקלידו הערה..."
              aria-label="הערה חדשה"
            />
            <Button onClick={addNote}>הוספה</Button>
          </div>
          {notes.length === 0 ? (
            <p className="home__empty">אין הערות עדיין</p>
          ) : (
            <ul className="home__notes">
              {notes.map((text, index) => (
                <li key={`${text}-${index}`}>
                  <span>{text}</span>
                  <button
                    type="button"
                    className="home__note-remove"
                    onClick={() => removeNote(index)}
                    aria-label="הסרת הערה"
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="home__card home__card--teal">
          <h2>כרטיס מידע</h2>
          <p>
            פרויקט בסיס בריאקט ו־Vite, עם עיצוב צבעוני ופיצ'רים נוספים
            לבדיקת ה־CD.
          </p>
        </div>
      </section>

      <section id="about" className="home__about">
        <h2>אודות</h2>
        <p>ניתן ללחוץ על הכפתור בכל עת, כדי להגדיל ולהקטין את המונה</p>
      </section>
    </main>
  )
}

export default Home
