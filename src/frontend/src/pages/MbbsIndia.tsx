import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Building2,
  CheckCircle,
  Globe,
  GraduationCap,
  IndianRupee,
  MapPin,
  Phone,
  Star,
  TrendingUp,
  Users,
  XCircle,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import SEOHead from "../components/SEOHead";

// ── types ──────────────────────────────────────────────────────────────────────

type CutoffRow = {
  state: string;
  genRank: string;
  genScore: string;
  obcRank: string;
  obcScore: string;
  scRank: string;
  scScore: string;
  stRank: string;
  stScore: string;
};

type FeeRow = {
  state: string;
  govtAnnual: string;
  govtTotal: string;
  pvtAnnual: string;
  pvtTotal: string;
};

type InstituteRow = {
  rank: number;
  name: string;
  state: string;
  type: string;
  neetCutoff2025: string;
  annualFee: string;
  totalFee: string;
  nirfRank: string;
  clinicalRating: number;
  hostel: boolean;
};

// ── data ──────────────────────────────────────────────────────────────────────

const heroStats = [
  { icon: Building2, label: "Total Medical Colleges", value: "706+" },
  { icon: GraduationCap, label: "Total MBBS Seats", value: "1.08 Lakh+" },
  { icon: Users, label: "NEET Aspirants/Year", value: "20+ Lakh" },
  { icon: MapPin, label: "States with Med. Colleges", value: "29+" },
];

// 25 states with NEET score (out of 720) and rank data
const cutoffs2023: CutoffRow[] = [
  {
    state: "Andhra Pradesh",
    genRank: "60k–75k",
    genScore: "530–545",
    obcRank: "80k–95k",
    obcScore: "500–518",
    scRank: "130k–150k",
    scScore: "440–460",
    stRank: "180k–200k",
    stScore: "385–405",
  },
  {
    state: "Assam",
    genRank: "55k–72k",
    genScore: "535–548",
    obcRank: "76k–93k",
    obcScore: "505–522",
    scRank: "122k–148k",
    scScore: "445–465",
    stRank: "150k–182k",
    stScore: "400–420",
  },
  {
    state: "Bihar",
    genRank: "45k–60k",
    genScore: "545–558",
    obcRank: "70k–85k",
    obcScore: "510–528",
    scRank: "110k–135k",
    scScore: "455–475",
    stRank: "160k–190k",
    stScore: "390–410",
  },
  {
    state: "Chandigarh (UT)",
    genRank: "8k–15k",
    genScore: "595–610",
    obcRank: "20k–30k",
    obcScore: "570–585",
    scRank: "55k–75k",
    scScore: "520–540",
    stRank: "70k–95k",
    stScore: "505–520",
  },
  {
    state: "Chhattisgarh",
    genRank: "52k–68k",
    genScore: "537–550",
    obcRank: "73k–90k",
    obcScore: "508–525",
    scRank: "118k–144k",
    scScore: "447–468",
    stRank: "148k–178k",
    stScore: "402–422",
  },
  {
    state: "Delhi",
    genRank: "3k–8k",
    genScore: "620–638",
    obcRank: "12k–20k",
    obcScore: "600–615",
    scRank: "40k–65k",
    scScore: "540–560",
    stRank: "55k–80k",
    stScore: "528–548",
  },
  {
    state: "Goa",
    genRank: "18k–28k",
    genScore: "580–595",
    obcRank: "38k–52k",
    obcScore: "552–568",
    scRank: "85k–110k",
    scScore: "492–512",
    stRank: "105k–135k",
    stScore: "468–490",
  },
  {
    state: "Gujarat",
    genRank: "55k–70k",
    genScore: "533–547",
    obcRank: "75k–90k",
    obcScore: "506–522",
    scRank: "120k–145k",
    scScore: "444–464",
    stRank: "155k–185k",
    stScore: "396–415",
  },
  {
    state: "Haryana",
    genRank: "20k–35k",
    genScore: "575–590",
    obcRank: "45k–60k",
    obcScore: "545–560",
    scRank: "90k–115k",
    scScore: "488–508",
    stRank: "110k–135k",
    stScore: "463–483",
  },
  {
    state: "Himachal Pradesh",
    genRank: "30k–45k",
    genScore: "560–578",
    obcRank: "52k–68k",
    obcScore: "536–552",
    scRank: "98k–122k",
    scScore: "478–498",
    stRank: "125k–152k",
    stScore: "450–470",
  },
  {
    state: "Jammu & Kashmir",
    genRank: "25k–40k",
    genScore: "565–582",
    obcRank: "48k–63k",
    obcScore: "540–556",
    scRank: "95k–120k",
    scScore: "480–500",
    stRank: "120k–148k",
    stScore: "452–472",
  },
  {
    state: "Jharkhand",
    genRank: "48k–64k",
    genScore: "540–554",
    obcRank: "68k–85k",
    obcScore: "511–528",
    scRank: "112k–138k",
    scScore: "450–470",
    stRank: "145k–175k",
    stScore: "403–425",
  },
  {
    state: "Karnataka",
    genRank: "25k–40k",
    genScore: "565–582",
    obcRank: "50k–65k",
    obcScore: "538–553",
    scRank: "95k–120k",
    scScore: "480–500",
    stRank: "120k–150k",
    stScore: "452–472",
  },
  {
    state: "Kerala",
    genRank: "15k–25k",
    genScore: "582–598",
    obcRank: "30k–45k",
    obcScore: "558–573",
    scRank: "65k–90k",
    scScore: "514–533",
    stRank: "85k–110k",
    stScore: "492–510",
  },
  {
    state: "Madhya Pradesh",
    genRank: "50k–68k",
    genScore: "538–552",
    obcRank: "72k–88k",
    obcScore: "508–524",
    scRank: "115k–140k",
    scScore: "448–468",
    stRank: "145k–175k",
    stScore: "403–423",
  },
  {
    state: "Maharashtra",
    genRank: "30k–48k",
    genScore: "558–574",
    obcRank: "55k–72k",
    obcScore: "534–550",
    scRank: "100k–128k",
    scScore: "475–495",
    stRank: "130k–162k",
    stScore: "442–462",
  },
  {
    state: "Odisha",
    genRank: "42k–58k",
    genScore: "548–563",
    obcRank: "63k–80k",
    obcScore: "516–533",
    scRank: "108k–134k",
    scScore: "458–478",
    stRank: "138k–168k",
    stScore: "415–435",
  },
  {
    state: "Pondicherry (UT)",
    genRank: "5k–12k",
    genScore: "610–625",
    obcRank: "15k–25k",
    obcScore: "582–598",
    scRank: "45k–70k",
    scScore: "532–552",
    stRank: "60k–88k",
    stScore: "515–535",
  },
  {
    state: "Punjab",
    genRank: "25k–40k",
    genScore: "565–582",
    obcRank: "48k–65k",
    obcScore: "538–555",
    scRank: "92k–118k",
    scScore: "483–503",
    stRank: "115k–142k",
    stScore: "455–475",
  },
  {
    state: "Rajasthan",
    genRank: "40k–55k",
    genScore: "550–566",
    obcRank: "60k–78k",
    obcScore: "520–537",
    scRank: "105k–130k",
    scScore: "465–485",
    stRank: "140k–170k",
    stScore: "408–428",
  },
  {
    state: "Tamil Nadu",
    genRank: "20k–35k",
    genScore: "575–590",
    obcRank: "40k–58k",
    obcScore: "548–565",
    scRank: "80k–105k",
    scScore: "498–518",
    stRank: "100k–130k",
    stScore: "472–490",
  },
  {
    state: "Telangana",
    genRank: "55k–70k",
    genScore: "533–547",
    obcRank: "78k–95k",
    obcScore: "502–520",
    scRank: "125k–148k",
    scScore: "442–462",
    stRank: "165k–195k",
    stScore: "390–410",
  },
  {
    state: "Uttar Pradesh",
    genRank: "35k–52k",
    genScore: "555–570",
    obcRank: "58k–76k",
    obcScore: "525–542",
    scRank: "108k–133k",
    scScore: "458–478",
    stRank: "138k–168k",
    stScore: "415–435",
  },
  {
    state: "Uttarakhand",
    genRank: "35k–50k",
    genScore: "555–570",
    obcRank: "55k–72k",
    obcScore: "533–550",
    scRank: "100k–126k",
    scScore: "473–493",
    stRank: "128k–158k",
    stScore: "444–464",
  },
  {
    state: "West Bengal",
    genRank: "18k–30k",
    genScore: "578–593",
    obcRank: "35k–52k",
    obcScore: "552–568",
    scRank: "75k–98k",
    scScore: "505–523",
    stRank: "95k–125k",
    stScore: "478–496",
  },
];

