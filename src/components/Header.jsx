import Roll from './Roll.jsx'

export default function Header({ closing, onHome, onMenu, onContact, onClose, solid }) {
  return (
    <header className="hd" data-solid={solid || undefined}>
      <button type="button" className="hd-l" onClick={closing ? onClose : onMenu}>
        <Roll>{closing ? 'Close' : 'Menu'}</Roll>
      </button>
      <a className="hd-mark" href="/" onClick={onHome}>
        <img className="hd-logo" src="/logo.svg" alt="Han Bui" />
      </a>
      <button type="button" className="hd-r" onClick={onContact}>
        <Roll>Contact</Roll>
      </button>
    </header>
  )
}
