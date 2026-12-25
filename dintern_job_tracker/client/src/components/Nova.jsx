const poses = import.meta.glob('../assets/nova/*.png', { eager: true, import: 'default' });
export default function Nova({ pose = 'welcome', size = 180, text }) {
  return <figure className="nova"><img src={poses[`../assets/nova/${pose}.png`]} width={size} alt={`NOVA, ${pose}`} />{text && <figcaption>{text}</figcaption>}</figure>;
}