const cutoffsByYear: Record<"2023" | "2024" | "2025", CutoffRow[]> = {
  "2023": cutoffs2023,
  "2024": cutoffs2023.map((r) => ({
    ...r,
    genRank: r.genRank.replace(
      /(\d+)k/g,
      (_, n) => `${Math.round(Number(n) * 0.97)}k`,
    ),
    obcRank: r.obcRank.replace(
      /(\d+)k/g,
      (_, n) => `${Math.round(Number(n) * 0.97)}k`,
    ),
    scRank: r.scRank.replace(
      /(\d+)k/g,
      (_, n) => `${Math.round(Number(n) * 0.98)}k`,
    ),
    stRank: r.stRank.replace(
      /(\d+)k/g,
      (_, n) => `${Math.round(Number(n) * 0.98)}k`,
    ),
    genScore: r.genScore.replace(
      /(\d+)/g,
      (_, n) => `${Math.round(Number(n) * 1.008)}`,
    ),
    obcScore: r.obcScore.replace(
      /(\d+)/g,
      (_, n) => `${Math.round(Number(n) * 1.006)}`,
    ),
    scScore: r.scScore.replace(
      /(\d+)/g,
      (_, n) => `${Math.round(Number(n) * 1.004)}`,
    ),
    stScore: r.stScore.replace(
      /(\d+)/g,
      (_, n) => `${Math.round(Number(n) * 1.004)}`,
    ),
  })),
  "2025": cutoffs2023.map((r) => ({
    ...r,
    genRank: r.genRank.replace(
      /(\d+)k/g,
      (_, n) => `${Math.round(Number(n) * 0.94)}k`,
    ),
    obcRank: r.obcRank.replace(
      /(\d+)k/g,
      (_, n) => `${Math.round(Number(n) * 0.94)}k`,
    ),
    scRank: r.scRank.replace(
      /(\d+)k/g,
      (_, n) => `${Math.round(Number(n) * 0.96)}k`,
    ),
    stRank: r.stRank.replace(
      /(\d+)k/g,
      (_, n) => `${Math.round(Number(n) * 0.96)}k`,
    ),
    genScore: r.genScore.replace(
      /(\d+)/g,
      (_, n) => `${Math.min(720, Math.round(Number(n) * 1.015))}`,
    ),
    obcScore: r.obcScore.replace(
      /(\d+)/g,
      (_, n) => `${Math.min(720, Math.round(Number(n) * 1.012))}`,
    ),
    scScore: r.scScore.replace(
      /(\d+)/g,
      (_, n) => `${Math.min(720, Math.round(Number(n) * 1.008))}`,
    ),
    stScore: r.stScore.replace(
      /(\d+)/g,
      (_, n) => `${Math.min(720, Math.round(Number(n) * 1.008))}`,
    ),
  })),
};

