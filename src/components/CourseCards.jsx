import './CourseCards.css'

const columns = [
  {
    theme: 'cs',
    items: [
      { code: 'OOP', name: 'Object-Oriented Programming', grade: 'A' },
      { code: 'DaS', name: 'Data Structures', grade: 'B-' },
      { code: 'DiS', name: 'Discrete Structures', grade: 'B' },
    ],
  },
  {
    theme: 'ux',
    items: [
      { code: 'DTF', name: 'Design Thinking I: Foundations', grade: 'A' },
      { code: 'DIS', name: 'Design of Immersive Spaces', grade: 'A-' },
      { code: 'UXS', name: 'User Experience Strategy', grade: 'B+' },
    ],
  },
]

/* Two columns of cards that stack on top of each other as you scroll */
export default function CourseCards() {
  return (
    <div className="courses">
      {columns.map(col => (
        <div key={col.theme} className={`courses__col courses__col--${col.theme}`}>
          {col.items.map(c => (
            <article key={c.code} className="course">
              <div className="course__text">
                <h3 className="course__code">{c.code}</h3>
                <p className="course__name">{c.name}</p>
              </div>
              <span className="course__divider" />
              <span className="course__grade">{c.grade.replace('-', '–')}</span>
            </article>
          ))}
        </div>
      ))}
    </div>
  )
}
