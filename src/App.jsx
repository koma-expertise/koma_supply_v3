import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import {
  ShoppingCart, Search, X, ChevronRight, ChevronDown, Star, MapPin,
  Truck, Store, Package, BarChart3, TrendingUp, TrendingDown, AlertTriangle,
  Bell, Settings, Users, Eye, Heart, Plus, Minus, Filter, Grid3X3, List,
  ArrowUpRight, ArrowDownRight, Clock, CheckCircle, XCircle, RefreshCw,
  Layers, Droplets, PaintBucket, Hammer, Shield, Thermometer, Building2,
  LayoutGrid, Home, FileText, CreditCard, Box, Activity, Warehouse,
  ArrowLeftRight, DollarSign, PieChart, Calendar, ChevronLeft, Zap,
  BookOpen, ShoppingBag, Repeat, ClipboardList, BadgeCheck, Globe,
  Wrench, CircleDot, MoreHorizontal, Download, Maximize2, Info,
  ArrowRight, Sparkles, Target, Award, ShieldCheck, BarChart2,
  Gauge, Receipt, PackageOpen, Shapes, Pipette, Paintbrush,
  HardHat, Ruler, Blocks, CircleAlert, ExternalLink, SlidersHorizontal,
  LayoutDashboard, Factory, Banknote, Coins, Smartphone, Upload,
  Check, Lock, Unlock, Percent, Tag, Hash, UserCheck, UserPlus,
  FileCheck, FilePlus, Edit3, Trash2, Copy, Send, LogOut, User,
  ChevronUp, MoreVertical, Image, Camera, Wifi, WifiOff, Power,
  AlertCircle, ThumbsUp, ThumbsDown, MessageSquare, Phone
} from "lucide-react";

// ═══════════════════════════════════════════════
// DESIGN SYSTEM V3
// ═══════════════════════════════════════════════
const C = {
  koma: "#18B7D2", komaDark: "#0E8FA6", komaLight: "#E6F8FB", komaDeep: "#0A6B7F",
  mint: "#6BC0AA", mintDark: "#4A9A84", mintLight: "#E8F5F0",
  dark: "#1D1D1B", dark2: "#2A2A28", dark3: "#3A3A38",
  g: "#6B7280", gL: "#9CA3AF", gUL: "#F3F4F6", gB: "#E5E7EB",
  w: "#FFFFFF", bg: "#F8F9FB",
  danger: "#EF4444", dangerL: "#FEF2F2",
  warn: "#F59E0B", warnL: "#FFFBEB",
  ok: "#10B981", okL: "#ECFDF5",
  lpb: "#E8730E", lpbD: "#C55F0A", lpbL: "#FFF3E8", lpbUL: "#FFFAF5",
  trop: "#1B8C4F", tropL: "#E8F5ED",
  sor: "#2563EB", sorL: "#EFF6FF",
  gold: "#B8860B", goldL: "#FFF8E1",
  ceyna: "#6C3CE0", ceynaL: "#F3EEFF",
};

const font = "'Outfit', 'DM Sans', -apple-system, sans-serif";
const fontLink = "https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&display=swap";

// ═══════════════════════════════════════════════
// PRODUCT DATA
// ═══════════════════════════════════════════════
const LPB_PRODUCTS = [
  { id:"lp1", name:"HYDROL BIDON 5L", ref:"HYDROL", brand:"Beissier", price:35000, pricePro:28000, priceNego:25200, unit:"Bidon 5L", cat:"Traitement humidité", sub:"Hydrofuge", usage:["Murs humides","Soubassements","Façades"], advantages:["Pénétration profonde","Incolore","Séchage 4h","Intérieur/extérieur"], stock:{ag1:28,ag2:15,ag3:42,ag4:22}, rating:4.8, reviews:134, proOnly:false, badge:"Best-seller", rendement:"5-8 m²/L", sechage:"4h", supports:["Béton","Pierre","Brique","Parpaing"], colorKey:"#0EA5E9", techDocs:["Fiche technique","Fiche sécurité"], minQtyPro:6, partner:"LPB" },
  { id:"lp2", name:"HYDROL BIDON 10L", ref:"HYDROL 10L", brand:"Beissier", price:60000, pricePro:48000, priceNego:43200, unit:"Bidon 10L", cat:"Traitement humidité", sub:"Hydrofuge", usage:["Murs humides","Soubassements","Caves"], advantages:["Format économique","Pénétration profonde","Incolore"], stock:{ag1:18,ag2:8,ag3:35,ag4:14}, rating:4.8, reviews:89, proOnly:false, badge:null, rendement:"5-8 m²/L", sechage:"4h", supports:["Béton","Pierre","Brique"], colorKey:"#0EA5E9", partner:"LPB" },
  { id:"lp3", name:"HYDROL NF1 BIDON 5L", ref:"HYDROL NF1", brand:"Beissier", price:27500, pricePro:22000, unit:"Bidon 5L", cat:"Traitement humidité", sub:"Hydrofuge NF", stock:{ag1:30,ag2:12,ag3:48,ag4:20}, rating:4.7, reviews:67, proOnly:false, badge:null, rendement:"4-6 m²/L", colorKey:"#0EA5E9", partner:"LPB", usage:["Fondations","Murs enterrés"], advantages:["Certifié NF","Haute concentration"] },
  { id:"lp4", name:"BEISSIER DELTAFIX BIDON 5L", ref:"DELTAFIX", brand:"Beissier", price:45000, pricePro:36000, unit:"Bidon 5L", cat:"Étanchéité", sub:"Primaire d'accrochage", stock:{ag1:8,ag2:3,ag3:22,ag4:15}, rating:4.9, reviews:56, proOnly:true, badge:"Pro", colorKey:"#6366F1", partner:"LPB", usage:["Terrasses","Balcons","Piscines"], advantages:["Bi-composant","Élasticité permanente","Sans solvant"] },
  { id:"lp5", name:"BEISSIER HYDROGRUND 10L", ref:"HYDROGRUND", brand:"Beissier", price:27450, pricePro:22000, unit:"Bidon 10L", cat:"Traitement humidité", sub:"Primaire régulateur", stock:{ag1:22,ag2:10,ag3:38,ag4:18}, rating:4.6, reviews:47, proOnly:false, badge:null, colorKey:"#0EA5E9", partner:"LPB", usage:["Avant enduit"], advantages:["Concentré dilutable","Rendement élevé"] },
  { id:"lp6", name:"PLAQUE HYDRO BA13 1.2x2.5M", ref:"BA13 HYDRO", brand:"LPB", price:12500, pricePro:9800, unit:"Plaque", cat:"Cloisons & plafonds", sub:"Plaque hydrofuge", stock:{ag1:120,ag2:85,ag3:200,ag4:95}, rating:4.5, reviews:201, proOnly:false, badge:null, colorKey:"#8B5CF6", partner:"LPB", usage:["Salle de bain","Cuisine"], advantages:["Résistance humidité","Bords amincis"] },
  { id:"lp7", name:"PLAQUES BA15 ISOPHONIQUE", ref:"BA15 PHONIC", brand:"LPB", price:16000, pricePro:12800, unit:"Plaque", cat:"Cloisons & plafonds", sub:"Plaque phonique", stock:{ag1:90,ag2:60,ag3:150,ag4:75}, rating:4.6, reviews:156, proOnly:false, badge:null, colorKey:"#8B5CF6", partner:"LPB", usage:["Cloisons séparatives"], advantages:["Haute densité acoustique"] },
  { id:"lp8", name:"PLAQUE BA15 COUPE FEU", ref:"PLAQUE FLAMME", brand:"LPB", price:16000, pricePro:12800, unit:"Plaque", cat:"Cloisons & plafonds", sub:"Coupe-feu", stock:{ag1:45,ag2:30,ag3:80,ag4:40}, rating:4.4, reviews:34, proOnly:true, badge:"Pro", colorKey:"#EF4444", partner:"LPB", usage:["Gaines techniques"], advantages:["Résistance feu EI60"] },
  { id:"lp9", name:"RAIL R48 / 3M", ref:"RAIL R48", brand:"LPB", price:3000, pricePro:2400, unit:"Barre 3m", cat:"Ossatures métalliques", sub:"Rails", stock:{ag1:340,ag2:180,ag3:520,ag4:290}, rating:4.4, reviews:178, proOnly:false, badge:null, colorKey:"#64748B", partner:"LPB", usage:["Cloisons distributives"], advantages:["Acier galvanisé Z275"] },
  { id:"lp10", name:"RAIL R70 / 3M", ref:"RAIL R70", brand:"LPB", price:6000, pricePro:4800, unit:"Barre 3m", cat:"Ossatures métalliques", sub:"Rails", stock:{ag1:180,ag2:95,ag3:280,ag4:150}, rating:4.3, reviews:92, proOnly:false, badge:null, colorKey:"#64748B", partner:"LPB", usage:["Doublages épais"], advantages:["Haute rigidité"] },
  { id:"lp11", name:"MONTANT M48 / 3M", ref:"MONTANT M48", brand:"LPB", price:3500, pricePro:2800, unit:"Barre 3m", cat:"Ossatures métalliques", sub:"Montants", stock:{ag1:280,ag2:150,ag3:420,ag4:240}, rating:4.5, reviews:145, proOnly:false, badge:null, colorKey:"#64748B", partner:"LPB", usage:["Cloisons","Contre-cloisons"], advantages:["Profil C stable"] },
  { id:"lp12", name:"FOURRURE T47 / 3M", ref:"FOURRURE F530", brand:"LPB", price:3000, pricePro:2400, unit:"Barre 3m", cat:"Ossatures métalliques", sub:"Fourrures", stock:{ag1:260,ag2:140,ag3:380,ag4:210}, rating:4.4, reviews:113, proOnly:false, badge:null, colorKey:"#64748B", partner:"LPB", usage:["Faux plafonds"], advantages:["Profil oméga"] },
  { id:"lp13", name:"PEINTURE LOTUSAN SEAU 15L", ref:"LOTUSAN", brand:"Beissier", price:125000, pricePro:100000, unit:"Seau 15L", cat:"Peintures techniques", sub:"Façade premium", stock:{ag1:6,ag2:4,ag3:18,ag4:10}, rating:4.9, reviews:43, proOnly:false, badge:"Premium", colorKey:"#10B981", partner:"LPB", usage:["Façades neuves"], advantages:["Effet lotus autonettoyant","15 ans protection"] },
  { id:"lp14", name:"PEINTURE SATINADO BLANC 15L", ref:"SATINADO", brand:"Beissier", price:103500, pricePro:82800, unit:"Seau 15L", cat:"Peintures techniques", sub:"Intérieur satiné", stock:{ag1:35,ag2:28,ag3:55,ag4:42}, rating:4.7, reviews:128, proOnly:false, badge:null, colorKey:"#10B981", partner:"LPB", usage:["Murs intérieurs"], advantages:["Monocouche","Lessivable classe 1"] },
  { id:"lp15", name:"PEINTURE BETA REFORZADO 15L", ref:"BETA REFORZADO", brand:"Beissier", price:65000, pricePro:52000, unit:"Seau 15L", cat:"Peintures techniques", sub:"Façade renforcée", stock:{ag1:42,ag2:25,ag3:68,ag4:35}, rating:4.5, reviews:87, proOnly:false, badge:null, colorKey:"#10B981", partner:"LPB", usage:["Façades","Murs extérieurs"], advantages:["Anti-fissures","Imperméable"] },
  { id:"lp16", name:"UNIVERSAL PRO SAC 20KG", ref:"UNIVERSAL PRO", brand:"Beissier", price:26000, pricePro:20800, unit:"Sac 20kg", cat:"Enduits techniques", sub:"Rebouchage", stock:{ag1:56,ag2:42,ag3:88,ag4:61}, rating:4.6, reviews:234, proOnly:false, badge:"Best-seller", colorKey:"#F59E0B", partner:"LPB", usage:["Rebouchage fissures","Joints plaques"], advantages:["Multi-supports","Ponçage facile"] },
  { id:"lp17", name:"MORTIER IMPERMEABLE 20KG", ref:"MORTIER IMPERM.", brand:"Beissier", price:25000, pricePro:20000, unit:"Sac 20kg", cat:"Étanchéité", sub:"Mortier étanche", stock:{ag1:32,ag2:18,ag3:55,ag4:28}, rating:4.7, reviews:78, proOnly:true, badge:"Pro", colorKey:"#6366F1", partner:"LPB", usage:["Murs enterrés","Fondations"], advantages:["Certifié eau potable"] },
  { id:"lp18", name:"STOP GOTERAS BLANC 15L", ref:"STOP GOTERAS", brand:"Beissier", price:75900, pricePro:60720, unit:"Seau 15L", cat:"Étanchéité", sub:"Toiture", stock:{ag1:10,ag2:5,ag3:20,ag4:12}, rating:4.8, reviews:45, proOnly:false, badge:"Premium", colorKey:"#6366F1", partner:"LPB", usage:["Toitures terrasses","Balcons"], advantages:["Élastique","Anti-UV"] },
  { id:"lp19", name:"VIS 25 Paquet 1000", ref:"VIS TTPC 25", brand:"LPB", price:8500, pricePro:6800, unit:"Paquet 1000", cat:"Accessoires chantier", sub:"Visserie", stock:{ag1:180,ag2:95,ag3:280,ag4:150}, rating:4.5, reviews:256, proOnly:false, badge:null, colorKey:"#78716C", partner:"LPB", usage:["Fixation BA13"], advantages:["Auto-perceuse"] },
  { id:"lp20", name:"STRONG FIX SAC 20KG", ref:"STRONG FIX", brand:"Beissier", price:13000, pricePro:10400, unit:"Sac 20kg", cat:"Enduits techniques", sub:"Colle", stock:{ag1:75,ag2:45,ag3:120,ag4:60}, rating:4.5, reviews:145, proOnly:false, badge:null, colorKey:"#F59E0B", partner:"LPB", usage:["Collage plaques"], advantages:["Haute adhérence"] },
];