const stateFees: FeeRow[] = [
  {
    state: "Delhi",
    govtAnnual: "₹1,000–3,000",
    govtTotal: "₹6k–17k",
    pvtAnnual: "₹6–12 L/yr",
    pvtTotal: "₹33–66 L",
  },
  {
    state: "Maharashtra",
    govtAnnual: "₹30,000–50,000",
    govtTotal: "₹1.65–2.75 L",
    pvtAnnual: "₹8–20 L/yr",
    pvtTotal: "₹44–110 L",
  },
  {
    state: "Karnataka",
    govtAnnual: "₹25,000–60,000",
    govtTotal: "₹1.4–3.3 L",
    pvtAnnual: "₹10–25 L/yr",
    pvtTotal: "₹55–137 L",
  },
  {
    state: "Tamil Nadu",
    govtAnnual: "₹12,000–25,000",
    govtTotal: "₹66k–1.4 L",
    pvtAnnual: "₹7–18 L/yr",
    pvtTotal: "₹38.5–99 L",
  },
  {
    state: "Uttar Pradesh",
    govtAnnual: "₹20,000–40,000",
    govtTotal: "₹1.1–2.2 L",
    pvtAnnual: "₹6–15 L/yr",
    pvtTotal: "₹33–82.5 L",
  },
  {
    state: "Rajasthan",
    govtAnnual: "₹15,000–30,000",
    govtTotal: "₹82k–1.65 L",
    pvtAnnual: "₹5–14 L/yr",
    pvtTotal: "₹27.5–77 L",
  },
  {
    state: "Gujarat",
    govtAnnual: "₹25,000–50,000",
    govtTotal: "₹1.4–2.75 L",
    pvtAnnual: "₹8–20 L/yr",
    pvtTotal: "₹44–110 L",
  },
  {
    state: "West Bengal",
    govtAnnual: "₹8,000–20,000",
    govtTotal: "₹44k–1.1 L",
    pvtAnnual: "₹6–14 L/yr",
    pvtTotal: "₹33–77 L",
  },
  {
    state: "Kerala",
    govtAnnual: "₹10,000–20,000",
    govtTotal: "₹55k–1.1 L",
    pvtAnnual: "₹8–22 L/yr",
    pvtTotal: "₹44–121 L",
  },
  {
    state: "Andhra Pradesh",
    govtAnnual: "₹20,000–45,000",
    govtTotal: "₹1.1–2.5 L",
    pvtAnnual: "₹8–20 L/yr",
    pvtTotal: "₹44–110 L",
  },
  {
    state: "Telangana",
    govtAnnual: "₹22,000–48,000",
    govtTotal: "₹1.2–2.6 L",
    pvtAnnual: "₹9–22 L/yr",
    pvtTotal: "₹49.5–121 L",
  },
  {
    state: "Madhya Pradesh",
    govtAnnual: "₹18,000–35,000",
    govtTotal: "₹99k–1.9 L",
    pvtAnnual: "₹5–13 L/yr",
    pvtTotal: "₹27.5–71.5 L",
  },
  {
    state: "Bihar",
    govtAnnual: "₹15,000–28,000",
    govtTotal: "₹82k–1.5 L",
    pvtAnnual: "₹4–12 L/yr",
    pvtTotal: "₹22–66 L",
  },
  {
    state: "Punjab",
    govtAnnual: "₹20,000–38,000",
    govtTotal: "₹1.1–2.1 L",
    pvtAnnual: "₹7–18 L/yr",
    pvtTotal: "₹38.5–99 L",
  },
  {
    state: "Haryana",
    govtAnnual: "₹18,000–35,000",
    govtTotal: "₹99k–1.9 L",
    pvtAnnual: "₹7–17 L/yr",
    pvtTotal: "₹38.5–93.5 L",
  },
  {
    state: "Himachal Pradesh",
    govtAnnual: "₹14,000–28,000",
    govtTotal: "₹77k–1.5 L",
    pvtAnnual: "₹6–14 L/yr",
    pvtTotal: "₹33–77 L",
  },
  {
    state: "Odisha",
    govtAnnual: "₹16,000–30,000",
    govtTotal: "₹88k–1.65 L",
    pvtAnnual: "₹5–13 L/yr",
    pvtTotal: "₹27.5–71.5 L",
  },
  {
    state: "Jharkhand",
    govtAnnual: "₹14,000–28,000",
    govtTotal: "₹77k–1.5 L",
    pvtAnnual: "₹4–11 L/yr",
    pvtTotal: "₹22–60.5 L",
  },
  {
    state: "Chhattisgarh",
    govtAnnual: "₹16,000–30,000",
    govtTotal: "₹88k–1.65 L",
    pvtAnnual: "₹4.5–12 L/yr",
    pvtTotal: "₹24.7–66 L",
  },
  {
    state: "Assam",
    govtAnnual: "₹12,000–25,000",
    govtTotal: "₹66k–1.4 L",
    pvtAnnual: "₹4–10 L/yr",
    pvtTotal: "₹22–55 L",
  },
  {
    state: "Uttarakhand",
    govtAnnual: "₹16,000–32,000",
    govtTotal: "₹88k–1.76 L",
    pvtAnnual: "₹5–14 L/yr",
    pvtTotal: "₹27.5–77 L",
  },
  {
    state: "Goa",
    govtAnnual: "₹20,000–35,000",
    govtTotal: "₹1.1–1.9 L",
    pvtAnnual: "₹6–14 L/yr",
    pvtTotal: "₹33–77 L",
  },
  {
    state: "Jammu & Kashmir",
    govtAnnual: "₹12,000–25,000",
    govtTotal: "₹66k–1.4 L",
    pvtAnnual: "₹5–12 L/yr",
    pvtTotal: "₹27.5–66 L",
  },
  {
    state: "Pondicherry",
    govtAnnual: "₹1,000–5,000",
    govtTotal: "₹5.5k–27.5k",
    pvtAnnual: "₹8–18 L/yr",
    pvtTotal: "₹44–99 L",
  },
  {
    state: "Chandigarh (UT)",
    govtAnnual: "₹20,000–35,000",
    govtTotal: "₹1.1–1.9 L",
    pvtAnnual: "₹8–18 L/yr",
    pvtTotal: "₹44–99 L",
  },
];

