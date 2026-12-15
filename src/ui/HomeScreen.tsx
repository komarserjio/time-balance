import { balance, formatBalance, type SessionLog } from '../domain'

export function HomeScreen({ log }: { log: SessionLog }) {
  const minutes = balance(log, new Date())
  const inDebt = minutes < 0
  // The words carry the sign, so the number is shown without a minus.
  const shown = formatBalance(Math.abs(minutes))

  return (
    <main className="screen home" aria-label="Home">
      <div className="balance">
        <p className="balance-say">{inDebt ? 'You owe' : 'You have'}</p>
        <p className={`balance-number num${inDebt ? ' debt' : ''}${shown.length > 5 ? ' long' : ''}`}>
          {shown}
        </p>
        <p className="balance-say">{inDebt ? 'Go earn it back.' : 'to spend.'}</p>
      </div>
    </main>
  )
}
