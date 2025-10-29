import { Header } from "@/components/header"
import { ScrollSection } from "@/components/scroll-section"
import { HistorySection } from "@/components/history-section"

export default function AboutPageEN() {
  const sentences = [
    {
      text: "Digital World Protected by AI",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=80",
    },
    {
      text: "Our mission is to protect our customers' valuable data and privacy\nby providing reliable security services.",
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1920&q=80",
    },
    {
      text: "Our vision is to create an environment where everyone can safely explore \n the digital world.",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=80",
    },
    {
      text: "To achieve this, we develop innovative security solutions that detect\nand block malicious web threats using our proprietary concealment\ndetection technology based on digital chain principles.",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1920&q=80",
    },
  ]

  const histories = [
    {
      year: "2024 ~",
      items: [
        { month: "2024.06", content: "Selected for Small and Medium Business Smart Service Support Project" },
        { month: "2024.06", content: "Korea Internet & Security Agency AI Security Prototype Development R&D" },
        { month: "2024.05", content: "Owl GS(Good Software) Grade 1" },
        { month: "2024.05", content: "Selected for Ministry of SMEs and Startups Startup Growth Stepping Stone R&D" },
        { month: "2024.05", content: "Selected for Small and Medium Business Cloud Service Supply Expansion Project" },
        { month: "2024.03", content: "ISO 9001, 14001 Certification" },
      ],
    },
    {
      year: "2023",
      items: [
        { month: "2023.12", content: "Selected as Korea Data Agency Data Voucher Supply Company" },
        { month: "2023.11", content: "Filed 1 Domestic Patent and 1 International PCT Patent" },
        { month: "2023.11", content: "Selected for SME R&D Capacity Enhancement Research Planning Support Project" },
        { month: "2023.11", content: "Selected as Korea University Crimson Overseas Patent Application Support Company" },
        { month: "2023.08", content: "Selected for SBA Seoul Innovation Challenge (Preliminary)" },
        { month: "2023.08", content: "Good Startup Grand Prize AI Security Solution Category" },
        { month: "2023.07", content: "Patent Filed: Method and System for Deriving Optimal Path of System API for Malicious Code Detection" },
        { month: "2023.07", content: "KISA Cybersecurity AI Big Data Enhancement Contract" },
        { month: "2023.06", content: "KISA Cyber Incident Analysis and Response Integrated Management System ISP" },
        { month: "2023.05", content: "Selected for K-Startup Information Security Growth Company Support Program" },
        { month: "2023.04", content: "Selected for Ministry of SMEs and Startups Early-Stage Startup Package Support" },
        { month: "2023.04", content: "Received Excellent Evaluation from Ministry of SMEs and Startups Startup University Support" },
        { month: "2023.03", content: "Conducted Cloud-based Development Environment Mock Security Audit" },
        { month: "2023.02", content: "Venture Company Certification" },
      ],
    },
    {
      year: "2022",
      items: [
        { month: "2022.12", content: "Establishment of Corporate Research Institute" },
        { month: "2022.12", content: "KISA C-TAS Cyber Threat Information Sharing Member" },
        { month: "2022.12", content: "Selected as Korea Data Agency Data Voucher Supply Company" },
        { month: "2022.11", content: "ETRI Open Source Verification Tool Server Security Project Contract" },
        { month: "2022.10", content: "Joint Research Agreement with Korea University Graduate School of Information Security on Threat Intelligence" },
        { month: "2022.10", content: "Igloo Corporation Financial Security Control Project Contract (22.10~)" },
        { month: "2022.07", content: "Selected for Ministry of SMEs and Startups Startup University Support" },
        { month: "2022.06", content: "Patent Filed: Abnormal Content Detection Method Based on Link Characteristic Analysis" },
        { month: "2022.05", content: "PotatoNet Co., Ltd. Established" },
      ],
    },
  ]

  return (
    <main className="bg-black">
      <ScrollSection sentences={sentences} />
      <HistorySection histories={histories} />
    </main>
  )
}