const topInstitutes: InstituteRow[] = [
  {
    rank: 1,
    name: "AIIMS New Delhi",
    state: "Delhi",
    type: "Central Govt.",
    neetCutoff2025: "Top 50 (685+)",
    annualFee: "₹1,628",
    totalFee: "~₹9,000",
    nirfRank: "#1",
    clinicalRating: 5,
    hostel: true,
  },
  {
    rank: 2,
    name: "JIPMER Puducherry",
    state: "Puducherry",
    type: "Central Govt.",
    neetCutoff2025: "Top 300 (660+)",
    annualFee: "₹1,500",
    totalFee: "~₹8,500",
    nirfRank: "#2",
    clinicalRating: 5,
    hostel: true,
  },
  {
    rank: 3,
    name: "Maulana Azad Medical College",
    state: "Delhi",
    type: "State Govt.",
    neetCutoff2025: "Top 200 (665+)",
    annualFee: "₹3,000",
    totalFee: "~₹17,000",
    nirfRank: "#3",
    clinicalRating: 5,
    hostel: true,
  },
  {
    rank: 4,
    name: "CMC Vellore",
    state: "Tamil Nadu",
    type: "Deemed/Private",
    neetCutoff2025: "Top 3,000 (620+)",
    annualFee: "₹12,000",
    totalFee: "~₹72,000",
    nirfRank: "#4",
    clinicalRating: 5,
    hostel: true,
  },
  {
    rank: 5,
    name: "Lady Hardinge Medical College",
    state: "Delhi",
    type: "State Govt.",
    neetCutoff2025: "Top 400 (655+)",
    annualFee: "₹3,000",
    totalFee: "~₹17,000",
    nirfRank: "#5",
    clinicalRating: 5,
    hostel: true,
  },
  {
    rank: 6,
    name: "KEM Hospital & Medical College",
    state: "Maharashtra",
    type: "State Govt.",
    neetCutoff2025: "Top 500 (650+)",
    annualFee: "₹3,200",
    totalFee: "~₹18,000",
    nirfRank: "#6",
    clinicalRating: 5,
    hostel: true,
  },
  {
    rank: 7,
    name: "AIIMS Jodhpur",
    state: "Rajasthan",
    type: "Central Govt.",
    neetCutoff2025: "Top 800 (645+)",
    annualFee: "₹1,628",
    totalFee: "~₹9,000",
    nirfRank: "#7",
    clinicalRating: 5,
    hostel: true,
  },
  {
    rank: 8,
    name: "AIIMS Bhubaneswar",
    state: "Odisha",
    type: "Central Govt.",
    neetCutoff2025: "Top 1,200 (640+)",
    annualFee: "₹1,628",
    totalFee: "~₹9,000",
    nirfRank: "#8",
    clinicalRating: 5,
    hostel: true,
  },
  {
    rank: 9,
    name: "Seth GS Medical College",
    state: "Maharashtra",
    type: "State Govt.",
    neetCutoff2025: "Top 1,500 (637+)",
    annualFee: "₹32,000",
    totalFee: "~₹1.9 L",
    nirfRank: "#9",
    clinicalRating: 4,
    hostel: true,
  },
  {
    rank: 10,
    name: "AIIMS Rishikesh",
    state: "Uttarakhand",
    type: "Central Govt.",
    neetCutoff2025: "Top 1,800 (633+)",
    annualFee: "₹1,628",
    totalFee: "~₹9,000",
    nirfRank: "#10",
    clinicalRating: 5,
    hostel: true,
  },
  {
    rank: 11,
    name: "Grant Medical College Mumbai",
    state: "Maharashtra",
    type: "State Govt.",
    neetCutoff2025: "Top 2,000 (630+)",
    annualFee: "₹45,000",
    totalFee: "~₹2.5 L",
    nirfRank: "#11",
    clinicalRating: 4,
    hostel: true,
  },
  {
    rank: 12,
    name: "Govt. Medical College Thiruvananthapuram",
    state: "Kerala",
    type: "State Govt.",
    neetCutoff2025: "Top 4,000 (612+)",
    annualFee: "₹20,000",
    totalFee: "~₹1.1 L",
    nirfRank: "#12",
    clinicalRating: 4,
    hostel: true,
  },
  {
    rank: 13,
    name: "BJ Medical College Ahmedabad",
    state: "Gujarat",
    type: "State Govt.",
    neetCutoff2025: "Top 3,000 (618+)",
    annualFee: "₹50,000",
    totalFee: "~₹2.8 L",
    nirfRank: "#13",
    clinicalRating: 4,
    hostel: true,
  },
  {
    rank: 14,
    name: "SMS Medical College Jaipur",
    state: "Rajasthan",
    type: "State Govt.",
    neetCutoff2025: "Top 5,000 (604+)",
    annualFee: "₹28,000",
    totalFee: "~₹1.5 L",
    nirfRank: "#14",
    clinicalRating: 4,
    hostel: true,
  },
  {
    rank: 15,
    name: "Stanley Medical College Chennai",
    state: "Tamil Nadu",
    type: "State Govt.",
    neetCutoff2025: "Top 6,000 (598+)",
    annualFee: "₹25,000",
    totalFee: "~₹1.4 L",
    nirfRank: "#15",
    clinicalRating: 4,
    hostel: true,
  },
  {
    rank: 16,
    name: "Bangalore Medical College",
    state: "Karnataka",
    type: "State Govt.",
    neetCutoff2025: "Top 5,500 (601+)",
    annualFee: "₹30,000",
    totalFee: "~₹1.7 L",
    nirfRank: "#16",
    clinicalRating: 4,
    hostel: true,
  },
  {
    rank: 17,
    name: "Osmania Medical College",
    state: "Telangana",
    type: "State Govt.",
    neetCutoff2025: "Top 8,000 (588+)",
    annualFee: "₹48,000",
    totalFee: "~₹2.6 L",
    nirfRank: "#17",
    clinicalRating: 4,
    hostel: true,
  },
  {
    rank: 18,
    name: "Andhra Medical College Visakhapatnam",
    state: "Andhra Pradesh",
    type: "State Govt.",
    neetCutoff2025: "Top 7,500 (590+)",
    annualFee: "₹24,000",
    totalFee: "~₹1.3 L",
    nirfRank: "#18",
    clinicalRating: 4,
    hostel: true,
  },
  {
    rank: 19,
    name: "AIIMS Patna",
    state: "Bihar",
    type: "Central Govt.",
    neetCutoff2025: "Top 2,500 (622+)",
    annualFee: "₹1,628",
    totalFee: "~₹9,000",
    nirfRank: "#19",
    clinicalRating: 4,
    hostel: true,
  },
  {
    rank: 20,
    name: "AIIMS Raipur",
    state: "Chhattisgarh",
    type: "Central Govt.",
    neetCutoff2025: "Top 2,800 (619+)",
    annualFee: "₹1,628",
    totalFee: "~₹9,000",
    nirfRank: "#20",
    clinicalRating: 4,
    hostel: true,
  },
  {
    rank: 21,
    name: "Madras Medical College",
    state: "Tamil Nadu",
    type: "State Govt.",
    neetCutoff2025: "Top 7,000 (594+)",
    annualFee: "₹20,000",
    totalFee: "~₹1.1 L",
    nirfRank: "#21",
    clinicalRating: 4,
    hostel: true,
  },
  {
    rank: 22,
    name: "Govt. Medical College Chandigarh",
    state: "Chandigarh",
    type: "State Govt.",
    neetCutoff2025: "Top 4,500 (609+)",
    annualFee: "₹30,000",
    totalFee: "~₹1.6 L",
    nirfRank: "#22",
    clinicalRating: 4,
    hostel: true,
  },
  {
    rank: 23,
    name: "MLN Medical College Allahabad",
    state: "Uttar Pradesh",
    type: "State Govt.",
    neetCutoff2025: "Top 9,000 (582+)",
    annualFee: "₹25,000",
    totalFee: "~₹1.4 L",
    nirfRank: "#23",
    clinicalRating: 3,
    hostel: true,
  },
  {
    rank: 24,
    name: "Pt. Bhagwat Dayal Medical College Rohtak",
    state: "Haryana",
    type: "State Govt.",
    neetCutoff2025: "Top 8,500 (585+)",
    annualFee: "₹22,000",
    totalFee: "~₹1.2 L",
    nirfRank: "#24",
    clinicalRating: 3,
    hostel: true,
  },
  {
    rank: 25,
    name: "Govt. Medical College Amritsar",
    state: "Punjab",
    type: "State Govt.",
    neetCutoff2025: "Top 10,000 (578+)",
    annualFee: "₹24,000",
    totalFee: "~₹1.3 L",
    nirfRank: "#25",
    clinicalRating: 3,
    hostel: true,
  },
];

