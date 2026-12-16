import './Command.css'

export default function Command({ text }: { text: string }) {
  // split into words; words like (target) get colored
  const parts = text.split(' ')

  return (
    <code className="command">
      {parts.map((part, i) => (
        <span key={i} className={part.startsWith('(') ? 'arg' : 'cmd'}>
          {part}{' '}
        </span>
      ))}
    </code>
  )
}