const TROPICAL_PRODUCTS = [
  { id:"tr1", name:"CIMENT CEM II 42.5 SAC 50KG", brand:"Cimencam", price:6500, pricePro:5200, unit:"Sac 50kg", cat:"Gros œuvre", sub:"Ciment", stock:{ag1:500,ag2:350}, rating:4.5, reviews:312, badge:"Best-seller", colorKey:"#78716C", partner:"TROPICAL", usage:["Fondations","Dalles"], advantages:["Haute résistance","Prise rapide"] },
  { id:"tr2", name:"FER À BÉTON HA 10 BARRE 12M", brand:"SOSUCAM", price:4800, pricePro:3800, unit:"Barre 12m", cat:"Gros œuvre", sub:"Acier", stock:{ag1:800,ag2:600}, rating:4.4, reviews:245, badge:null, colorKey:"#64748B", partner:"TROPICAL", usage:["Armature béton"], advantages:["HA500","Nervuré"] },
  { id:"tr3", name:"BOIS CHEVRON 8x8 BARRE 5M", brand:"TROPICAL", price:8500, pricePro:6800, unit:"Barre 5m", cat:"Charpente & bois", sub:"Chevrons", stock:{ag1:200,ag2:150}, rating:4.3, reviews:98, badge:null, colorKey:"#92400E", partner:"TROPICAL", usage:["Charpente","Coffrages"], advantages:["Bois traité"] },
  { id:"tr4", name:"TOLE BACACIER ONDULEE 3M", brand:"TROPICAL", price:12000, pricePro:9600, unit:"Feuille 3m", cat:"Couverture", sub:"Tôles", stock:{ag1:300,ag2:220}, rating:4.2, reviews:167, badge:null, colorKey:"#DC2626", partner:"TROPICAL", usage:["Toiture"], advantages:["Galvanisée","Anti-rouille"] },
  { id:"tr5", name:"SABLE GROSSIER M3", brand:"Local", price:35000, pricePro:28000, unit:"m³", cat:"Agrégats", sub:"Sable", stock:{ag1:50,ag2:40}, rating:4.1, reviews:78, badge:null, colorKey:"#D97706", partner:"TROPICAL", pricingMode:"devis", usage:["Béton","Mortier"], advantages:["Granulométrie contrôlée"] },
  { id:"tr6", name:"BLOC PARPAING 15 CREUX", brand:"Local", price:350, pricePro:280, unit:"Pièce", cat:"Gros œuvre", sub:"Parpaings", stock:{ag1:5000,ag2:3500}, rating:4.3, reviews:456, badge:"Best-seller", colorKey:"#78716C", partner:"TROPICAL", usage:["Murs","Cloisons"], advantages:["15cm épaisseur"] },
  { id:"tr7", name:"GRAVIER CONCASSÉ 5/15 M3", brand:"Local", price:25000, pricePro:20000, unit:"m³", cat:"Agrégats", sub:"Gravier", stock:{ag1:45,ag2:35}, rating:4.2, reviews:89, badge:null, colorKey:"#D97706", partner:"TROPICAL", pricingMode:"devis", usage:["Béton","Drainage"], advantages:["Calibré","Concassé"] },
  { id:"tr8", name:"PLANCHE COFFRAGE 30x3 4M", brand:"TROPICAL", price:3500, pricePro:2800, unit:"Barre 4m", cat:"Charpente & bois", sub:"Planches", stock:{ag1:400,ag2:300}, rating:4.0, reviews:134, badge:null, colorKey:"#92400E", partner:"TROPICAL", usage:["Coffrage"], advantages:["Économique"] },
];

const SOREPCO_PRODUCTS = [
  { id:"so1", name:"ROBINET MITIGEUR ÉVIER CHROME", brand:"SOBIME", price:25000, pricePro:20000, unit:"Pièce", cat:"Robinetterie", sub:"Cuisine", stock:{ag1:45}, rating:4.6, reviews:78, badge:null, colorKey:"#2563EB", partner:"SOREPCO", usage:["Cuisine","Évier"], advantages:["Chrome brillant","Garantie 5 ans"] },
  { id:"so2", name:"WC COMPLET À POSER CÉRAMIQUE", brand:"SOREPCO", price:95000, pricePro:76000, unit:"Kit complet", cat:"Sanitaire", sub:"WC", stock:{ag1:20}, rating:4.5, reviews:56, badge:null, colorKey:"#2563EB", partner:"SOREPCO", usage:["Toilettes"], advantages:["Double chasse","Pose facile"] },
  { id:"so3", name:"WC SUSPENDU DESIGN", brand:"SOREPCO", price:250000, pricePro:200000, unit:"Kit complet", cat:"Sanitaire", sub:"WC suspendu", stock:{ag1:8}, rating:4.8, reviews:23, badge:"Premium", colorKey:"#2563EB", partner:"SOREPCO", usage:["Salle de bain design"], advantages:["Design moderne","Bâti-support inclus"] },
  { id:"so4", name:"PAROI DE DOUCHE 80CM", brand:"SOREPCO", price:180000, pricePro:144000, unit:"Pièce", cat:"Douche", sub:"Parois", stock:{ag1:12}, rating:4.7, reviews:34, badge:"Premium", colorKey:"#2563EB", partner:"SOREPCO", usage:["Douche à l'italienne"], advantages:["Verre 6mm","Anti-calcaire"] },
  { id:"so5", name:"TUBE MULTICOUCHE RLX 100M", brand:"SOREPCO", price:90000, pricePro:72000, unit:"Rouleau 100m", cat:"Plomberie", sub:"Tubes", stock:{ag1:15}, rating:4.4, reviews:67, badge:null, colorKey:"#EF4444", partner:"SOREPCO", usage:["Eau chaude","Chauffage"], advantages:["Multicouche","Haute pression"] },
];

const AGENCES = {
  lpb: [
    { id:"ag1", name:"LPB Makèpè", city:"Douala", revenue:6120000, revenueMonth:48900000, orders:31, stockValue:142000000, margin:31.2, trend:18.7, stockRefs:1247 },
    { id:"ag2", name:"LPB Elig-Edzoa", city:"Yaoundé", revenue:3920000, revenueMonth:31500000, orders:18, stockValue:98000000, margin:26.1, trend:-3.2, stockRefs:980 },
    { id:"ag3", name:"LPB Elig-Effa", city:"Yaoundé", revenue:4850000, revenueMonth:38200000, orders:23, stockValue:125000000, margin:28.4, trend:12.3, stockRefs:1150 },
    { id:"ag4", name:"LPB Riviera CIAD", city:"Douala", revenue:5340000, revenueMonth:42100000, orders:26, stockValue:115000000, margin:29.8, trend:8.1, stockRefs:1080 },
  ],
  tropical: [
    { id:"ag1", name:"TROPICAL Bonabéri", city:"Douala", revenue:8200000, revenueMonth:65000000, orders:45, stockValue:180000000, margin:22.5, trend:5.4, stockRefs:450 },
    { id:"ag2", name:"TROPICAL Nsam", city:"Yaoundé", revenue:5800000, revenueMonth:46000000, orders:32, stockValue:130000000, margin:21.8, trend:3.1, stockRefs:380 },
  ],
  sorepco: [
    { id:"ag1", name:"SOREPCO Akwa", city:"Douala", revenue:3500000, revenueMonth:28000000, orders:22, stockValue:85000000, margin:35.2, trend:15.8, stockRefs:320 },
  ],
};

const PARTNERS = {
  all: { id:"all", name:"Tous les partenaires", color:C.koma, colorL:C.komaLight, icon:Globe, tagline:"La marketplace complète", agenceCount:7, productCount:248, desc:"Offre combinée de tous nos partenaires distributeurs." },
  lpb: { id:"lpb", name:"Les Pros du Bâtiment", short:"LPB", color:C.lpb, colorL:C.lpbL, icon:Shield, tagline:"Expert étanchéité, cloisons & finitions", agenceCount:4, productCount:162, desc:"Solutions techniques pour le traitement humidité, faux plafonds, cloisons sèches.", cities:["Douala","Yaoundé"], commission:5, score:94 },
  tropical: { id:"tropical", name:"TROPICAL", short:"TROPICAL", color:C.trop, colorL:C.tropL, icon:Building2, tagline:"Gros œuvre, bois & matériaux de structure", agenceCount:2, productCount:64, desc:"Matériaux de structure, agrégats, bois, charpente.", cities:["Douala","Yaoundé"], commission:5, score:88 },
  sorepco: { id:"sorepco", name:"SOREPCO", short:"SOREPCO", color:C.sor, colorL:C.sorL, icon:Pipette, tagline:"Plomberie, sanitaire & équipements", agenceCount:1, productCount:42, desc:"Robinetterie, sanitaires, parois de douche.", cities:["Douala"], commission:5, score:91 },
};

const CATEGORIES = [
  { id:"c1", name:"Traitement humidité", icon:Droplets, count:24, color:"#0EA5E9" },
  { id:"c2", name:"Étanchéité", icon:Shield, count:18, color:"#6366F1" },
  { id:"c3", name:"Cloisons & plafonds", icon:Layers, count:32, color:"#8B5CF6" },
  { id:"c4", name:"Gros œuvre", icon:Building2, count:28, color:"#78716C" },
  { id:"c5", name:"Peintures techniques", icon:Paintbrush, count:21, color:"#10B981" },
  { id:"c6", name:"Sanitaire & plomberie", icon:Pipette, count:16, color:"#2563EB" },
  { id:"c7", name:"Ossatures métalliques", icon:Wrench, count:28, color:"#64748B" },
  { id:"c8", name:"Charpente & bois", icon:Blocks, count:12, color:"#92400E" },
];

const ROLES = [
  { id:"public", label:"Client particulier", icon:User, color:"#6B7280" },
  { id:"pro", label:"Client professionnel", icon:BadgeCheck, color:C.koma },
  { id:"chantier", label:"Acheteur chantier", icon:HardHat, color:C.mint },
  { id:"spoc", label:"SPOC", icon:Target, color:C.lpb },
  { id:"moex", label:"MOEX", icon:Ruler, color:"#8B5CF6" },
  { id:"fournisseur", label:"Fournisseur", icon:Factory, color:C.trop },
  { id:"admin", label:"Admin Marketplace", icon:ShieldCheck, color:C.danger },
];

// ═══════════════════════════════════════════════
// UTILITIES
// ═══════════════════════════════════════════════
const fmt = (n) => new Intl.NumberFormat('fr-FR').format(n);
const fmtK = (n) => n >= 1e6 ? (n/1e6).toFixed(1)+'M' : n >= 1e3 ? Math.round(n/1e3)+'K' : n;
const fmtCFA = (n) => fmt(n) + ' FCFA';

function getProducts(partner) {
  if (partner === 'lpb') return LPB_PRODUCTS;
  if (partner === 'tropical') return TROPICAL_PRODUCTS;
  if (partner === 'sorepco') return SOREPCO_PRODUCTS;
  return [...LPB_PRODUCTS.slice(0,8), ...TROPICAL_PRODUCTS.slice(0,4), ...SOREPCO_PRODUCTS.slice(0,3)];
}

// ═══════════════════════════════════════════════
// MICRO-COMPONENTS
// ═══════════════════════════════════════════════
function Badge({children, bg, color, size="sm", dot}) {
  return <span style={{display:"inline-flex",alignItems:"center",gap:4,padding:size==="sm"?"2px 8px":size==="md"?"4px 12px":"5px 14px",borderRadius:100,fontSize:size==="sm"?10:size==="md"?11:12,fontWeight:600,background:bg||C.komaLight,color:color||C.komaDark,letterSpacing:"0.02em",whiteSpace:"nowrap",lineHeight:1.4}}>
    {dot && <span style={{width:6,height:6,borderRadius:"50%",background:color||C.komaDark}}/>}
    {children}
  </span>;
}

