// Hover text: the word rolls up and an identical one rolls in from below (Brandon Yasin reference, `.name > span`
// yPercent -100, 0.4s). The copy is drawn by CSS from data-t, so it is not read twice. Only on a fine pointer.
export default function Roll({ children }) {
  return (
    <span className="roll" data-t={children}>
      <span>{children}</span>
    </span>
  )
}
