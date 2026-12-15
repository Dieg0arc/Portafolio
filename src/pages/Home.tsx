import HeroDive from '../home/HeroDive'
import SkyCorridor from '../home/SkyCorridor'
import LiveClose from '../home/LiveClose'

// Inicio: el hero, las nubes y un pasillo en el cielo donde vas pasando por
// cada isla (una parte de la vida de Diego). Cada isla lleva a su página.
export default function Home() {
  return (
    <main>
      <HeroDive />
      <SkyCorridor />
      <LiveClose />
    </main>
  )
}