function KPI({icon:Icon, value, label, sub, trend, dark, compact, accent}) {
  const bg = dark ? C.dark : accent ? `linear-gradient(135deg, ${accent}08, ${accent}15)` : "#fff";
  return (
    <div style={{background:bg,borderRadius:compact?10:14,padding:compact?"12px 14px":"16px 18px",border:dark?"none":`1px solid ${accent?`${accent}20`:C.gB}`,display:"flex",flexDirection:"column",gap:compact?4:6}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <div style={{width:compact?28:32,height:compact?28:32,borderRadius:compact?6:8,background:dark?"rgba(255,255,255,0.08)":accent?`${accent}15`:C.komaLight,display:"flex",alignItems:"center",justifyContent:"center"}}>
          <Icon size={compact?13:16} color={dark?C.koma:accent||C.komaDark} />
        </div>
        {trend!==undefined&&<span style={{fontSize:11,fontWeight:600,color:trend>=0?C.ok:C.danger,display:"flex",alignItems:"center",gap:2}}>{trend>=0?<ArrowUpRight size={12}/>:<ArrowDownRight size={12}/>}{Math.abs(trend)}%</span>}
      </div>
      <div style={{fontSize:compact?18:22,fontWeight:700,color:dark?"#fff":C.dark,fontFamily:font,letterSpacing:"-0.02em"}}>{value}</div>
      <div style={{fontSize:compact?11:12,color:dark?"rgba(255,255,255,0.5)":C.g}}>{label}</div>
      {sub&&<div style={{fontSize:10,color:dark?"rgba(255,255,255,0.3)":C.gL}}>{sub}</div>}
    </div>
  );
}

function StatusDot({status}) {
  const m = {
    preparation:{l:"En préparation",c:C.warn,b:C.warnL},
    ready:{l:"Prêt",c:C.ok,b:C.okL},
    delivered:{l:"Livré",c:C.komaDark,b:C.komaLight},
    cancelled:{l:"Annulé",c:C.danger,b:C.dangerL},
    pending:{l:"En attente",c:C.g,b:C.gUL},
    validated:{l:"Validé",c:C.ok,b:C.okL},
    refused:{l:"Refusé",c:C.danger,b:C.dangerL},
    transit:{l:"En transit",c:C.sor,b:C.sorL},
    draft:{l:"Brouillon",c:C.gL,b:C.gUL},
    active:{l:"Actif",c:C.ok,b:C.okL},
  };
  const s = m[status]||m.pending;
  return <span style={{padding:"2px 10px",borderRadius:100,fontSize:10,fontWeight:600,background:s.b,color:s.c}}>{s.l}</span>;
}

function ProductVisual({product, size=140}) {
  const c = product.colorKey || C.koma;
  return (
    <div style={{width:size,height:size,borderRadius:14,background:`linear-gradient(145deg, ${c}08, ${c}18)`,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",position:"relative",overflow:"hidden",border:`1px solid ${c}15`}}>
      <div style={{position:"absolute",top:-size*0.15,right:-size*0.15,width:size*0.5,height:size*0.5,borderRadius:"50%",background:`${c}08`}}/>
      <Package size={size*0.25} color={c} strokeWidth={1.2} style={{position:"relative",zIndex:1}}/>
      <div style={{position:"relative",zIndex:1,fontSize:Math.max(8,size*0.055),fontWeight:700,color:c,textAlign:"center",marginTop:6,padding:"0 8px",lineHeight:1.2,maxWidth:"90%",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>
        {product.ref||product.name.split(' ').slice(0,2).join(' ')}
      </div>
    </div>
  );
}

function PartnerPill({partner, active, onClick, compact}) {
  const p = PARTNERS[partner];
  const isActive = active === partner;
  return (
    <button onClick={onClick} style={{display:"flex",alignItems:"center",gap:compact?6:8,padding:compact?"6px 12px":"8px 16px",borderRadius:10,border:`1.5px solid ${isActive?p.color:C.gB}`,background:isActive?`${p.color}10`:"#fff",cursor:"pointer",transition:"all 0.15s",whiteSpace:"nowrap"}}>
      {!compact&&<p.icon size={16} color={isActive?p.color:C.gL}/>}
      <span style={{fontSize:compact?11:13,fontWeight:isActive?700:500,color:isActive?p.color:C.g}}>{p.short||p.name}</span>
      {!compact&&<span style={{fontSize:10,color:C.gL,background:C.gUL,padding:"1px 6px",borderRadius:100}}>{p.productCount}</span>}
    </button>
  );
}

function Btn({children,primary,accent,small,icon:Icon,onClick,full,outline,disabled}) {
  const bg = disabled ? C.gB : primary ? (accent||C.koma) : outline ? "transparent" : "#fff";
  const col = disabled ? C.gL : primary ? "#fff" : accent||C.dark;
  return (
    <button onClick={disabled?undefined:onClick} style={{padding:small?"6px 12px":"10px 18px",borderRadius:small?6:10,border:outline?`1.5px solid ${accent||C.gB}`:primary?"none":`1px solid ${C.gB}`,background:bg,color:col,fontSize:small?11:13,fontWeight:primary?700:500,cursor:disabled?"not-allowed":"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:6,width:full?"100%":"auto",opacity:disabled?0.5:1,transition:"all 0.12s"}}>
      {Icon && <Icon size={small?12:14}/>}
      {children}
    </button>
  );
}

function TabBar({tabs, active, onChange, accent}) {
  return (
    <div style={{display:"flex",gap:2,borderBottom:`2px solid ${C.gB}`,marginBottom:16}}>
      {tabs.map(t => (
        <button key={t.id} onClick={()=>onChange(t.id)} style={{padding:"10px 16px",background:"transparent",border:"none",borderBottom:`2px solid ${active===t.id?(accent||C.koma):"transparent"}`,marginBottom:-2,fontSize:12,fontWeight:active===t.id?700:400,color:active===t.id?C.dark:C.g,cursor:"pointer",display:"flex",alignItems:"center",gap:5}}>
          {t.icon && <t.icon size={13}/>}
          {t.label}
          {t.count!==undefined && <span style={{background:active===t.id?C.komaLight:C.gUL,color:active===t.id?C.komaDark:C.gL,padding:"1px 6px",borderRadius:100,fontSize:9,fontWeight:600}}>{t.count}</span>}
        </button>
      ))}
    </div>
  );
}

// ═══════════════════════════════════════════════
// SIDE NAV V3
// ═══════════════════════════════════════════════
function SideNav({active, onNav, role, onRoleChange}) {
  const [roleOpen, setRoleOpen] = useState(false);
  const currentRole = ROLES.find(r=>r.id===role);

  const navSections = useMemo(()=>{
    const base = [
      {id:"home",label:"Marketplace",icon:Home},
      {id:"catalogue",label:"Catalogue",icon:Grid3X3},
      {id:"product",label:"Fiche produit",icon:Package},
      {id:"cart",label:"Panier",icon:ShoppingCart},
      {id:"checkout",label:"Checkout",icon:CreditCard},
    ];
    const supplier = [
      {id:"sep1",sep:true,label:"ESPACE FOURNISSEUR"},
      {id:"supplier-dash",label:"Dashboard Fournisseur",icon:BarChart3},
      {id:"supplier-products",label:"Mes produits",icon:Package},
      {id:"supplier-orders",label:"Mes commandes",icon:ShoppingBag},
      {id:"supplier-stock",label:"Stock & logistique",icon:Warehouse},
      {id:"supplier-onboard",label:"Onboarding",icon:UserPlus},
    ];
    const admin = [
      {id:"sep2",sep:true,label:"GOUVERNANCE"},
      {id:"admin",label:"Admin Marketplace",icon:Globe},
      {id:"moderation",label:"Modération produits",icon:FileCheck},
      {id:"logistics",label:"Suivi logistique",icon:Truck},
    ];
    const project = [
      {id:"sep3",sep:true,label:"PROJETS"},
      {id:"project-orders",label:"Commandes chantier",icon:Building2},
      {id:"quotes",label:"Demandes de devis",icon:FileText},
    ];

    if (role === 'admin') return [...base, ...supplier, ...admin, ...project];
    if (role === 'fournisseur') return [...base, ...supplier];
    if (['chantier','moex','spoc'].includes(role)) return [...base, ...project];
    return base;
  },[role]);

  return (
    <div style={{width:220,background:C.dark,minHeight:"100vh",display:"flex",flexDirection:"column",padding:"14px 0",fontFamily:font,flexShrink:0}}>
      {/* Logo */}
      <div style={{padding:"0 14px",marginBottom:20}}>
        <div style={{display:"flex",alignItems:"center",gap:8}}>
          <div style={{width:30,height:30,borderRadius:"50%",background:`linear-gradient(135deg, ${C.koma}, ${C.mint})`,display:"flex",alignItems:"center",justifyContent:"center"}}>
            <span style={{color:"#fff",fontWeight:800,fontSize:13}}>K</span>
          </div>
          <div>
            <div style={{color:"#fff",fontWeight:700,fontSize:14,letterSpacing:"-0.02em"}}>KOMA Supply</div>
            <div style={{color:C.koma,fontSize:8,fontWeight:600,letterSpacing:"0.06em",textTransform:"uppercase"}}>Marketplace Construction</div>
          </div>
        </div>
      </div>

      {/* Role Switcher */}
      <div style={{padding:"0 10px",marginBottom:16}}>
        <button onClick={()=>setRoleOpen(!roleOpen)} style={{width:"100%",padding:"8px 10px",borderRadius:8,background:"rgba(255,255,255,0.06)",border:"1px solid rgba(255,255,255,0.08)",display:"flex",alignItems:"center",gap:8,cursor:"pointer"}}>
          <div style={{width:24,height:24,borderRadius:6,background:`${currentRole.color}25`,display:"flex",alignItems:"center",justifyContent:"center"}}>
            <currentRole.icon size={12} color={currentRole.color}/>
          </div>
          <div style={{flex:1,textAlign:"left"}}>
            <div style={{color:"#fff",fontSize:10,fontWeight:600}}>{currentRole.label}</div>
            <div style={{color:"rgba(255,255,255,0.3)",fontSize:8}}>Profil actif</div>
          </div>
          <ChevronDown size={12} color="rgba(255,255,255,0.3)" style={{transform:roleOpen?"rotate(180deg)":"none",transition:"0.15s"}}/>
        </button>
        {roleOpen && (
          <div style={{marginTop:4,background:"rgba(255,255,255,0.06)",borderRadius:8,overflow:"hidden",border:"1px solid rgba(255,255,255,0.08)"}}>
            {ROLES.map(r=>(
              <button key={r.id} onClick={()=>{onRoleChange(r.id);setRoleOpen(false)}} style={{display:"flex",alignItems:"center",gap:8,padding:"7px 10px",width:"100%",background:role===r.id?"rgba(255,255,255,0.08)":"transparent",border:"none",cursor:"pointer",borderBottom:"1px solid rgba(255,255,255,0.04)"}}>
                <r.icon size={11} color={r.color}/>
                <span style={{fontSize:10,color:role===r.id?"#fff":"rgba(255,255,255,0.5)",fontWeight:role===r.id?600:400}}>{r.label}</span>
                {role===r.id && <Check size={10} color={C.koma} style={{marginLeft:"auto"}}/>}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Nav Items */}
      <div style={{flex:1,display:"flex",flexDirection:"column",gap:1,overflowY:"auto"}}>
        {navSections.map(it=>{
          if(it.sep) return <div key={it.id} style={{padding:"14px 14px 4px",fontSize:8,fontWeight:700,color:"rgba(255,255,255,0.2)",letterSpacing:"0.1em",textTransform:"uppercase"}}>{it.label}</div>;
          const act = active===it.id;
          return(
            <button key={it.id} onClick={()=>onNav(it.id)} style={{display:"flex",alignItems:"center",gap:9,padding:"8px 14px",background:act?`${C.koma}15`:"transparent",border:"none",cursor:"pointer",width:"100%",textAlign:"left",borderLeft:act?`3px solid ${C.koma}`:"3px solid transparent",transition:"all 0.12s"}}>
              <it.icon size={14} color={act?C.koma:"rgba(255,255,255,0.35)"}/>
              <span style={{fontSize:11,fontWeight:act?600:400,color:act?"#fff":"rgba(255,255,255,0.5)"}}>{it.label}</span>
            </button>
          );
        })}
      </div>

      {/* Footer */}
      <div style={{padding:"10px 14px",borderTop:"1px solid rgba(255,255,255,0.06)"}}>
        <div style={{display:"flex",alignItems:"center",gap:8}}>
          <div style={{width:26,height:26,borderRadius:"50%",background:`linear-gradient(135deg,${C.koma},${C.mint})`,display:"flex",alignItems:"center",justifyContent:"center"}}><span style={{color:"#fff",fontWeight:700,fontSize:9}}>DG</span></div>
          <div><div style={{color:"#fff",fontSize:10,fontWeight:600}}>Directeur KOMA</div><div style={{color:"rgba(255,255,255,0.3)",fontSize:8}}>admin@koma-expertise.com</div></div>
        </div>
      </div>
    </div>
  );
}

function TopBar({title,sub,role,onNav}) {
  return (
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 28px",background:"#fff",borderBottom:`1px solid ${C.gB}`,position:"sticky",top:0,zIndex:100}}>
      <div>
        <h1 style={{margin:0,fontSize:17,fontWeight:700,color:C.dark,fontFamily:font,letterSpacing:"-0.02em"}}>{title}</h1>
        {sub&&<p style={{margin:"1px 0 0",fontSize:11,color:C.g}}>{sub}</p>}
      </div>
      <div style={{display:"flex",alignItems:"center",gap:10}}>
        {/* Search */}
        <div style={{display:"flex",alignItems:"center",gap:6,padding:"6px 12px",background:C.gUL,borderRadius:8,width:200}}>
          <Search size={13} color={C.gL}/>
          <input placeholder="Rechercher..." style={{border:"none",background:"transparent",outline:"none",fontSize:11,fontFamily:font,flex:1}}/>
        </div>
        <div style={{position:"relative",cursor:"pointer"}}><Bell size={16} color={C.g}/><div style={{position:"absolute",top:-2,right:-2,width:7,height:7,borderRadius:"50%",background:C.danger,border:"2px solid #fff"}}/></div>
        <div style={{width:1,height:20,background:C.gB}}/>
        <div style={{width:28,height:28,borderRadius:"50%",background:`linear-gradient(135deg,${C.koma},${C.mint})`,display:"flex",alignItems:"center",justifyContent:"center"}}><span style={{color:"#fff",fontWeight:700,fontSize:10}}>DG</span></div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════
// PAGE: HOME MARKETPLACE V3
// ═══════════════════════════════════════════════
function HomeV3({onNav, role}) {
  const [activePartner, setActivePartner] = useState("all");
  const products = getProducts(activePartner);
  const partner = PARTNERS[activePartner];
  const isPro = ['pro','chantier','moex','spoc'].includes(role);

  return (
    <div style={{background:C.bg,minHeight:"100vh"}}>
      {/* HERO */}
      <div style={{background:`linear-gradient(140deg, ${C.dark} 0%, ${C.dark2} 40%, ${C.komaDeep} 100%)`,padding:"40px 36px 32px",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",top:-80,right:-80,width:350,height:350,borderRadius:"50%",background:`${C.koma}08`}}/>
        <div style={{position:"absolute",bottom:-50,left:"25%",width:280,height:280,borderRadius:"50%",background:`${C.mint}05`}}/>
        <div style={{position:"absolute",top:20,right:40,display:"flex",gap:6,opacity:0.12}}>
          {[Droplets,Layers,Building2,Paintbrush,Shield].map((I,i)=><I key={i} size={28} color="#fff"/>)}
        </div>
        <div style={{position:"relative",zIndex:1,maxWidth:720}}>
          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:14}}>
            <Badge bg="rgba(255,255,255,0.1)" color="#fff" size="md">Marketplace Construction Premium</Badge>
            <Badge bg={`${C.koma}25`} color={C.koma} size="md">Multi-vendeurs</Badge>
            {isPro && <Badge bg={C.okL} color={C.ok} size="md" dot>Compte Pro</Badge>}
          </div>
          <h1 style={{margin:0,fontSize:32,fontWeight:800,color:"#fff",fontFamily:font,letterSpacing:"-0.03em",lineHeight:1.12}}>
            L'approvisionnement chantier<br/>
            <span style={{background:`linear-gradient(90deg, ${C.koma}, ${C.mint})`,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>orchestré par KOMA</span>
          </h1>
          <p style={{margin:"12px 0 0",fontSize:14,color:"rgba(255,255,255,0.55)",lineHeight:1.6,maxWidth:520}}>
            {PARTNERS.all.productCount}+ produits, {PARTNERS.all.agenceCount} agences, 3 partenaires distributeurs. {isPro ? "Prix pro activés, livraison chantier, rattachement projet." : "Prix public, livraison et retrait agence."}
          </p>
          <div style={{display:"flex",gap:10,marginTop:22}}>
            <Btn primary onClick={()=>onNav("catalogue")} icon={ChevronRight}>Explorer le catalogue</Btn>
            <Btn outline accent="rgba(255,255,255,0.5)" icon={Zap}>Réappro rapide</Btn>
            {isPro && <Btn outline accent={C.koma} icon={FileText}>Demander un devis</Btn>}
          </div>
        </div>
        {/* Search */}
        <div style={{position:"relative",zIndex:2,marginTop:24,maxWidth:580,background:"rgba(255,255,255,0.08)",borderRadius:12,padding:3,backdropFilter:"blur(10px)",border:"1px solid rgba(255,255,255,0.1)"}}>
          <div style={{display:"flex",alignItems:"center",gap:10,padding:"7px 14px"}}>
            <Search size={18} color="rgba(255,255,255,0.4)"/>
            <input placeholder="Rechercher produit, marque, solution technique..." style={{flex:1,background:"transparent",border:"none",outline:"none",color:"#fff",fontSize:13,fontFamily:font}}/>
            <button style={{padding:"7px 18px",borderRadius:8,border:"none",background:C.koma,color:"#fff",fontSize:12,fontWeight:600,cursor:"pointer"}}>Rechercher</button>
          </div>
        </div>
      </div>

      {/* Partner selector */}
      <div style={{padding:"12px 36px",background:"#fff",borderBottom:`1px solid ${C.gB}`,display:"flex",alignItems:"center",gap:8,overflowX:"auto"}}>
        <span style={{fontSize:10,color:C.gL,fontWeight:500,whiteSpace:"nowrap",marginRight:4}}>Partenaires</span>
        {Object.keys(PARTNERS).map(k=>(<PartnerPill key={k} partner={k} active={activePartner} onClick={()=>setActivePartner(k)} compact={false}/>))}
      </div>

      {/* Partner banner */}
      {activePartner !== "all" && (
        <div style={{margin:"16px 36px 0",background:`linear-gradient(135deg, ${partner.color}06, ${partner.color}12)`,border:`1px solid ${partner.color}18`,borderRadius:14,padding:"16px 24px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div style={{display:"flex",alignItems:"center",gap:14}}>
            <div style={{width:44,height:44,borderRadius:11,background:`${partner.color}12`,display:"flex",alignItems:"center",justifyContent:"center"}}>
              <partner.icon size={22} color={partner.color}/>
            </div>
            <div>
              <div style={{fontSize:16,fontWeight:700,color:C.dark,fontFamily:font}}>{partner.name}</div>
              <div style={{fontSize:12,color:partner.color,fontWeight:500}}>{partner.tagline}</div>
            </div>
          </div>
          <div style={{display:"flex",gap:16,alignItems:"center"}}>
            <div style={{textAlign:"center"}}><div style={{fontSize:18,fontWeight:700,color:C.dark}}>{partner.productCount}</div><div style={{fontSize:9,color:C.gL}}>produits</div></div>
            <div style={{width:1,height:28,background:C.gB}}/>
            <div style={{textAlign:"center"}}><div style={{fontSize:18,fontWeight:700,color:C.dark}}>{partner.agenceCount}</div><div style={{fontSize:9,color:C.gL}}>agences</div></div>
            {partner.score && <>
              <div style={{width:1,height:28,background:C.gB}}/>
              <div style={{textAlign:"center"}}><div style={{fontSize:18,fontWeight:700,color:C.ok}}>{partner.score}%</div><div style={{fontSize:9,color:C.gL}}>fiabilité</div></div>
            </>}
          </div>
        </div>
      )}

      <div style={{padding:"20px 36px"}}>
        {/* Categories */}
        <div style={{marginBottom:28}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
            <h2 style={{margin:0,fontSize:15,fontWeight:700,color:C.dark,fontFamily:font}}>Catégories métier</h2>
            <button onClick={()=>onNav("catalogue")} style={{background:"none",border:"none",color:C.koma,fontSize:11,fontWeight:600,cursor:"pointer",display:"flex",alignItems:"center",gap:3}}>Tout voir<ChevronRight size={12}/></button>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(180px, 1fr))",gap:8}}>
            {CATEGORIES.map(cat=>(
              <button key={cat.id} onClick={()=>onNav("catalogue")} style={{display:"flex",alignItems:"center",gap:10,padding:"11px 13px",background:"#fff",borderRadius:10,border:`1px solid ${C.gB}`,cursor:"pointer",textAlign:"left",transition:"all 0.12s"}}>
                <div style={{width:34,height:34,borderRadius:8,background:`${cat.color}10`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                  <cat.icon size={16} color={cat.color}/>
                </div>
                <div><div style={{fontSize:11,fontWeight:600,color:C.dark,lineHeight:1.3}}>{cat.name}</div><div style={{fontSize:9,color:C.gL}}>{cat.count} produits</div></div>
              </button>
            ))}
          </div>
        </div>

        {/* Products grid */}
        <div style={{marginBottom:28}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
            <h2 style={{margin:0,fontSize:15,fontWeight:700,color:C.dark,fontFamily:font}}>Produits à la une</h2>
            <button onClick={()=>onNav("catalogue")} style={{background:"none",border:"none",color:C.koma,fontSize:11,fontWeight:600,cursor:"pointer",display:"flex",alignItems:"center",gap:3}}>Voir tout<ChevronRight size={12}/></button>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(210px, 1fr))",gap:12}}>
            {products.slice(0,8).map(p=>(
              <div key={p.id} onClick={()=>onNav("product")} style={{background:"#fff",borderRadius:12,overflow:"hidden",border:`1px solid ${C.gB}`,cursor:"pointer",transition:"all 0.15s"}}>
                <div style={{padding:14,display:"flex",justifyContent:"center",background:C.bg,position:"relative"}}>
                  <ProductVisual product={p} size={90}/>
                  {p.badge&&<div style={{position:"absolute",top:6,left:6}}><Badge bg={p.badge==="Pro"?C.lpbL:p.badge==="Premium"?"#1D1D1B":C.komaLight} color={p.badge==="Pro"?C.lpb:p.badge==="Premium"?"#FFD700":C.komaDark} size="sm">{p.badge}</Badge></div>}
                  {p.partner && <div style={{position:"absolute",top:6,right:6}}><Badge bg={p.partner==="TROPICAL"?C.tropL:p.partner==="SOREPCO"?C.sorL:C.lpbL} color={p.partner==="TROPICAL"?C.trop:p.partner==="SOREPCO"?C.sor:C.lpb} size="sm">{p.partner}</Badge></div>}
                  {p.pricingMode==="devis"&&<div style={{position:"absolute",bottom:6,left:6}}><Badge bg={C.warnL} color={C.warn} size="sm">Sur devis</Badge></div>}
                </div>
                <div style={{padding:"10px 12px"}}>
                  <div style={{fontSize:9,color:C.gL,marginBottom:2}}>{p.cat} {p.brand?`• ${p.brand}`:""}</div>
                  <div style={{fontSize:12,fontWeight:700,color:C.dark,marginBottom:2,lineHeight:1.3,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{p.name}</div>
                  <div style={{fontSize:9,color:C.gL,marginBottom:6}}>{p.unit}</div>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end"}}>
                    <div>
                      {p.pricingMode==="devis" ? (
                        <div style={{fontSize:12,fontWeight:600,color:C.warn}}>Prix sur demande</div>
                      ) : (
                        <>
                          {isPro ? (
                            <div style={{fontSize:14,fontWeight:700,color:C.ok}}>{fmt(p.pricePro)} <span style={{fontSize:9,fontWeight:400,color:C.gL}}>FCFA</span></div>
                          ) : (
                            <div style={{fontSize:14,fontWeight:700,color:C.dark}}>{fmt(p.price)} <span style={{fontSize:9,fontWeight:400,color:C.gL}}>FCFA</span></div>
                          )}
                          {isPro && <div style={{fontSize:9,color:C.gL,textDecoration:"line-through"}}>{fmt(p.price)} FCFA</div>}
                        </>
                      )}
                    </div>
                    <div style={{display:"flex",alignItems:"center",gap:2}}>
                      <Star size={9} fill="#F59E0B" color="#F59E0B"/><span style={{fontSize:9,fontWeight:600,color:C.dark}}>{p.rating}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Logistics strip */}
        <div style={{display:"grid",gridTemplateColumns:"repeat(4, 1fr)",gap:10,marginBottom:28}}>
          {[
            {icon:Truck,title:"Livraison chantier",desc:"Directement sur votre site"},
            {icon:Store,title:"Retrait en agence",desc:`${PARTNERS.all.agenceCount} agences au Cameroun`},
            {icon:BadgeCheck,title:"Prix professionnels",desc:"Tarifs négociés vérifiés"},
            {icon:Building2,title:"Rattachement projet",desc:"Commandez par chantier"},
          ].map((item,i)=>(
            <div key={i} style={{background:"#fff",borderRadius:10,border:`1px solid ${C.gB}`,padding:"14px 16px",display:"flex",gap:10,alignItems:"flex-start"}}>
              <div style={{width:32,height:32,borderRadius:8,background:C.komaLight,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                <item.icon size={15} color={C.komaDark}/>
              </div>
              <div><div style={{fontSize:12,fontWeight:600,color:C.dark}}>{item.title}</div><div style={{fontSize:10,color:C.g,lineHeight:1.4,marginTop:1}}>{item.desc}</div></div>
            </div>
          ))}
        </div>

        {/* CeynaPay banner */}
        <div style={{background:`linear-gradient(135deg, ${C.ceyna}, ${C.ceyna}CC)`,borderRadius:14,padding:"20px 28px",display:"flex",justifyContent:"space-between",alignItems:"center",position:"relative",overflow:"hidden"}}>
          <div style={{position:"absolute",right:-30,top:-30,width:120,height:120,borderRadius:"50%",background:"rgba(255,255,255,0.06)"}}/>
          <div>
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:8}}>
              <div style={{width:28,height:28,borderRadius:7,background:"rgba(255,255,255,0.15)",display:"flex",alignItems:"center",justifyContent:"center"}}><CreditCard size={14} color="#fff"/></div>
              <span style={{color:"#fff",fontWeight:700,fontSize:14,fontFamily:font}}>CeynaPay</span>
              <Badge bg="rgba(255,255,255,0.15)" color="#fff" size="sm">Intégré</Badge>
            </div>
            <p style={{margin:0,fontSize:12,color:"rgba(255,255,255,0.7)",maxWidth:400}}>Payez vos commandes via Orange Money, MTN Mobile Money, carte bancaire, PayPal ou virement. Paiement total, acompte 30% ou réservation 48h.</p>
          </div>
          <div style={{display:"flex",gap:6}}>
            {["OM","MTN","CB","PP"].map((m,i)=>(
              <div key={i} style={{width:40,height:28,borderRadius:6,background:"rgba(255,255,255,0.12)",display:"flex",alignItems:"center",justifyContent:"center"}}>
                <span style={{color:"#fff",fontWeight:700,fontSize:8}}>{m}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════
// PAGE: CATALOGUE V3
// ═══════════════════════════════════════════════
function CatalogueV3({onNav, role}) {
  const [partner, setPartner] = useState("all");
  const [viewMode, setViewMode] = useState("grid");
  const [selCat, setSelCat] = useState(null);
  const [sortBy, setSortBy] = useState("pertinence");
  const products = getProducts(partner);
  const isPro = ['pro','chantier','moex','spoc'].includes(role);

  return (
    <div style={{background:C.bg,minHeight:"100vh"}}>
      <TopBar title="Catalogue" sub={`${products.length} produits — ${PARTNERS[partner].name}`}/>
      <div style={{padding:"8px 28px",background:"#fff",borderBottom:`1px solid ${C.gB}`,display:"flex",gap:6,alignItems:"center"}}>
        {Object.keys(PARTNERS).map(k=><PartnerPill key={k} partner={k} active={partner} onClick={()=>setPartner(k)} compact/>)}
      </div>
      <div style={{display:"flex"}}>
        {/* Sidebar filters */}
        <div style={{width:230,background:"#fff",borderRight:`1px solid ${C.gB}`,padding:"16px 14px",flexShrink:0,overflowY:"auto",maxHeight:"calc(100vh - 110px)"}}>
          <div style={{fontSize:10,fontWeight:600,color:C.g,marginBottom:8,textTransform:"uppercase",letterSpacing:"0.05em"}}>Catégories</div>
          {CATEGORIES.map(cat=>(
            <button key={cat.id} onClick={()=>setSelCat(cat.id===selCat?null:cat.id)} style={{display:"flex",alignItems:"center",gap:7,padding:"6px 8px",width:"100%",background:selCat===cat.id?C.komaLight:"transparent",borderRadius:6,border:"none",cursor:"pointer",textAlign:"left",marginBottom:1}}>
              <cat.icon size={12} color={selCat===cat.id?C.koma:C.gL}/>
              <span style={{fontSize:10,color:selCat===cat.id?C.komaDark:C.dark,fontWeight:selCat===cat.id?600:400,flex:1}}>{cat.name}</span>
              <span style={{fontSize:8,color:C.gL}}>{cat.count}</span>
            </button>
          ))}

          <div style={{marginTop:14,fontSize:10,fontWeight:600,color:C.g,marginBottom:6,textTransform:"uppercase"}}>Prix</div>
          <label style={{display:"flex",alignItems:"center",gap:6,fontSize:10,color:C.dark,padding:"3px 0",cursor:"pointer"}}><input type="checkbox" defaultChecked={isPro} style={{accentColor:C.koma}}/>Afficher prix pro</label>
          <label style={{display:"flex",alignItems:"center",gap:6,fontSize:10,color:C.dark,padding:"3px 0",cursor:"pointer"}}><input type="checkbox"/>Produits pro uniquement</label>
          <label style={{display:"flex",alignItems:"center",gap:6,fontSize:10,color:C.dark,padding:"3px 0",cursor:"pointer"}}><input type="checkbox"/>En stock uniquement</label>
          <label style={{display:"flex",alignItems:"center",gap:6,fontSize:10,color:C.dark,padding:"3px 0",cursor:"pointer"}}><input type="checkbox"/>Prix sur devis</label>

          <div style={{marginTop:14,fontSize:10,fontWeight:600,color:C.g,marginBottom:6,textTransform:"uppercase"}}>Vendeurs</div>
          {["LPB","TROPICAL","SOREPCO"].map(v=>(
            <label key={v} style={{display:"flex",alignItems:"center",gap:6,fontSize:10,color:C.dark,padding:"2px 0",cursor:"pointer"}}><input type="checkbox" defaultChecked style={{accentColor:C.koma}}/>{v}</label>
          ))}

          <div style={{marginTop:14,fontSize:10,fontWeight:600,color:C.g,marginBottom:6,textTransform:"uppercase"}}>Disponibilité</div>
          {["Douala","Yaoundé"].map(v=>(
            <label key={v} style={{display:"flex",alignItems:"center",gap:6,fontSize:10,color:C.dark,padding:"2px 0",cursor:"pointer"}}><input type="checkbox" defaultChecked style={{accentColor:C.koma}}/>{v}</label>
          ))}
        </div>

        {/* Product grid */}
        <div style={{flex:1,padding:"16px 20px"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
            <span style={{fontSize:11,color:C.g}}>{products.length} résultats</span>
            <div style={{display:"flex",gap:8,alignItems:"center"}}>
              <select value={sortBy} onChange={e=>setSortBy(e.target.value)} style={{padding:"5px 10px",borderRadius:6,border:`1px solid ${C.gB}`,fontSize:10,fontFamily:font,color:C.dark}}>
                <option value="pertinence">Pertinence</option>
                <option value="prix-asc">Prix croissant</option>
                <option value="prix-desc">Prix décroissant</option>
                <option value="avis">Mieux notés</option>
                <option value="ventes">Plus vendus</option>
              </select>
              <div style={{display:"flex",gap:2}}>
                <button onClick={()=>setViewMode("grid")} style={{padding:5,borderRadius:5,border:`1px solid ${viewMode==="grid"?C.koma:C.gB}`,background:viewMode==="grid"?C.komaLight:"#fff",cursor:"pointer"}}><Grid3X3 size={13} color={viewMode==="grid"?C.koma:C.gL}/></button>
                <button onClick={()=>setViewMode("list")} style={{padding:5,borderRadius:5,border:`1px solid ${viewMode==="list"?C.koma:C.gB}`,background:viewMode==="list"?C.komaLight:"#fff",cursor:"pointer"}}><List size={13} color={viewMode==="list"?C.koma:C.gL}/></button>
              </div>
            </div>
          </div>
          <div style={{display:"grid",gridTemplateColumns:viewMode==="grid"?"repeat(auto-fill, minmax(195px, 1fr))":"1fr",gap:10}}>
            {products.map(p=>(
              <div key={p.id} onClick={()=>onNav("product")} style={{background:"#fff",borderRadius:10,overflow:"hidden",border:`1px solid ${C.gB}`,cursor:"pointer",display:viewMode==="list"?"flex":"block"}}>
                <div style={{padding:12,display:"flex",justifyContent:"center",background:C.bg,width:viewMode==="list"?100:"auto",position:"relative"}}>
                  <ProductVisual product={p} size={viewMode==="list"?65:85}/>
                  {p.badge&&<div style={{position:"absolute",top:5,left:5}}><Badge bg={p.badge==="Pro"?C.lpbL:C.komaLight} color={p.badge==="Pro"?C.lpb:C.komaDark} size="sm">{p.badge}</Badge></div>}
                </div>
                <div style={{padding:"9px 11px",flex:1}}>
                  <div style={{fontSize:8,color:C.gL,marginBottom:1}}>{p.cat}{p.brand?` • ${p.brand}`:""}{p.partner?` • ${p.partner}`:""}</div>
                  <div style={{fontSize:11,fontWeight:700,color:C.dark,marginBottom:1,lineHeight:1.3}}>{p.name}</div>
                  <div style={{fontSize:9,color:C.gL,marginBottom:5}}>{p.unit}</div>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                    <div style={{fontSize:13,fontWeight:700,color:isPro?C.ok:C.dark}}>{fmt(isPro?p.pricePro:p.price)} <span style={{fontSize:8,color:C.gL}}>F</span></div>
                    <div style={{display:"flex",alignItems:"center",gap:2}}><Star size={9} fill="#F59E0B" color="#F59E0B"/><span style={{fontSize:9,fontWeight:600}}>{p.rating}</span></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════
// PAGE: PRODUCT DETAIL V3
// ═══════════════════════════════════════════════
function ProductV3({onNav, role}) {
  const [qty, setQty] = useState(1);
  const [mode, setMode] = useState("livraison");
  const [tab, setTab] = useState("usage");
  const isPro = ['pro','chantier','moex','spoc'].includes(role);
  const p = LPB_PRODUCTS[0];

  return (
    <div style={{background:C.bg,minHeight:"100vh"}}>
      <TopBar title="Fiche produit" sub={`${p.ref} — ${p.cat}`}/>
      <div style={{padding:"20px 32px"}}>
        <div style={{display:"flex",gap:28}}>
          {/* Left */}
          <div style={{width:340,flexShrink:0}}>
            <div style={{background:"#fff",borderRadius:16,padding:28,display:"flex",justifyContent:"center",border:`1px solid ${C.gB}`,marginBottom:10}}>
              <ProductVisual product={p} size={220}/>
            </div>
            <div style={{display:"flex",gap:5}}>
              {[1,2,3,4].map(i=>(
                <div key={i} style={{flex:1,height:52,borderRadius:7,background:"#fff",border:`1px solid ${i===1?C.koma:C.gB}`,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}}>
                  <Package size={18} color={i===1?C.koma:C.gL} strokeWidth={1.2}/>
                </div>
              ))}
            </div>
            <div style={{marginTop:14,background:"#fff",borderRadius:10,border:`1px solid ${C.gB}`,padding:"12px 14px"}}>
              <h4 style={{margin:"0 0 8px",fontSize:11,fontWeight:700,color:C.dark}}>Documents techniques</h4>
              {["Fiche technique","Fiche sécurité","Guide d'application"].map((d,i)=>(
                <div key={i} style={{display:"flex",alignItems:"center",gap:7,padding:"5px 0",fontSize:11,color:C.koma,fontWeight:500,cursor:"pointer"}}>
                  <FileText size={12}/>{d}<ExternalLink size={9} style={{marginLeft:"auto"}}/>
                </div>
              ))}
            </div>
          </div>

          {/* Right */}
          <div style={{flex:1}}>
            <div style={{display:"flex",gap:5,marginBottom:8}}>
              {p.badge&&<Badge bg={p.badge==="Pro"?C.lpbL:C.komaLight} color={p.badge==="Pro"?C.lpb:C.komaDark}>{p.badge}</Badge>}
              <Badge bg={C.lpbL} color={C.lpb}>LPB</Badge>
              <Badge bg={C.gUL} color={C.g}>{p.brand}</Badge>
              {p.proOnly && <Badge bg={C.warnL} color={C.warn}>Réservé Pro</Badge>}
            </div>
            <h1 style={{margin:"0 0 3px",fontSize:22,fontWeight:800,color:C.dark,fontFamily:font,letterSpacing:"-0.02em"}}>{p.name}</h1>
            <p style={{margin:"0 0 3px",fontSize:12,color:C.g}}>{p.cat} • {p.sub} • {p.unit}</p>
            <div style={{display:"flex",alignItems:"center",gap:5,marginBottom:14}}>
              <div style={{display:"flex",gap:1}}>{[1,2,3,4,5].map(i=><Star key={i} size={12} fill={i<=Math.floor(p.rating)?"#F59E0B":"#E5E7EB"} color={i<=Math.floor(p.rating)?"#F59E0B":"#E5E7EB"}/>)}</div>
              <span style={{fontSize:11,fontWeight:600,color:C.dark}}>{p.rating}</span>
              <span style={{fontSize:10,color:C.gL}}>({p.reviews} avis)</span>
            </div>

            {/* Pricing card */}
            <div style={{background:"#fff",borderRadius:12,border:`1px solid ${C.gB}`,padding:"16px 18px",marginBottom:14}}>
              <div style={{display:"flex",gap:24,alignItems:"flex-end",marginBottom:12}}>
                <div>
                  <div style={{fontSize:9,color:C.gL,fontWeight:500,textTransform:"uppercase",marginBottom:2}}>Prix public</div>
                  <div style={{fontSize:24,fontWeight:800,color:isPro?C.gL:C.dark,textDecoration:isPro?"line-through":"none"}}>{fmt(p.price)} <span style={{fontSize:11,fontWeight:400}}>FCFA</span></div>
                </div>
                {isPro && (
                  <div>
                    <div style={{fontSize:9,color:C.ok,fontWeight:600,textTransform:"uppercase",marginBottom:2}}>Prix professionnel</div>
                    <div style={{fontSize:22,fontWeight:700,color:C.ok}}>{fmt(p.pricePro)} <span style={{fontSize:10,fontWeight:400}}>FCFA</span></div>
                    <div style={{fontSize:9,color:C.ok}}>-{Math.round((1-p.pricePro/p.price)*100)}%</div>
                  </div>
                )}
                {isPro && p.priceNego && (
                  <div>
                    <div style={{fontSize:9,color:C.gold,fontWeight:600,textTransform:"uppercase",marginBottom:2}}>Prix négocié</div>
                    <div style={{fontSize:18,fontWeight:700,color:C.gold}}>{fmt(p.priceNego)} <span style={{fontSize:10,fontWeight:400}}>FCFA</span></div>
                    <div style={{display:"flex",alignItems:"center",gap:3}}><Lock size={8} color={C.gold}/><span style={{fontSize:8,color:C.gold}}>Après connexion</span></div>
                  </div>
                )}
              </div>
              <div style={{display:"flex",gap:8,marginBottom:12}}>
                <div style={{display:"flex",alignItems:"center",border:`1px solid ${C.gB}`,borderRadius:8,overflow:"hidden"}}>
                  <button onClick={()=>setQty(Math.max(1,qty-1))} style={{padding:"7px 10px",border:"none",background:"#fff",cursor:"pointer"}}><Minus size={13} color={C.g}/></button>
                  <span style={{padding:"7px 14px",fontWeight:700,fontSize:13,borderLeft:`1px solid ${C.gB}`,borderRight:`1px solid ${C.gB}`}}>{qty}</span>
                  <button onClick={()=>setQty(qty+1)} style={{padding:"7px 10px",border:"none",background:"#fff",cursor:"pointer"}}><Plus size={13} color={C.g}/></button>
                </div>
                <Btn primary full onClick={()=>onNav("cart")} icon={ShoppingCart}>Ajouter au panier</Btn>
                <button style={{padding:"9px 12px",borderRadius:8,border:`1px solid ${C.gB}`,background:"#fff",cursor:"pointer"}}><Heart size={15} color={C.gL}/></button>
              </div>
              <div style={{display:"flex",gap:6}}>
                {[{id:"livraison",icon:Truck,title:"Livraison chantier",sub:"48-72h",cost:"15 000 F"},{id:"retrait",icon:Store,title:"Retrait agence",sub:"Dispo 2h",cost:"Gratuit"},{id:"logisticien",icon:Package,title:"Logisticien partenaire",sub:"24-48h",cost:"10 000 F"}].map(m=>(
                  <button key={m.id} onClick={()=>setMode(m.id)} style={{flex:1,padding:"9px 12px",borderRadius:8,cursor:"pointer",border:`1.5px solid ${mode===m.id?C.koma:C.gB}`,background:mode===m.id?C.komaLight:"#fff",display:"flex",alignItems:"center",gap:7}}>
                    <m.icon size={15} color={mode===m.id?C.koma:C.gL}/>
                    <div style={{textAlign:"left"}}><div style={{fontSize:11,fontWeight:600,color:mode===m.id?C.komaDark:C.dark}}>{m.title}</div><div style={{fontSize:9,color:C.gL}}>{m.sub} • {m.cost}</div></div>
                  </button>
                ))}
              </div>
            </div>

            {/* Stock */}
            <div style={{background:"#fff",borderRadius:10,border:`1px solid ${C.gB}`,padding:"12px 16px",marginBottom:14}}>
              <h3 style={{margin:"0 0 8px",fontSize:11,fontWeight:700,color:C.dark,display:"flex",alignItems:"center",gap:5}}><MapPin size={12} color={C.koma}/>Disponibilité par agence</h3>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:5}}>
                {AGENCES.lpb.map(ag=>{
                  const st = p.stock[ag.id]||0;
                  const low = st<15;
                  return(
                    <div key={ag.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"6px 9px",borderRadius:6,background:low?C.warnL:C.gUL}}>
                      <span style={{fontSize:10,fontWeight:500,color:C.dark}}>{ag.name}</span>
                      <span style={{fontSize:10,fontWeight:700,color:low?C.warn:C.ok}}>{st} en stock</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Tabs */}
            <TabBar tabs={[{id:"usage",label:"Usages & avantages"},{id:"tech",label:"Données techniques"},{id:"faq",label:"FAQ & avis"}]} active={tab} onChange={setTab}/>
            <div style={{background:"#fff",borderRadius:10,border:`1px solid ${C.gB}`,padding:"14px 16px"}}>
              {tab==="usage"&&(
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
                  <div><h4 style={{margin:"0 0 6px",fontSize:11,fontWeight:700,color:C.dark}}>Usages recommandés</h4>
                    {(p.usage||[]).map((u,i)=><div key={i} style={{display:"flex",alignItems:"center",gap:5,padding:"3px 0",fontSize:11,color:C.g}}><CheckCircle size={12} color={C.mint}/>{u}</div>)}
                  </div>
                  <div><h4 style={{margin:"0 0 6px",fontSize:11,fontWeight:700,color:C.dark}}>Avantages clés</h4>
                    {(p.advantages||[]).map((a,i)=><div key={i} style={{display:"flex",alignItems:"center",gap:5,padding:"3px 0",fontSize:11,color:C.g}}><Zap size={12} color={C.koma}/>{a}</div>)}
                  </div>
                </div>
              )}
              {tab==="tech"&&(
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6}}>
                  {[["Rendement",p.rendement||"—"],["Séchage",p.sechage||"—"],["Supports",(p.supports||[]).join(", ")||"—"],["Conditionnement",p.unit],["Marque",p.brand],["Référence",p.ref]].map(([k,v],i)=>(
                    <div key={i} style={{padding:"7px 9px",borderRadius:5,background:C.gUL}}>
                      <div style={{fontSize:9,color:C.gL,fontWeight:500}}>{k}</div>
                      <div style={{fontSize:11,fontWeight:600,color:C.dark}}>{v}</div>
                    </div>
                  ))}
                </div>
              )}
              {tab==="faq"&&(
                <div>
                  {[["Combien de couches appliquer ?","2 couches croisées pour une protection optimale."],["Compatible avec HYDROGRUND ?","Oui, comme primaire sur supports très poreux."]].map(([q,a],i)=>(
                    <div key={i} style={{padding:"8px 0",borderBottom:`1px solid ${C.gUL}`}}>
                      <div style={{fontSize:11,fontWeight:600,color:C.dark,marginBottom:3}}>{q}</div>
                      <div style={{fontSize:11,color:C.g,lineHeight:1.5}}>{a}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Complementary */}
            <div style={{marginTop:16}}>
              <h3 style={{margin:"0 0 8px",fontSize:13,fontWeight:700,color:C.dark}}>Souvent commandé avec</h3>
              <div style={{display:"flex",gap:8}}>
                {[LPB_PRODUCTS[4],LPB_PRODUCTS[18],LPB_PRODUCTS[16]].map(cp=>(
                  <div key={cp.id} onClick={()=>onNav("product")} style={{background:"#fff",borderRadius:8,border:`1px solid ${C.gB}`,padding:8,display:"flex",gap:8,alignItems:"center",flex:1,cursor:"pointer"}}>
                    <ProductVisual product={cp} size={48}/>
                    <div><div style={{fontSize:10,fontWeight:600,color:C.dark}}>{cp.ref}</div><div style={{fontSize:9,color:C.gL}}>{cp.unit}</div><div style={{fontSize:11,fontWeight:700,color:C.dark,marginTop:2}}>{fmt(isPro?cp.pricePro:cp.price)} F</div></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════
// PAGE: CART V3
// ═══════════════════════════════════════════════
function CartV3({onNav, role}) {
  const isPro = ['pro','chantier','moex','spoc'].includes(role);
  const items = [{...LPB_PRODUCTS[6],qty:12},{...LPB_PRODUCTS[8],qty:8},{...TROPICAL_PRODUCTS[0],qty:20},{...SOREPCO_PRODUCTS[0],qty:2}];
  const sub = items.reduce((s,i)=>s+(isPro?(i.pricePro||i.price):i.price)*i.qty,0);

  // Group by vendor
  const byVendor = {};
  items.forEach(it => {
    const v = it.partner || "LPB";
    if(!byVendor[v]) byVendor[v] = [];
    byVendor[v].push(it);
  });

  return (
    <div style={{background:C.bg,minHeight:"100vh"}}>
      <TopBar title="Panier" sub={`${items.length} articles • Multi-vendeurs`}/>
      <div style={{padding:"16px 28px",display:"flex",gap:18}}>
        <div style={{flex:1}}>
          {/* Project banner */}
          {['chantier','moex','spoc'].includes(role) && (
            <div style={{background:C.komaLight,borderRadius:8,padding:"9px 14px",marginBottom:12,display:"flex",alignItems:"center",gap:6}}>
              <Building2 size={13} color={C.komaDark}/><span style={{fontSize:11,color:C.komaDark}}>Projet: <b>Villa Ndongo</b> — Lot: Cloisons sèches — Phase: Second œuvre</span>
            </div>
          )}

          {/* Grouped by vendor */}
          {Object.entries(byVendor).map(([vendor, vendorItems]) => {
            const pc = vendor==="TROPICAL"?C.trop:vendor==="SOREPCO"?C.sor:C.lpb;
            return (
              <div key={vendor} style={{marginBottom:14}}>
                <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:8}}>
                  <div style={{width:6,height:6,borderRadius:"50%",background:pc}}/>
                  <span style={{fontSize:12,fontWeight:700,color:C.dark}}>Vendeur : {vendor}</span>
                  <Badge bg={`${pc}15`} color={pc} size="sm">{vendorItems.length} article{vendorItems.length>1?"s":""}</Badge>
                </div>
                {vendorItems.map(it=>(
                  <div key={it.id} style={{background:"#fff",borderRadius:10,border:`1px solid ${C.gB}`,padding:12,marginBottom:8,display:"flex",gap:12,alignItems:"center"}}>
                    <ProductVisual product={it} size={60}/>
                    <div style={{flex:1}}>
                      <div style={{fontSize:12,fontWeight:700,color:C.dark}}>{it.name}</div>
                      <div style={{fontSize:10,color:C.gL}}>{it.unit} • {it.cat}</div>
                      <div style={{fontSize:11,color:isPro?C.ok:C.dark,fontWeight:600,marginTop:2}}>{fmtCFA(isPro?(it.pricePro||it.price):it.price)} / u.</div>
                    </div>
                    <div style={{display:"flex",alignItems:"center",border:`1px solid ${C.gB}`,borderRadius:6}}>
                      <button style={{padding:"4px 7px",border:"none",background:"transparent",cursor:"pointer"}}><Minus size={11} color={C.g}/></button>
                      <span style={{padding:"4px 10px",fontWeight:700,fontSize:12}}>{it.qty}</span>
                      <button style={{padding:"4px 7px",border:"none",background:"transparent",cursor:"pointer"}}><Plus size={11} color={C.g}/></button>
                    </div>
                    <div style={{textAlign:"right",minWidth:85}}><div style={{fontSize:13,fontWeight:700}}>{fmtCFA((isPro?(it.pricePro||it.price):it.price)*it.qty)}</div></div>
                    <button style={{padding:4,background:"transparent",border:"none",cursor:"pointer"}}><X size={14} color={C.gL}/></button>
                  </div>
                ))}
              </div>
            );
          })}

          {/* Logistics */}
          <div style={{background:"#fff",borderRadius:10,border:`1px solid ${C.gB}`,padding:12,marginTop:4}}>
            <h3 style={{margin:"0 0 8px",fontSize:12,fontWeight:700,color:C.dark}}>Logistique</h3>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8}}>
              <div><div style={{fontSize:9,color:C.gL,marginBottom:2}}>Adresse chantier</div><div style={{fontSize:11,color:C.dark,fontWeight:500}}>Bonamoussadi, Lot 245, Douala</div></div>
              <div><div style={{fontSize:9,color:C.gL,marginBottom:2}}>Date souhaitée</div><div style={{fontSize:11,color:C.dark,fontWeight:500}}>22/04/2026</div></div>
              <div><div style={{fontSize:9,color:C.gL,marginBottom:2}}>Contact réception</div><div style={{fontSize:11,color:C.dark,fontWeight:500}}>Chef Nkolo — 6 99 XX XX XX</div></div>
            </div>
          </div>
        </div>

        {/* Summary */}
        <div style={{width:290}}>
          <div style={{background:"#fff",borderRadius:12,border:`1px solid ${C.gB}`,padding:"16px",position:"sticky",top:60}}>
            <h3 style={{margin:"0 0 12px",fontSize:13,fontWeight:700,color:C.dark}}>Récapitulatif</h3>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:5,fontSize:11}}><span style={{color:C.g}}>Sous-total {isPro?"(pro)":"(public)"}</span><span style={{fontWeight:600}}>{fmtCFA(sub)}</span></div>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:5,fontSize:11}}><span style={{color:C.g}}>Livraison</span><span style={{fontWeight:600}}>15 000 FCFA</span></div>
            {isPro && <div style={{display:"flex",justifyContent:"space-between",marginBottom:5,fontSize:11}}><span style={{color:C.ok}}>Économie pro</span><span style={{fontWeight:600,color:C.ok}}>-{fmtCFA(items.reduce((s,i)=>(i.price-(i.pricePro||i.price))*i.qty+s,0))}</span></div>}
            <div style={{borderTop:`1px solid ${C.gB}`,paddingTop:8,marginTop:8,display:"flex",justifyContent:"space-between"}}><span style={{fontSize:13,fontWeight:700}}>Total</span><span style={{fontSize:16,fontWeight:800,color:C.koma}}>{fmtCFA(sub+15000)}</span></div>
            <Btn primary full onClick={()=>onNav("checkout")} icon={CreditCard}>Passer au paiement</Btn>
            <div style={{marginTop:8,display:"flex",gap:4}}>
              <Btn full outline small icon={FileText}>Transformer en devis</Btn>
              <Btn full outline small icon={BookOpen}>Sauvegarder liste</Btn>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════
// PAGE: CHECKOUT V3 (CeynaPay)
// ═══════════════════════════════════════════════
function CheckoutV3({onNav, role}) {
  const [payMethod, setPayMethod] = useState("om");
  const [payMode, setPayMode] = useState("total");
  const [step, setStep] = useState(1);
  const total = 467800;

  const methods = [
    {id:"ceyna",label:"Ceyna One",icon:Zap,fees:"0%",delay:"Instantané",color:C.ceyna},
    {id:"om",label:"Orange Money",icon:Smartphone,fees:"1.5%",delay:"Instantané",color:"#FF6600"},
    {id:"mtn",label:"MTN MoMo",icon:Smartphone,fees:"1.5%",delay:"Instantané",color:"#FFCC00"},
    {id:"cb",label:"Carte bancaire",icon:CreditCard,fees:"2.5%",delay:"Instantané",color:"#1A1A2E"},
    {id:"paypal",label:"PayPal",icon:Globe,fees:"3.5%",delay:"1-2 jours",color:"#003087"},
    {id:"virement",label:"Virement bancaire",icon:Building2,fees:"0%",delay:"2-3 jours",color:"#059669"},
  ];

  const modes = [
    {id:"total",label:"Paiement total",desc:"Payez l'intégralité maintenant",amount:total,icon:CheckCircle},
    {id:"acompte",label:"Acompte 30%",desc:"Versez 30% et le solde à réception",amount:Math.round(total*0.3),icon:Percent},
    {id:"reservation",label:"Réservation 48h",desc:"Bloquez votre commande sans paiement",amount:0,icon:Clock},
    {id:"devis",label:"Demande de devis",desc:"Pour commandes complexes ou sans prix",amount:0,icon:FileText},
  ];

  return (
    <div style={{background:C.bg,minHeight:"100vh"}}>
      <TopBar title="Checkout" sub="Finalisation de commande — CeynaPay"/>
      <div style={{padding:"16px 28px",display:"flex",gap:18}}>
        <div style={{flex:1}}>
          {/* Steps */}
          <div style={{display:"flex",gap:4,marginBottom:20}}>
            {[{n:1,l:"Mode de règlement"},{n:2,l:"Moyen de paiement"},{n:3,l:"Confirmation"}].map(s=>(
              <div key={s.n} onClick={()=>setStep(s.n)} style={{flex:1,padding:"10px 14px",borderRadius:8,background:step===s.n?C.koma:step>s.n?C.okL:"#fff",border:`1px solid ${step===s.n?C.koma:step>s.n?C.ok:C.gB}`,cursor:"pointer",display:"flex",alignItems:"center",gap:8}}>
                <div style={{width:24,height:24,borderRadius:"50%",background:step===s.n?"rgba(255,255,255,0.2)":step>s.n?C.ok:C.gUL,display:"flex",alignItems:"center",justifyContent:"center"}}>
                  {step>s.n ? <Check size={12} color="#fff"/> : <span style={{fontSize:10,fontWeight:700,color:step===s.n?"#fff":C.gL}}>{s.n}</span>}
                </div>
                <span style={{fontSize:11,fontWeight:step===s.n?700:500,color:step===s.n?"#fff":step>s.n?C.ok:C.g}}>{s.l}</span>
              </div>
            ))}
          </div>

          {/* Step 1: Payment Mode */}
          {step===1 && (
            <div>
              <h2 style={{margin:"0 0 12px",fontSize:15,fontWeight:700,color:C.dark}}>Choisissez votre mode de règlement</h2>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
                {modes.map(m=>(
                  <button key={m.id} onClick={()=>setPayMode(m.id)} style={{padding:"16px",borderRadius:10,border:`2px solid ${payMode===m.id?C.koma:C.gB}`,background:payMode===m.id?C.komaLight:"#fff",cursor:"pointer",textAlign:"left"}}>
                    <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:8}}>
                      <m.icon size={18} color={payMode===m.id?C.koma:C.gL}/>
                      <span style={{fontSize:13,fontWeight:700,color:payMode===m.id?C.komaDark:C.dark}}>{m.label}</span>
                    </div>
                    <div style={{fontSize:11,color:C.g,lineHeight:1.4,marginBottom:8}}>{m.desc}</div>
                    <div style={{fontSize:16,fontWeight:800,color:payMode===m.id?C.koma:C.dark}}>{m.amount>0 ? fmtCFA(m.amount) : m.id==="devis"?"Gratuit":"0 FCFA"}</div>
                  </button>
                ))}
              </div>
              <div style={{marginTop:16,display:"flex",justifyContent:"flex-end"}}>
                <Btn primary onClick={()=>setStep(2)} icon={ArrowRight}>Continuer</Btn>
              </div>
            </div>
          )}

          {/* Step 2: Payment Method */}
          {step===2 && (
            <div>
              <h2 style={{margin:"0 0 12px",fontSize:15,fontWeight:700,color:C.dark}}>Choisissez votre moyen de paiement</h2>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8}}>
                {methods.map(m=>(
                  <button key={m.id} onClick={()=>setPayMethod(m.id)} style={{padding:"14px",borderRadius:10,border:`2px solid ${payMethod===m.id?m.color:C.gB}`,background:payMethod===m.id?`${m.color}08`:"#fff",cursor:"pointer",textAlign:"left"}}>
                    <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}>
                      <div style={{width:32,height:32,borderRadius:8,background:`${m.color}15`,display:"flex",alignItems:"center",justifyContent:"center"}}>
                        <m.icon size={15} color={m.color}/>
                      </div>
                      <span style={{fontSize:12,fontWeight:700,color:C.dark}}>{m.label}</span>
                    </div>
                    <div style={{display:"flex",justifyContent:"space-between",fontSize:10,color:C.g}}>
                      <span>Frais: {m.fees}</span><span>{m.delay}</span>
                    </div>
                  </button>
                ))}
              </div>
              <div style={{marginTop:16,display:"flex",justifyContent:"space-between"}}>
                <Btn outline onClick={()=>setStep(1)} icon={ChevronLeft}>Retour</Btn>
                <Btn primary onClick={()=>setStep(3)} icon={ArrowRight}>Confirmer</Btn>
              </div>
            </div>
          )}

          {/* Step 3: Confirmation */}
          {step===3 && (
            <div style={{textAlign:"center",padding:"40px 0"}}>
              <div style={{width:64,height:64,borderRadius:"50%",background:C.okL,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 16px"}}>
                <CheckCircle size={32} color={C.ok}/>
              </div>
              <h2 style={{margin:"0 0 6px",fontSize:20,fontWeight:800,color:C.dark}}>Commande confirmée !</h2>
              <p style={{margin:"0 0 16px",fontSize:13,color:C.g}}>Référence : CMD-2026-0042 • {payMode==="total"?"Paiement complet":"Acompte 30%"} via {methods.find(m=>m.id===payMethod)?.label}</p>
              <div style={{display:"flex",gap:10,justifyContent:"center"}}>
                <Btn primary onClick={()=>onNav("home")} icon={Home}>Retour marketplace</Btn>
                <Btn outline icon={FileText}>Télécharger facture</Btn>
              </div>
            </div>
          )}
        </div>

        {/* Order summary sidebar */}
        <div style={{width:280}}>
          <div style={{background:"#fff",borderRadius:12,border:`1px solid ${C.gB}`,padding:"14px",position:"sticky",top:60}}>
            <h3 style={{margin:"0 0 10px",fontSize:12,fontWeight:700,color:C.dark}}>Votre commande</h3>
            {[{n:"BA15 ISOPHONIQUE",q:12,p:153600},{n:"RAIL R48 / 3M",q:8,p:19200},{n:"CIM CEM II 42.5 50KG",q:20,p:104000},{n:"Mitigeur chrome",q:2,p:40000}].map((i,idx)=>(
              <div key={idx} style={{display:"flex",justifyContent:"space-between",padding:"4px 0",fontSize:10,borderBottom:`1px solid ${C.gUL}`}}>
                <span style={{color:C.dark}}>{i.n} x{i.q}</span><span style={{fontWeight:600}}>{fmtCFA(i.p)}</span>
              </div>
            ))}
            <div style={{borderTop:`1px solid ${C.gB}`,paddingTop:8,marginTop:6}}>
              <div style={{display:"flex",justifyContent:"space-between",fontSize:11}}><span style={{color:C.g}}>Sous-total</span><span style={{fontWeight:600}}>{fmtCFA(total-15000)}</span></div>
              <div style={{display:"flex",justifyContent:"space-between",fontSize:11}}><span style={{color:C.g}}>Livraison</span><span style={{fontWeight:600}}>15 000 FCFA</span></div>
              <div style={{display:"flex",justifyContent:"space-between",marginTop:6,paddingTop:6,borderTop:`1px solid ${C.gB}`}}><span style={{fontWeight:700}}>Total</span><span style={{fontSize:16,fontWeight:800,color:C.koma}}>{fmtCFA(total)}</span></div>
              {payMode==="acompte" && <div style={{marginTop:6,padding:"6px 10px",borderRadius:6,background:C.warnL,fontSize:10,color:C.warn,fontWeight:600}}>Acompte à payer : {fmtCFA(Math.round(total*0.3))}</div>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════
// PAGE: SUPPLIER DASHBOARD V3
// ═══════════════════════════════════════════════
function SupplierDashV3({onNav}) {
  return (
    <div style={{background:C.bg,minHeight:"100vh"}}>
      <TopBar title="Dashboard Fournisseur" sub="LPB — Les Pros du Bâtiment • Vue consolidée"/>
      <div style={{padding:"16px 24px"}}>
        {/* Header */}
        <div style={{background:`linear-gradient(135deg, ${C.lpb}, ${C.lpbD})`,borderRadius:12,padding:"14px 20px",marginBottom:16,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div style={{display:"flex",alignItems:"center",gap:12}}>
            <div style={{width:38,height:38,borderRadius:9,background:"rgba(255,255,255,0.2)",display:"flex",alignItems:"center",justifyContent:"center"}}><span style={{color:"#fff",fontWeight:800,fontSize:13}}>LPB</span></div>
            <div><div style={{color:"#fff",fontWeight:700,fontSize:15}}>Les Pros du Bâtiment</div><div style={{color:"rgba(255,255,255,0.65)",fontSize:10}}>Partenaire stratégique KOMA • Score vendeur: 94%</div></div>
          </div>
          <div style={{display:"flex",gap:6}}>
            <Badge bg="rgba(255,255,255,0.15)" color="#fff">4 agences</Badge>
            <Badge bg="rgba(255,255,255,0.15)" color="#fff">162 produits</Badge>
            <Badge bg="rgba(255,255,255,0.15)" color="#fff">Commission 5%</Badge>
          </div>
        </div>

        {/* KPIs */}
        <div style={{display:"grid",gridTemplateColumns:"repeat(6, 1fr)",gap:8,marginBottom:16}}>
          <KPI icon={DollarSign} value="20.2M" label="CA mensuel" trend={12.4} compact accent={C.lpb}/>
          <KPI icon={ShoppingBag} value="98" label="Commandes" trend={18} compact/>
          <KPI icon={Package} value="162" label="Produits actifs" compact/>
          <KPI icon={AlertTriangle} value="5" label="Stock critique" compact accent={C.danger}/>
          <KPI icon={Clock} value="3" label="Validations" compact accent={C.warn}/>
          <KPI icon={Star} value="4.7" label="Note moyenne" compact accent={C.gold}/>
        </div>

        <div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:12,marginBottom:16}}>
          {/* Orders */}
          <div style={{background:"#fff",borderRadius:12,border:`1px solid ${C.gB}`,padding:"14px 16px"}}>
            <h3 style={{margin:"0 0 10px",fontSize:13,fontWeight:700,color:C.dark}}>Dernières commandes</h3>
            <table style={{width:"100%",borderCollapse:"collapse",fontSize:11}}>
              <thead><tr style={{borderBottom:`2px solid ${C.gUL}`}}>
                {["Réf.","Client","Agence","Art.","Montant","Statut"].map(h=><th key={h} style={{textAlign:"left",padding:"6px 8px",fontSize:9,fontWeight:600,color:C.gL,textTransform:"uppercase"}}>{h}</th>)}
              </tr></thead>
              <tbody>
                {[
                  {ref:"CMD-0418",client:"Ets BATIMEX",agence:"Makèpè",items:8,total:485000,status:"preparation"},
                  {ref:"CMD-0417",client:"M. Tchinda",agence:"Elig-Effa",items:3,total:126500,status:"ready"},
                  {ref:"CMD-0416",client:"MOEX Nguema",agence:"Riviera",items:12,total:892000,status:"delivered"},
                  {ref:"CMD-0415",client:"SCI Horizon",agence:"Makèpè",items:15,total:1250000,status:"transit"},
                ].map(o=>(
                  <tr key={o.ref} style={{borderBottom:`1px solid ${C.gUL}`,cursor:"pointer"}}>
                    <td style={{padding:"8px",fontWeight:600,color:C.koma}}>{o.ref}</td>
                    <td style={{padding:"8px",color:C.dark}}>{o.client}</td>
                    <td style={{padding:"8px",color:C.g}}>{o.agence}</td>
                    <td style={{padding:"8px"}}>{o.items}</td>
                    <td style={{padding:"8px",fontWeight:700}}>{fmtCFA(o.total)}</td>
                    <td style={{padding:"8px"}}><StatusDot status={o.status}/></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Quick actions + performance */}
          <div style={{display:"flex",flexDirection:"column",gap:12}}>
            <div style={{background:"#fff",borderRadius:12,border:`1px solid ${C.gB}`,padding:"14px 16px"}}>
              <h3 style={{margin:"0 0 8px",fontSize:12,fontWeight:700,color:C.dark}}>Actions rapides</h3>
              {[
                {l:"Ajouter un produit",i:Plus,c:C.koma,nav:"supplier-products"},
                {l:"Réception stock",i:PackageOpen,c:C.ok,nav:"supplier-stock"},
                {l:"Voir commandes",i:ShoppingBag,c:C.lpb,nav:"supplier-orders"},
                {l:"Configurer API stock",i:Wifi,c:C.sor},
              ].map((a,i)=>(
                <button key={i} onClick={()=>a.nav&&onNav(a.nav)} style={{display:"flex",alignItems:"center",gap:7,width:"100%",padding:"7px 9px",borderRadius:6,border:`1px solid ${C.gB}`,background:"#fff",cursor:"pointer",marginBottom:3,textAlign:"left"}}>
                  <a.i size={12} color={a.c}/><span style={{fontSize:11,fontWeight:500,color:C.dark}}>{a.l}</span>
                </button>
              ))}
            </div>
            <div style={{background:"#fff",borderRadius:12,border:`1px solid ${C.gB}`,padding:"14px 16px"}}>
              <h3 style={{margin:"0 0 8px",fontSize:12,fontWeight:700,color:C.dark}}>Performance vendeur</h3>
              {[{l:"Délai livraison moyen",v:"2.4 jours"},{l:"Taux produits conformes",v:"96%"},{l:"Retours / litiges",v:"0.8%"},{l:"Score global",v:"94/100"}].map((k,i)=>(
                <div key={i} style={{display:"flex",justifyContent:"space-between",padding:"5px 0",borderBottom:`1px solid ${C.gUL}`,fontSize:11}}>
                  <span style={{color:C.g}}>{k.l}</span><span style={{fontWeight:600,color:C.dark}}>{k.v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════
// PAGE: SUPPLIER PRODUCTS V3
// ═══════════════════════════════════════════════
function SupplierProductsV3({onNav}) {
  const [tab, setTab] = useState("active");
  return (
    <div style={{background:C.bg,minHeight:"100vh"}}>
      <TopBar title="Mes produits" sub="LPB — Gestion du catalogue fournisseur"/>
      <div style={{padding:"16px 24px"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
          <TabBar tabs={[{id:"active",label:"Actifs",count:162},{id:"pending",label:"En validation",count:3},{id:"draft",label:"Brouillons",count:5},{id:"refused",label:"Refusés",count:1}]} active={tab} onChange={setTab} accent={C.lpb}/>
          <Btn primary small icon={Plus}>Ajouter un produit</Btn>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(280px, 1fr))",gap:10}}>
          {LPB_PRODUCTS.slice(0,8).map(p=>(
            <div key={p.id} style={{background:"#fff",borderRadius:10,border:`1px solid ${C.gB}`,padding:12,display:"flex",gap:10,alignItems:"center",cursor:"pointer"}}>
              <ProductVisual product={p} size={55}/>
              <div style={{flex:1}}>
                <div style={{fontSize:11,fontWeight:700,color:C.dark}}>{p.name}</div>
                <div style={{fontSize:9,color:C.gL}}>{p.cat} • {p.unit}</div>
                <div style={{display:"flex",gap:8,marginTop:3}}>
                  <span style={{fontSize:10,fontWeight:600}}>{fmt(p.price)} F</span>
                  <span style={{fontSize:10,color:C.ok,fontWeight:600}}>Pro: {fmt(p.pricePro)} F</span>
                </div>
              </div>
              <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:4}}>
                <StatusDot status={tab==="pending"?"pending":"active"}/>
                <div style={{display:"flex",gap:3}}>
                  <button style={{padding:3,borderRadius:4,border:`1px solid ${C.gB}`,background:"#fff",cursor:"pointer"}}><Edit3 size={10} color={C.g}/></button>
                  <button style={{padding:3,borderRadius:4,border:`1px solid ${C.gB}`,background:"#fff",cursor:"pointer"}}><Eye size={10} color={C.g}/></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════
// PAGE: SUPPLIER ONBOARDING V3
// ═══════════════════════════════════════════════
function SupplierOnboardV3({onNav}) {
  const steps = [
    {id:1,label:"Informations légales",icon:FileText,status:"complete",fields:["Raison sociale","NIU","Adresse siège","Contact principal"]},
    {id:2,label:"Documents conformité",icon:FileCheck,status:"complete",fields:["RCCM","Attestation fiscale","Assurance RC","RIB"]},
    {id:3,label:"Configuration logistique",icon:Truck,status:"active",fields:["Zones de livraison","Délais standards","Entrepôts / agences"]},
    {id:4,label:"Configuration paiement",icon:CreditCard,status:"pending",fields:["Mode de reversement","Compte bancaire","Fréquence paiement"]},
    {id:5,label:"Soumission produits",icon:Package,status:"pending",fields:["Import catalogue","Fiches produit","Photos","Prix"]},
    {id:6,label:"Validation finale",icon:ShieldCheck,status:"pending",fields:["Revue conformité","Activation vendeur","Premier test"]},
  ];

  return (
    <div style={{background:C.bg,minHeight:"100vh"}}>
      <TopBar title="Onboarding Fournisseur" sub="Processus d'intégration marketplace — Nouveau vendeur"/>
      <div style={{padding:"20px 28px"}}>
        {/* Progress */}
        <div style={{background:"#fff",borderRadius:12,border:`1px solid ${C.gB}`,padding:"18px 22px",marginBottom:18}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
            <h2 style={{margin:0,fontSize:15,fontWeight:700,color:C.dark}}>Progression de l'intégration</h2>
            <Badge bg={C.komaLight} color={C.komaDark} size="md">33% complété</Badge>
          </div>
          <div style={{display:"flex",gap:6}}>
            {steps.map((s,i)=>(
              <div key={s.id} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:6}}>
                <div style={{width:40,height:40,borderRadius:"50%",background:s.status==="complete"?C.ok:s.status==="active"?C.koma:C.gUL,display:"flex",alignItems:"center",justifyContent:"center",border:s.status==="active"?`3px solid ${C.komaLight}`:"none"}}>
                  {s.status==="complete" ? <Check size={18} color="#fff"/> : <s.icon size={16} color={s.status==="active"?"#fff":C.gL}/>}
                </div>
                <span style={{fontSize:9,fontWeight:s.status==="active"?700:500,color:s.status==="active"?C.komaDark:s.status==="complete"?C.ok:C.gL,textAlign:"center"}}>{s.label}</span>
                {i < steps.length-1 && <div style={{position:"absolute"}}/>}
              </div>
            ))}
          </div>
        </div>

        {/* Active step form */}
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
          <div style={{background:"#fff",borderRadius:12,border:`1px solid ${C.koma}30`,padding:"18px 20px"}}>
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:14}}>
              <div style={{width:32,height:32,borderRadius:8,background:C.komaLight,display:"flex",alignItems:"center",justifyContent:"center"}}><Truck size={16} color={C.koma}/></div>
              <div><h3 style={{margin:0,fontSize:14,fontWeight:700,color:C.dark}}>Configuration logistique</h3><span style={{fontSize:10,color:C.koma,fontWeight:500}}>Étape en cours</span></div>
            </div>
            {["Zones de livraison couvertes","Délai standard de traitement","Capacité de livraison journalière","Adresses des entrepôts / agences","Transporteurs partenaires"].map((f,i)=>(
              <div key={i} style={{marginBottom:10}}>
                <label style={{fontSize:10,fontWeight:600,color:C.dark,display:"block",marginBottom:3}}>{f}</label>
                <input style={{width:"100%",padding:"8px 10px",borderRadius:6,border:`1px solid ${C.gB}`,fontSize:11,fontFamily:font,boxSizing:"border-box"}} placeholder={`Saisir ${f.toLowerCase()}...`}/>
              </div>
            ))}
            <div style={{marginTop:12,display:"flex",gap:8}}>
              <Btn primary icon={Check}>Valider cette étape</Btn>
              <Btn outline icon={Clock}>Sauvegarder brouillon</Btn>
            </div>
          </div>

          {/* Checklist */}
          <div style={{background:"#fff",borderRadius:12,border:`1px solid ${C.gB}`,padding:"18px 20px"}}>
            <h3 style={{margin:"0 0 12px",fontSize:14,fontWeight:700,color:C.dark}}>Checklist d'intégration</h3>
            {steps.map(s=>(
              <div key={s.id} style={{padding:"10px 0",borderBottom:`1px solid ${C.gUL}`}}>
                <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:4}}>
                  {s.status==="complete" ? <CheckCircle size={14} color={C.ok}/> : s.status==="active" ? <CircleDot size={14} color={C.koma}/> : <CircleAlert size={14} color={C.gL}/>}
                  <span style={{fontSize:12,fontWeight:600,color:s.status==="complete"?C.ok:s.status==="active"?C.dark:C.gL}}>{s.label}</span>
                  <StatusDot status={s.status==="complete"?"validated":s.status==="active"?"preparation":"pending"}/>
                </div>
                <div style={{marginLeft:22,display:"flex",flexWrap:"wrap",gap:4}}>
                  {s.fields.map((f,i)=>(
                    <span key={i} style={{fontSize:9,padding:"2px 6px",borderRadius:4,background:s.status==="complete"?C.okL:C.gUL,color:s.status==="complete"?C.ok:C.gL}}>{f}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════
// PAGE: MODERATION V3
// ═══════════════════════════════════════════════
function ModerationV3({onNav}) {
  const pending = [
    {n:"LISOMAT STOP GOTERAS ROUGE",p:"LPB",cat:"Étanchéité",date:"18/04",complete:85},
    {n:"CHAMELEON POT 2.5L NOIR",p:"LPB",cat:"Peinture",date:"17/04",complete:92},
    {n:"MAILLE FIBRE DE VERRE 1.1x50M",p:"LPB",cat:"Accessoires",date:"17/04",complete:78},
    {n:"TUYAU PVC PRESSION 110",p:"SOREPCO",cat:"Plomberie",date:"16/04",complete:95},
    {n:"CHEVRON 6x8 BARRE 4M",p:"TROPICAL",cat:"Bois",date:"16/04",complete:88},
    {n:"SABLE FIN TAMISÉ M3",p:"TROPICAL",cat:"Agrégats",date:"15/04",complete:65},
  ];

  return (
    <div style={{background:C.bg,minHeight:"100vh"}}>
      <TopBar title="Modération produits" sub="Validation catalogue — 6 produits en attente"/>
      <div style={{padding:"16px 24px"}}>
        <div style={{display:"grid",gridTemplateColumns:"repeat(3, 1fr)",gap:10}}>
          {pending.map((p,i)=>{
            const pc = p.p==="LPB"?C.lpb:p.p==="TROPICAL"?C.trop:C.sor;
            return (
              <div key={i} style={{background:"#fff",borderRadius:10,border:`1px solid ${C.gB}`,padding:14}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}>
                  <Badge bg={`${pc}15`} color={pc} size="sm">{p.p}</Badge>
                  <span style={{fontSize:9,color:C.gL}}>{p.date}</span>
                </div>
                <div style={{fontSize:12,fontWeight:700,color:C.dark,marginBottom:2}}>{p.n}</div>
                <div style={{fontSize:10,color:C.gL,marginBottom:8}}>{p.cat}</div>
                {/* Completeness bar */}
                <div style={{marginBottom:10}}>
                  <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}>
                    <span style={{fontSize:9,color:C.g}}>Complétude fiche</span>
                    <span style={{fontSize:9,fontWeight:600,color:p.complete>=90?C.ok:p.complete>=75?C.warn:C.danger}}>{p.complete}%</span>
                  </div>
                  <div style={{width:"100%",height:4,borderRadius:2,background:C.gUL}}>
                    <div style={{width:`${p.complete}%`,height:"100%",borderRadius:2,background:p.complete>=90?C.ok:p.complete>=75?C.warn:C.danger}}/>
                  </div>
                </div>
                <div style={{display:"flex",gap:5}}>
                  <Btn primary small full icon={Check}>Valider</Btn>
                  <Btn outline small full icon={X} accent={C.danger}>Refuser</Btn>
                </div>
                <button style={{width:"100%",padding:"5px",borderRadius:5,border:"none",background:"transparent",color:C.koma,fontSize:10,fontWeight:500,cursor:"pointer",marginTop:4}}>Voir la fiche complète</button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════
// PAGE: LOGISTICS TRACKING V3
// ═══════════════════════════════════════════════
function LogisticsV3({onNav}) {
  const deliveries = [
    {ref:"LIV-0042",cmd:"CMD-0418",client:"Ets BATIMEX",dest:"Makèpè",mode:"fournisseur",carrier:"LPB Direct",status:"transit",eta:"22/04 14:00"},
    {ref:"LIV-0041",cmd:"CMD-0416",client:"MOEX Nguema",dest:"Bonabéri",mode:"logisticien",carrier:"TransCam Express",status:"transit",eta:"22/04 10:00"},
    {ref:"LIV-0040",cmd:"CMD-0415",client:"SCI Horizon",dest:"Bonamoussadi",mode:"retrait",carrier:"Retrait Makèpè",status:"ready",eta:"21/04"},
    {ref:"LIV-0039",cmd:"CMD-0414",client:"M. Kamga",dest:"Bastos",mode:"logisticien",carrier:"DHL Express",status:"delivered",eta:"20/04"},
  ];

  return (
    <div style={{background:C.bg,minHeight:"100vh"}}>
      <TopBar title="Suivi logistique" sub="Livraisons en cours — Vue temps réel"/>
      <div style={{padding:"16px 24px"}}>
        <div style={{display:"grid",gridTemplateColumns:"repeat(4, 1fr)",gap:8,marginBottom:16}}>
          <KPI icon={Truck} value="4" label="En transit" compact accent={C.sor}/>
          <KPI icon={Store} value="2" label="Retraits prévus" compact accent={C.mint}/>
          <KPI icon={CheckCircle} value="28" label="Livrés ce mois" compact accent={C.ok}/>
          <KPI icon={AlertTriangle} value="1" label="Retards" compact accent={C.danger}/>
        </div>
        <div style={{background:"#fff",borderRadius:12,border:`1px solid ${C.gB}`,overflow:"hidden"}}>
          <table style={{width:"100%",borderCollapse:"collapse",fontSize:11}}>
            <thead><tr style={{background:C.gUL}}>
              {["Réf. livraison","Commande","Client","Destination","Mode","Transporteur","Statut","ETA"].map(h=><th key={h} style={{textAlign:"left",padding:"10px 12px",fontSize:9,fontWeight:600,color:C.gL,textTransform:"uppercase"}}>{h}</th>)}
            </tr></thead>
            <tbody>
              {deliveries.map(d=>(
                <tr key={d.ref} style={{borderBottom:`1px solid ${C.gUL}`,cursor:"pointer"}}>
                  <td style={{padding:"10px 12px",fontWeight:600,color:C.koma}}>{d.ref}</td>
                  <td style={{padding:"10px 12px",color:C.g}}>{d.cmd}</td>
                  <td style={{padding:"10px 12px",fontWeight:500}}>{d.client}</td>
                  <td style={{padding:"10px 12px"}}>{d.dest}</td>
                  <td style={{padding:"10px 12px"}}><Badge bg={d.mode==="logisticien"?C.sorL:d.mode==="retrait"?C.mintLight:C.lpbL} color={d.mode==="logisticien"?C.sor:d.mode==="retrait"?C.mintDark:C.lpb} size="sm">{d.mode}</Badge></td>
                  <td style={{padding:"10px 12px",fontSize:10}}>{d.carrier}</td>
                  <td style={{padding:"10px 12px"}}><StatusDot status={d.status}/></td>
                  <td style={{padding:"10px 12px",fontSize:10,color:C.g}}>{d.eta}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════
// PAGE: ADMIN / GOVERNANCE V3
// ═══════════════════════════════════════════════
function AdminV3({onNav}) {
  return (
    <div style={{background:C.bg,minHeight:"100vh"}}>
      <TopBar title="Gouvernance Marketplace" sub="Administration KOMA Supply — Vue globale"/>
      <div style={{padding:"16px 24px"}}>
        <div style={{display:"grid",gridTemplateColumns:"repeat(6, 1fr)",gap:8,marginBottom:16}}>
          <KPI icon={Globe} value="3" label="Vendeurs actifs" compact/>
          <KPI icon={Package} value="248" label="Produits validés" compact/>
          <KPI icon={Clock} value="6" label="En validation" compact accent={C.warn}/>
          <KPI icon={ShoppingBag} value="98" label="Commandes/mois" trend={18} compact/>
          <KPI icon={DollarSign} value="4.2M" label="GMV mensuel" trend={12} compact accent={C.koma}/>
          <KPI icon={Coins} value="628K" label="Commissions" compact accent={C.ok}/>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"5fr 3fr",gap:12,marginBottom:16}}>
          {/* Vendors */}
          <div style={{background:"#fff",borderRadius:12,border:`1px solid ${C.gB}`,padding:"14px 18px"}}>
            <h3 style={{margin:"0 0 12px",fontSize:13,fontWeight:700,color:C.dark}}>Partenaires vendeurs</h3>
            {[
              {name:"LPB — Les Pros du Bâtiment",ags:4,prods:162,rev:"2.8M",badge:"Stratégique",c:C.lpb,score:94,commission:"420K"},
              {name:"TROPICAL",ags:2,prods:64,rev:"1.1M",badge:null,c:C.trop,score:88,commission:"178K"},
              {name:"SOREPCO",ags:1,prods:42,rev:"280K",badge:null,c:C.sor,score:91,commission:"30K"},
            ].map((p,i)=>(
              <div key={i} style={{display:"flex",alignItems:"center",gap:12,padding:"10px 0",borderBottom:`1px solid ${C.gUL}`}}>
                <div style={{width:36,height:36,borderRadius:9,background:`${p.c}12`,display:"flex",alignItems:"center",justifyContent:"center"}}><span style={{fontWeight:700,fontSize:9,color:p.c}}>{p.name.substring(0,3)}</span></div>
                <div style={{flex:1}}>
                  <div style={{display:"flex",alignItems:"center",gap:5}}><span style={{fontSize:12,fontWeight:600,color:C.dark}}>{p.name}</span>{p.badge&&<Badge bg={C.lpbL} color={C.lpb} size="sm">{p.badge}</Badge>}</div>
                  <div style={{fontSize:10,color:C.gL}}>{p.ags} agences • {p.prods} produits • Score: {p.score}%</div>
                </div>
                <div style={{textAlign:"right"}}><div style={{fontSize:12,fontWeight:700}}>{p.rev} FCFA</div><div style={{fontSize:9,color:C.ok}}>Commission: {p.commission} F</div></div>
              </div>
            ))}
          </div>
          {/* Revenue */}
          <div style={{display:"flex",flexDirection:"column",gap:12}}>
            <div style={{background:"#fff",borderRadius:12,border:`1px solid ${C.gB}`,padding:"14px 18px"}}>
              <h3 style={{margin:"0 0 10px",fontSize:12,fontWeight:700,color:C.dark}}>Revenus plateforme</h3>
              <div style={{background:C.komaLight,borderRadius:8,padding:12,textAlign:"center",marginBottom:10}}><div style={{fontSize:20,fontWeight:800,color:C.komaDark}}>628K FCFA</div><div style={{fontSize:10,color:C.komaDark}}>Commissions du mois</div></div>
              {[{l:"Commission LPB (5%)",v:"420K"},{l:"Commission TROPICAL (5%)",v:"178K"},{l:"Commission SOREPCO (5%)",v:"30K"}].map((r,i)=>(
                <div key={i} style={{display:"flex",justifyContent:"space-between",padding:"5px 0",borderBottom:`1px solid ${C.gUL}`,fontSize:11}}><span style={{color:C.g}}>{r.l}</span><span style={{fontWeight:600}}>{r.v}</span></div>
              ))}
            </div>
            <div style={{background:"#fff",borderRadius:12,border:`1px solid ${C.gB}`,padding:"14px 18px"}}>
              <h3 style={{margin:"0 0 8px",fontSize:12,fontWeight:700,color:C.dark}}>Logisticiens partenaires</h3>
              {[{n:"TransCam Express",z:"Douala",cmd:12},{n:"DHL Express",z:"National",cmd:5},{n:"CamPost",z:"Yaoundé",cmd:8}].map((l,i)=>(
                <div key={i} style={{display:"flex",alignItems:"center",gap:8,padding:"5px 0",borderBottom:`1px solid ${C.gUL}`}}>
                  <Truck size={11} color={C.sor}/>
                  <div style={{flex:1}}><div style={{fontSize:10,fontWeight:600,color:C.dark}}>{l.n}</div><div style={{fontSize:8,color:C.gL}}>{l.z}</div></div>
                  <span style={{fontSize:9,color:C.g}}>{l.cmd} cmd/mois</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Pending products */}
        <div style={{background:"#fff",borderRadius:12,border:`1px solid ${C.gB}`,padding:"14px 18px"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
            <h3 style={{margin:0,fontSize:13,fontWeight:700,color:C.dark}}>Produits en attente de validation</h3>
            <Btn small outline onClick={()=>onNav("moderation")} icon={ArrowRight}>Voir tout</Btn>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(4, 1fr)",gap:8}}>
            {[
              {n:"LISOMAT STOP GOTERAS ROUGE",p:"LPB",cat:"Étanchéité"},
              {n:"CHAMELEON POT 2.5L NOIR",p:"LPB",cat:"Peinture"},
              {n:"TUYAU PVC PRESSION 110",p:"SOREPCO",cat:"Plomberie"},
              {n:"CHEVRON 6x8 BARRE 4M",p:"TROPICAL",cat:"Bois"},
            ].map((p,i)=>(
              <div key={i} style={{padding:10,borderRadius:8,border:`1px solid ${C.warnL}`,background:"#FFFDF7"}}>
                <div style={{fontSize:11,fontWeight:600,color:C.dark,marginBottom:2}}>{p.n}</div>
                <div style={{fontSize:9,color:C.gL,marginBottom:6}}>{p.p} • {p.cat}</div>
                <div style={{display:"flex",gap:4}}>
                  <button style={{flex:1,padding:4,borderRadius:4,border:"none",background:C.ok,color:"#fff",fontSize:9,fontWeight:600,cursor:"pointer"}}>Valider</button>
                  <button style={{flex:1,padding:4,borderRadius:4,border:`1px solid ${C.danger}`,background:"#fff",color:C.danger,fontSize:9,fontWeight:600,cursor:"pointer"}}>Refuser</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════
// PAGE: PROJECT ORDERS V3
// ═══════════════════════════════════════════════
function ProjectOrdersV3({onNav}) {
  return (
    <div style={{background:C.bg,minHeight:"100vh"}}>
      <TopBar title="Commandes par projet" sub="Vue chantier — Rattachement matériaux"/>
      <div style={{padding:"16px 24px"}}>
        {[
          {project:"Villa Ndongo",phase:"Second œuvre",orders:4,total:2850000,status:"active"},
          {project:"Immeuble R+4 Bastos",phase:"Gros œuvre",orders:12,total:15200000,status:"active"},
          {project:"Résidence Horizon",phase:"Finitions",orders:2,total:890000,status:"active"},
        ].map((p,i)=>(
          <div key={i} style={{background:"#fff",borderRadius:12,border:`1px solid ${C.gB}`,padding:16,marginBottom:12}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
              <div style={{display:"flex",alignItems:"center",gap:10}}>
                <div style={{width:36,height:36,borderRadius:9,background:C.komaLight,display:"flex",alignItems:"center",justifyContent:"center"}}><Building2 size={16} color={C.koma}/></div>
                <div>
                  <div style={{fontSize:14,fontWeight:700,color:C.dark}}>{p.project}</div>
                  <div style={{fontSize:10,color:C.g}}>Phase: {p.phase} • {p.orders} commandes</div>
                </div>
              </div>
              <div style={{textAlign:"right"}}>
                <div style={{fontSize:16,fontWeight:800,color:C.koma}}>{fmtCFA(p.total)}</div>
                <StatusDot status={p.status}/>
              </div>
            </div>
            <div style={{display:"flex",gap:6}}>
              <Btn small outline icon={Eye}>Détails</Btn>
              <Btn small outline icon={ShoppingCart}>Nouvelle commande</Btn>
              <Btn small outline icon={FileText}>Export</Btn>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════
// PAGE: QUOTES V3
// ═══════════════════════════════════════════════
function QuotesV3({onNav}) {
  return (
    <div style={{background:C.bg,minHeight:"100vh"}}>
      <TopBar title="Demandes de devis" sub="Devis personnalisés — Commandes complexes"/>
      <div style={{padding:"16px 24px"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
          <div/>
          <Btn primary small icon={Plus}>Nouvelle demande de devis</Btn>
        </div>
        {[
          {ref:"DEV-0012",project:"Immeuble R+4 Bastos",items:28,status:"pending",date:"20/04",vendor:"Multi-vendeurs"},
          {ref:"DEV-0011",project:"Villa Ndongo",items:8,status:"validated",date:"18/04",vendor:"LPB",total:1250000},
          {ref:"DEV-0010",project:"Résidence Horizon",items:15,status:"draft",date:"15/04",vendor:"TROPICAL"},
        ].map((d,i)=>(
          <div key={i} style={{background:"#fff",borderRadius:10,border:`1px solid ${C.gB}`,padding:14,marginBottom:8,display:"flex",alignItems:"center",gap:14}}>
            <div style={{width:36,height:36,borderRadius:9,background:C.gUL,display:"flex",alignItems:"center",justifyContent:"center"}}><FileText size={16} color={C.g}/></div>
            <div style={{flex:1}}>
              <div style={{display:"flex",alignItems:"center",gap:6}}><span style={{fontSize:13,fontWeight:700,color:C.koma}}>{d.ref}</span><span style={{fontSize:11,color:C.dark}}>{d.project}</span></div>
              <div style={{fontSize:10,color:C.gL}}>{d.items} articles • {d.vendor} • {d.date}</div>
            </div>
            <StatusDot status={d.status}/>
            {d.total && <span style={{fontSize:13,fontWeight:700}}>{fmtCFA(d.total)}</span>}
            <Btn small outline icon={Eye}>Voir</Btn>
          </div>
        ))}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════
// PLACEHOLDER PAGES
// ═══════════════════════════════════════════════
function PlaceholderPage({title, sub, onNav}) {
  return (
    <div style={{background:C.bg,minHeight:"100vh"}}>
      <TopBar title={title} sub={sub}/>
      <div style={{padding:"40px 28px",textAlign:"center"}}>
        <div style={{width:64,height:64,borderRadius:"50%",background:C.komaLight,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 16px"}}><Package size={28} color={C.koma}/></div>
        <h2 style={{margin:"0 0 6px",fontSize:18,fontWeight:700,color:C.dark}}>{title}</h2>
        <p style={{margin:"0 0 16px",fontSize:13,color:C.g}}>Cette section est en cours de construction.</p>
        <Btn primary onClick={()=>onNav("home")} icon={Home}>Retour marketplace</Btn>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════════════
export default function KomaSupplyV3() {
  const [page, setPage] = useState("home");
  const [role, setRole] = useState("admin");

  const render = () => {
    switch(page) {
      case "home": return <HomeV3 onNav={setPage} role={role}/>;
      case "catalogue": return <CatalogueV3 onNav={setPage} role={role}/>;
      case "product": return <ProductV3 onNav={setPage} role={role}/>;
      case "cart": return <CartV3 onNav={setPage} role={role}/>;
      case "checkout": return <CheckoutV3 onNav={setPage} role={role}/>;
      case "supplier-dash": return <SupplierDashV3 onNav={setPage}/>;
      case "supplier-products": return <SupplierProductsV3 onNav={setPage}/>;
      case "supplier-orders": return <PlaceholderPage title="Commandes fournisseur" sub="Suivi des commandes reçues" onNav={setPage}/>;
      case "supplier-stock": return <PlaceholderPage title="Stock & logistique" sub="Gestion stock temps réel" onNav={setPage}/>;
      case "supplier-onboard": return <SupplierOnboardV3 onNav={setPage}/>;
      case "admin": return <AdminV3 onNav={setPage}/>;
      case "moderation": return <ModerationV3 onNav={setPage}/>;
      case "logistics": return <LogisticsV3 onNav={setPage}/>;
      case "project-orders": return <ProjectOrdersV3 onNav={setPage}/>;
      case "quotes": return <QuotesV3 onNav={setPage}/>;
      default: return <HomeV3 onNav={setPage} role={role}/>;
    }
  };

  return (
    <div style={{display:"flex",fontFamily:font,minHeight:"100vh",background:C.bg}}>
      <link href={fontLink} rel="stylesheet"/>
      <SideNav active={page} onNav={setPage} role={role} onRoleChange={setRole}/>
      <div style={{flex:1,overflow:"auto",maxHeight:"100vh"}}>{render()}</div>
    </div>
  );
}
