import DeepWebScene from "@/components/deep-web-scene"
import { Header } from "@/components/header"

export default function Home() {
  return (
    <div className="h-[600vh]">
      <Header />
      <DeepWebScene />
    </div>
  )
}