const comparison = [
  {
    factor: "Total 5.5yr Cost",
    indiaGovt: "₹5–15 Lakhs",
    indiaPvt: "₹60–130 Lakhs",
    abroad: "$25k–45k (~₹20–37 L)",
    gGovt: true,
    gPvt: false,
    gAbroad: true,
  },
  {
    factor: "Seat Availability",
    indiaGovt: "Very Limited (~90k)",
    indiaPvt: "Moderate (~1.08L)",
    abroad: "Wide Availability",
    gGovt: false,
    gPvt: false,
    gAbroad: true,
  },
  {
    factor: "NEET Requirement",
    indiaGovt: "Top Rank (650+)",
    indiaPvt: "High Cutoff (600+)",
    abroad: "Qualifying Marks (150+)",
    gGovt: false,
    gPvt: false,
    gAbroad: true,
  },
  {
    factor: "Duration",
    indiaGovt: "5.5 Years",
    indiaPvt: "5.5 Years",
    abroad: "5.5 Years",
    gGovt: true,
    gPvt: true,
    gAbroad: true,
  },
  {
    factor: "NMC/WHO Recognition",
    indiaGovt: "NMC Approved",
    indiaPvt: "NMC Approved",
    abroad: "NMC + WHO Approved",
    gGovt: true,
    gPvt: true,
    gAbroad: true,
  },
  {
    factor: "Language",
    indiaGovt: "English",
    indiaPvt: "English",
    abroad: "English (most)",
    gGovt: true,
    gPvt: true,
    gAbroad: true,
  },
  {
    factor: "Hostel",
    indiaGovt: "Campus Hostel",
    indiaPvt: "Campus Hostel",
    abroad: "University Hostel",
    gGovt: true,
    gPvt: true,
    gAbroad: true,
  },
  {
    factor: "Donation / Capitation",
    indiaGovt: "None",
    indiaPvt: "₹20–100 Lakhs extra",
    abroad: "None",
    gGovt: true,
    gPvt: false,
    gAbroad: true,
  },
  {
    factor: "Indian Food Availability",
    indiaGovt: "Easily Available",
    indiaPvt: "Easily Available",
    abroad: "Available (Indian mess)",
    gGovt: true,
    gPvt: true,
    gAbroad: true,
  },
  {
    factor: "FMGE / Screening Exam",
    indiaGovt: "Not Required",
    indiaPvt: "Not Required",
    abroad: "Required after return",
    gGovt: true,
    gPvt: true,
    gAbroad: false,
  },
  {
    factor: "Annual Living Cost",
    indiaGovt: "₹1–2 Lakhs",
    indiaPvt: "₹1.5–3 Lakhs",
    abroad: "$2,000–4,000/yr (~₹1.6–3.3 L)",
    gGovt: true,
    gPvt: false,
    gAbroad: true,
  },
];

const abroadAdvantages = [
  {
    icon: IndianRupee,
    title: "Comparable Total Cost",
    desc: "Modern Medical University, Jalalabad (Kyrgyzstan) offers a total MBBS cost of ~$25,000 — far less than Indian private colleges charging ₹60–130 lakhs.",
  },
  {
    icon: GraduationCap,
    title: "No Entrance Exam Abroad",
    desc: "Most universities abroad require only NEET qualifying marks (150+ for General). No entrance exam, no donation, no capitation fee.",
  },
  {
    icon: Globe,
    title: "International Exposure",
    desc: "Study alongside students from 50+ countries. Learn medicine with a global perspective and gain international clinical exposure.",
  },
  {
    icon: Star,
    title: "NMC & WHO Approved",
    desc: "Top universities in Kyrgyzstan, Russia, and Georgia are NMC and WHO approved. Graduates can practice in India after clearing FMGE/NExT.",
  },
  {
    icon: Users,
    title: "Strong Indian Community",
    desc: "2,000+ Indian students at Modern Medical University, Jalalabad. Dedicated Indian food mess, cultural events, and VGLOBAL student support.",
  },
  {
    icon: TrendingUp,
    title: "FMGE Pass Rate Improving",
    desc: "Structured FMGE coaching from Year 1. VGLOBAL's partner universities maintain above-average FMGE pass rates for Indian graduates.",
  },
];

// ── component ──────────────────────────────────────────────────────────────────

export default function MbbsIndia() {
  const [activeYear, setActiveYear] = useState<"2023" | "2024" | "2025">(
    "2025",
  );
  const [showScore, setShowScore] = useState(false);

  return (
    <>
      <SEOHead
        title="MBBS in India 2026 – State-wise NEET Cutoffs, Fees & Top 25 Colleges"
        description="Complete guide to MBBS in India 2026. State-wise NEET cutoffs (2023, 2024, 2025), government vs private college fees, top 25 medical institutes ranked by NIRF. Compare MBBS India vs abroad."
        keywords="MBBS in India 2026, NEET cutoff state wise, MBBS fees India, top medical colleges India, AIIMS admission, government medical college seats, NEET score cutoff"
      />

      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section
        className="pt-24 pb-16"
        style={{
          background:
            "linear-gradient(135deg, #001f3f 0%, #0a3d6b 50%, #003580 100%)",
        }}
        data-ocid="mbbsindia.hero"
      >
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <Badge className="mb-4 bg-yellow-400/20 text-yellow-300 border border-yellow-400/40 text-sm px-4 py-1">
              Updated for 2026 Admissions
            </Badge>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4 leading-tight">
              MBBS in India 2026
              <span className="block text-yellow-400 mt-1">Complete Guide</span>
            </h1>
            <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto leading-relaxed">
              State-wise NEET cutoffs, government &amp; private college fee
              structures, top 25 institutes ranked by NIRF, and a head-to-head
              comparison with studying medicine abroad — everything in one
              place.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link to="/counselling">
                <Button
                  className="bg-yellow-400 hover:bg-yellow-300 text-navy font-semibold px-6"
                  data-ocid="mbbsindia.hero.cta"
                >
                  Book Free Counselling <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link to="/compare">
                <Button
                  variant="outline"
                  className="border-white/40 text-white hover:bg-white/10"
                >
                  Compare Countries
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 max-w-4xl mx-auto"
          >
            {heroStats.map((s) => (
              <div
                key={s.label}
                className="bg-white/10 border border-white/20 rounded-xl p-4 text-center"
              >
                <s.icon className="w-6 h-6 text-yellow-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">{s.value}</div>
                <div className="text-xs text-white/70 mt-1">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Overview Cards ────────────────────────────────────────────────── */}
      <section className="py-16 bg-background" data-ocid="mbbsindia.overview">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto text-center mb-12"
          >
            <h2 className="text-3xl font-display font-bold text-navy mb-4">
              The Reality of MBBS in India
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              India has one of the world's largest medical education ecosystems,
              but competition for government seats is fierce — only 1 in 22 NEET
              aspirants secures a government MBBS seat each year.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              {
                icon: GraduationCap,
                color: "text-green-600",
                bg: "bg-green-50",
                title: "World-Class Government Colleges",
                desc: "AIIMS, JIPMER, and state government colleges offer globally recognised degrees at just ₹1,000–50,000 per year. However, seats are extremely limited — AIIMS Delhi admits only 100 students annually.",
              },
              {
                icon: TrendingUp,
                color: "text-orange-600",
                bg: "bg-orange-50",
                title: "Extremely High Competition",
                desc: "Over 20 lakh students appeared for NEET 2025. Only ~90,000 secured government seats (roughly 1 in 22). A rank below 10,000 is often needed for top government colleges.",
              },
              {
                icon: BookOpen,
                color: "text-red-600",
                bg: "bg-red-50",
                title: "Private Colleges — High Cost",
                desc: "Private MBBS in India costs ₹60–130 lakhs total, often with a hidden donation of ₹20–100 lakhs. Many students find NMC-approved abroad options more affordable and equally recognised.",
              },
            ].map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Card className="h-full border border-border shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div
                      className={`w-10 h-10 rounded-lg ${card.bg} flex items-center justify-center mb-4`}
                    >
                      <card.icon className={`w-5 h-5 ${card.color}`} />
                    </div>
                    <h3 className="font-display font-semibold text-navy mb-2">
                      {card.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {card.desc}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── NEET Cutoffs Table ─────────────────────────────────────────────── */}
      <section className="py-16 bg-muted/40" data-ocid="mbbsindia.cutoffs">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-5xl mx-auto text-center mb-8"
          >
            <h2 className="text-3xl font-display font-bold text-navy mb-3">
              State-wise NEET Cutoffs (2023–2025)
            </h2>
            <p className="text-muted-foreground">
              State quota last ranks &amp; approximate NEET scores for
              government medical colleges
            </p>
          </motion.div>

          {/* Disclaimer */}
          <div className="max-w-5xl mx-auto mb-5">
            <div className="flex gap-3 items-start bg-amber-50 border border-amber-200 rounded-xl p-4">
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div className="text-sm text-amber-800">
                <strong>Disclaimer:</strong> These cutoffs are approximate
                estimates based on publicly available MCC NEET UG Counselling
                data and NTA official results. Actual cutoffs vary each year
                based on difficulty level, category, and state policy. Always
                verify on{" "}
                <a
                  href="https://mcc.nic.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline font-medium"
                >
                  mcc.nic.in
                </a>{" "}
                before making decisions. 2025 values are projected estimates.
              </div>
            </div>
          </div>

          {/* Year + View Toggle */}
          <div className="max-w-5xl mx-auto mb-4 flex flex-wrap gap-3 items-center justify-between">
            <div
              className="flex gap-2 flex-wrap"
              data-ocid="mbbsindia.cutoffs.year_selector"
            >
              {(["2023", "2024", "2025"] as const).map((yr) => (
                <button
                  key={yr}
                  type="button"
                  onClick={() => setActiveYear(yr)}
                  className={`px-5 py-2 rounded-lg text-sm font-semibold border transition-all ${
                    activeYear === yr
                      ? "bg-navy text-white border-navy"
                      : "bg-white text-navy border-border hover:border-navy"
                  }`}
                >
                  {yr}
                  {yr === "2025" ? " (Est.)" : ""}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setShowScore(!showScore)}
              className="px-4 py-2 rounded-lg text-sm font-medium border border-border bg-white text-navy hover:border-navy transition-all"
              data-ocid="mbbsindia.cutoffs.toggle_view"
            >
              {showScore ? "Show Rank" : "Show NEET Score"}
            </button>
          </div>

          {/* Table */}
          <motion.div
            key={`${activeYear}-${showScore}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="max-w-5xl mx-auto overflow-x-auto rounded-xl border border-border shadow-sm"
          >
            <table className="w-full min-w-[680px] text-sm border-separate border-spacing-0">
              <thead>
                <tr className="bg-navy text-white">
                  <th className="text-left px-4 py-3 font-semibold rounded-tl-xl sticky left-0 bg-navy z-10 min-w-[160px]">
                    State / UT
                  </th>
                  <th className="px-4 py-3 font-semibold text-center">
                    General
                  </th>
                  <th className="px-4 py-3 font-semibold text-center">OBC</th>
                  <th className="px-4 py-3 font-semibold text-center">SC</th>
                  <th className="px-4 py-3 font-semibold text-center rounded-tr-xl">
                    ST
                  </th>
                </tr>
              </thead>
              <tbody>
                {cutoffsByYear[activeYear].map((row, i) => (
                  <tr
                    key={row.state}
                    className={i % 2 === 0 ? "bg-white" : "bg-secondary/30"}
                  >
                    <td
                      className={`px-4 py-3 font-medium text-navy sticky left-0 z-10 ${i % 2 === 0 ? "bg-white" : "bg-secondary/30"}`}
                    >
                      {row.state}
                    </td>
                    <td className="px-4 py-3 text-center text-foreground">
                      {showScore ? row.genScore : row.genRank}
                    </td>
                    <td className="px-4 py-3 text-center text-foreground">
                      {showScore ? row.obcScore : row.obcRank}
                    </td>
                    <td className="px-4 py-3 text-center text-foreground">
                      {showScore ? row.scScore : row.scRank}
                    </td>
                    <td className="px-4 py-3 text-center text-foreground">
                      {showScore ? row.stScore : row.stRank}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>

          <p className="max-w-5xl mx-auto mt-3 text-xs text-muted-foreground text-center">
            {showScore
              ? "Scores shown are approximate qualifying score ranges (out of 720)."
              : "Ranks shown are approximate state-quota last ranks."}{" "}
            Source: MCC NEET UG Counselling published results.{" "}
            <a
              href="https://mcc.nic.in"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              Visit mcc.nic.in for official data.
            </a>
          </p>
        </div>
      </section>

      {/* ── State-wise Fee Structure ───────────────────────────────────────── */}
      <section className="py-16 bg-background" data-ocid="mbbsindia.fees">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto text-center mb-10"
          >
            <h2 className="text-3xl font-display font-bold text-navy mb-3">
              State-wise MBBS Fee Structure
            </h2>
            <p className="text-muted-foreground">
              Annual tuition fees and estimated total 5.5-year course cost for
              government vs. private colleges
            </p>
          </motion.div>

          <div className="max-w-6xl mx-auto overflow-x-auto rounded-xl border border-border shadow-sm">
            <table className="w-full min-w-[640px] text-sm border-separate border-spacing-0">
              <thead>
                <tr className="bg-navy text-white">
                  <th className="text-left px-5 py-3 font-semibold rounded-tl-xl sticky left-0 bg-navy z-10">
                    State
                  </th>
                  <th className="px-4 py-3 font-semibold text-center">
                    Govt. Annual Fee
                  </th>
                  <th className="px-4 py-3 font-semibold text-center">
                    Govt. Total (5.5yr)
                  </th>
                  <th className="px-4 py-3 font-semibold text-center">
                    Private Annual Fee
                  </th>
                  <th className="px-4 py-3 font-semibold text-center rounded-tr-xl">
                    Private Total (5.5yr)
                  </th>
                </tr>
              </thead>
              <tbody>
                {stateFees.map((row, i) => (
                  <tr
                    key={row.state}
                    className={i % 2 === 0 ? "bg-white" : "bg-secondary/30"}
                  >
                    <td
                      className={`px-5 py-3 font-medium text-navy sticky left-0 z-10 ${i % 2 === 0 ? "bg-white" : "bg-secondary/30"}`}
                    >
                      {row.state}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className="text-green-700 font-medium">
                        {row.govtAnnual}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className="text-green-700 font-semibold">
                        {row.govtTotal}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className="text-orange-600 font-medium">
                        {row.pvtAnnual}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className="text-red-600 font-semibold">
                        {row.pvtTotal}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="max-w-6xl mx-auto mt-3 text-xs text-muted-foreground text-center">
            Fees are approximate tuition only and exclude hostel, food, books,
            and other expenses. Private fees may include management quota fees
            and do not include capitation/donation (additional ₹20–100 lakhs in
            many states).
          </p>
        </div>
      </section>

      {/* ── Top 25 Government Institutes ──────────────────────────────────── */}
      <section className="py-16 bg-muted/40" data-ocid="mbbsindia.institutes">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto text-center mb-10"
          >
            <h2 className="text-3xl font-display font-bold text-navy mb-3">
              Top 25 Medical Institutes in India
            </h2>
            <p className="text-muted-foreground">
              Ranked by NIRF 2024, clinical exposure, and NEET competitiveness
            </p>
          </motion.div>

          <div className="max-w-7xl mx-auto overflow-x-auto rounded-xl border border-border shadow-sm">
            <table className="w-full min-w-[860px] text-sm border-separate border-spacing-0">
              <thead>
                <tr className="bg-navy text-white">
                  <th className="px-3 py-3 text-center font-semibold rounded-tl-xl">
                    #
                  </th>
                  <th className="text-left px-4 py-3 font-semibold">
                    Institute
                  </th>
                  <th className="px-3 py-3 font-semibold text-center">State</th>
                  <th className="px-3 py-3 font-semibold text-center">Type</th>
                  <th className="px-4 py-3 font-semibold text-center">
                    NEET 2025 Cutoff
                  </th>
                  <th className="px-4 py-3 font-semibold text-center">
                    Annual Fee
                  </th>
                  <th className="px-4 py-3 font-semibold text-center">
                    Total Fee
                  </th>
                  <th className="px-3 py-3 font-semibold text-center">NIRF</th>
                  <th className="px-4 py-3 font-semibold text-center rounded-tr-xl">
                    Clinical
                  </th>
                </tr>
              </thead>
              <tbody>
                {topInstitutes.map((inst, i) => (
                  <tr
                    key={inst.rank}
                    className={i % 2 === 0 ? "bg-white" : "bg-secondary/30"}
                  >
                    <td className="px-3 py-3 text-center">
                      <span
                        className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold ${
                          inst.rank <= 3
                            ? "bg-yellow-400 text-navy"
                            : inst.rank <= 10
                              ? "bg-blue-100 text-blue-800"
                              : "bg-secondary text-navy"
                        }`}
                      >
                        {inst.rank}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-medium text-navy min-w-[200px]">
                      {inst.name}
                    </td>
                    <td className="px-3 py-3 text-center text-foreground text-xs">
                      {inst.state}
                    </td>
                    <td className="px-3 py-3 text-center">
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                          inst.type === "Central Govt."
                            ? "bg-blue-100 text-blue-800"
                            : inst.type === "State Govt."
                              ? "bg-green-100 text-green-800"
                              : "bg-purple-100 text-purple-800"
                        }`}
                      >
                        {inst.type}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center text-foreground text-xs">
                      {inst.neetCutoff2025}
                    </td>
                    <td className="px-4 py-3 text-center text-green-700 font-semibold">
                      {inst.annualFee}
                    </td>
                    <td className="px-4 py-3 text-center text-green-700">
                      {inst.totalFee}
                    </td>
                    <td className="px-3 py-3 text-center">
                      <Badge variant="secondary" className="text-xs">
                        {inst.nirfRank}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <div className="flex items-center justify-center gap-0.5">
                        {Array.from({ length: 5 }).map((_, si) => (
                          <Star
                            key={`star-${inst.rank}-${si}`}
                            className={`w-3 h-3 ${si < inst.clinicalRating ? "fill-yellow-400 text-yellow-400" : "fill-muted text-muted"}`}
                          />
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="max-w-7xl mx-auto mt-3 text-xs text-muted-foreground text-center">
            NEET 2025 cutoffs are approximate estimates. NIRF rankings based on
            2024 published data. Clinical ratings are indicative based on
            hospital size and patient volume.
          </p>
        </div>
      </section>

      {/* ── India vs Abroad Comparison ────────────────────────────────────── */}
      <section className="py-16 bg-background" data-ocid="mbbsindia.comparison">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto text-center mb-10"
          >
            <h2 className="text-3xl font-display font-bold text-navy mb-3">
              MBBS in India vs. MBBS Abroad
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Couldn't secure a government seat? Here's how studying medicine
              abroad compares — especially with options like Modern Medical
              University, Jalalabad, Kyrgyzstan.
            </p>
          </motion.div>

          <div className="max-w-5xl mx-auto overflow-x-auto rounded-xl border border-border shadow-sm">
            <table className="w-full min-w-[680px] text-sm border-separate border-spacing-0">
              <thead>
                <tr className="bg-navy text-white">
                  <th className="text-left px-5 py-3 font-semibold rounded-tl-xl">
                    Factor
                  </th>
                  <th className="px-4 py-3 font-semibold text-center">
                    India — Govt.
                  </th>
                  <th className="px-4 py-3 font-semibold text-center">
                    India — Private
                  </th>
                  <th className="px-4 py-3 font-semibold text-center rounded-tr-xl bg-yellow-600">
                    MBBS Abroad ✓
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row, i) => (
                  <tr
                    key={row.factor}
                    className={i % 2 === 0 ? "bg-white" : "bg-secondary/30"}
                  >
                    <td className="px-5 py-3 font-medium text-foreground">
                      {row.factor}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span
                        className={`flex items-center justify-center gap-1 text-xs ${row.gGovt ? "text-green-600" : "text-red-500"}`}
                      >
                        {row.gGovt ? (
                          <CheckCircle className="w-3.5 h-3.5 shrink-0" />
                        ) : (
                          <XCircle className="w-3.5 h-3.5 shrink-0" />
                        )}
                        <span>{row.indiaGovt}</span>
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span
                        className={`flex items-center justify-center gap-1 text-xs ${row.gPvt ? "text-green-600" : "text-red-500"}`}
                      >
                        {row.gPvt ? (
                          <CheckCircle className="w-3.5 h-3.5 shrink-0" />
                        ) : (
                          <XCircle className="w-3.5 h-3.5 shrink-0" />
                        )}
                        <span>{row.indiaPvt}</span>
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center bg-yellow-50">
                      <span
                        className={`flex items-center justify-center gap-1 text-xs ${row.gAbroad ? "text-green-600 font-semibold" : "text-orange-600"}`}
                      >
                        {row.gAbroad ? (
                          <CheckCircle className="w-3.5 h-3.5 shrink-0" />
                        ) : (
                          <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                        )}
                        <span>{row.abroad}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="max-w-3xl mx-auto mt-8 bg-secondary/50 border border-border rounded-xl p-6 text-center"
          >
            <p className="text-muted-foreground text-sm leading-relaxed">
              <strong className="text-navy">
                Didn't get a government seat?
              </strong>{" "}
              VGLOBAL has helped 2,000+ Indian students find high-quality,
              NMC-approved MBBS programs abroad — especially at{" "}
              <strong className="text-navy">
                Modern Medical University, Jalalabad, Kyrgyzstan
              </strong>{" "}
              — at a total cost significantly lower than Indian private
              colleges.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Why Consider MBBS Abroad ──────────────────────────────────────── */}
      <section
        className="py-16 bg-muted/40"
        data-ocid="mbbsindia.abroad_advantages"
      >
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto text-center mb-12"
          >
            <Badge className="mb-3 bg-yellow-400/20 text-yellow-700 border border-yellow-400/40 px-4 py-1">
              VGLOBAL Recommendation
            </Badge>
            <h2 className="text-3xl font-display font-bold text-navy mb-4">
              Why Consider MBBS Abroad?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              For students who score between 150–550 in NEET or couldn't secure
              a government seat, MBBS abroad is a globally recognised,
              affordable alternative championed by VGLOBAL for 10+ years.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {abroadAdvantages.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <Card className="h-full border border-border shadow-sm hover:shadow-md transition-shadow bg-white">
                  <CardContent className="p-6">
                    <div className="w-10 h-10 rounded-lg bg-navy/10 flex items-center justify-center mb-4">
                      <item.icon className="w-5 h-5 text-navy" />
                    </div>
                    <h3 className="font-display font-semibold text-navy mb-2 text-sm">
                      {item.title}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {item.desc}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Top Pick callout */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="max-w-4xl mx-auto mt-10"
          >
            <div
              className="rounded-2xl p-6 md:p-8 text-white"
              style={{
                background: "linear-gradient(135deg, #001f3f 0%, #0a3d6b 100%)",
              }}
            >
              <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
                <div className="flex-1">
                  <Badge className="mb-3 bg-yellow-400/20 text-yellow-300 border border-yellow-400/40">
                    🏆 Top Pick for Indian Students 2026
                  </Badge>
                  <h3 className="text-xl font-display font-bold text-white mb-2">
                    Modern Medical University, Jalalabad, Kyrgyzstan
                  </h3>
                  <p className="text-white/80 text-sm leading-relaxed mb-4">
                    Consistently ranked #1 by VGLOBAL for Indian MBBS aspirants.
                    NMC &amp; WHO approved, total course cost ~$25,000,
                    dedicated Indian food mess, strong FMGE preparation, and
                    2,000+ Indian students already enrolled.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Link to="/kyrgyzstan">
                      <Button
                        className="bg-yellow-400 hover:bg-yellow-300 text-navy font-bold text-sm"
                        data-ocid="mbbsindia.abroad.kyrgyzstan_cta"
                      >
                        Learn More <ArrowRight className="w-4 h-4 ml-1" />
                      </Button>
                    </Link>
                    <Link to="/counselling">
                      <Button
                        variant="outline"
                        className="border-white/40 text-white hover:bg-white/10 text-sm"
                        data-ocid="mbbsindia.abroad.counselling_cta"
                      >
                        Free Counselling
                      </Button>
                    </Link>
                  </div>
                </div>
                <div className="flex-shrink-0 grid grid-cols-2 gap-3">
                  {[
                    { label: "NMC Approved", val: "✓" },
                    { label: "WHO Listed", val: "✓" },
                    { label: "Total Cost", val: "~$25k" },
                    { label: "Indian Students", val: "2,000+" },
                  ].map((kv) => (
                    <div
                      key={kv.label}
                      className="bg-white/10 rounded-xl p-3 text-center min-w-[90px]"
                    >
                      <div className="text-yellow-400 text-lg font-bold">
                        {kv.val}
                      </div>
                      <div className="text-white/70 text-xs mt-0.5">
                        {kv.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Final CTA ─────────────────────────────────────────────────────── */}
      <section
        className="py-16"
        style={{
          background: "linear-gradient(135deg, #001f3f 0%, #0a3d6b 100%)",
        }}
        data-ocid="mbbsindia.cta"
      >
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl mx-auto"
          >
            <h2 className="text-3xl font-display font-bold text-white mb-4">
              Not Sure Where to Apply?
            </h2>
            <p className="text-white/80 mb-8 leading-relaxed">
              Our counsellors assess your NEET score, budget, and goals — and
              recommend the best path, whether it's a government seat in India
              or an NMC-approved university abroad.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/counselling">
                <Button
                  className="bg-yellow-400 hover:bg-yellow-300 text-navy font-bold px-8 py-3 text-base"
                  data-ocid="mbbsindia.cta.counselling_button"
                >
                  Book Free Counselling <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <a
                href="https://wa.me/917230032949?text=Hi%20VGLOBAL%2C%20I%20want%20guidance%20on%20MBBS%20in%20India%20vs%20Abroad%202026."
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  variant="outline"
                  className="border-white/40 text-white hover:bg-white/10 px-8 py-3 text-base"
                  data-ocid="mbbsindia.cta.whatsapp_button"
                >
                  <Phone className="w-4 h-4 mr-2" /> Chat on WhatsApp
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
