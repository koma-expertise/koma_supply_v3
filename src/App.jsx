import { useState, useMemo } from "react";
import {
  ShoppingCart, Search, ChevronRight, ChevronDown, Star, MapPin,
  Truck, Store, Package, BarChart3, TrendingUp, TrendingDown, AlertTriangle,
  Bell, Settings, Users, Eye, Heart, Plus, Minus, Filter, 
  ArrowUpRight, ArrowDownRight, Clock, CheckCircle, XCircle, RefreshCw,
  Layers, Droplets, PaintBucket, Shield, Building2,
  Home, FileText, CreditCard, Box, Activity, Warehouse,
  ArrowLeftRight, DollarSign, PieChart, Calendar, Zap,
  BookOpen, ShoppingBag, ClipboardList, Globe,
  Wrench, Download, Info, ArrowRight, X,
  Paintbrush, Banknote, Coins, Receipt, PackageOpen,
  CircleAlert, ExternalLink, LayoutDashboard, Smartphone, Landmark,
  Wifi, Hash, ChevronUp, Printer, FileCheck, AlertCircle,
  ShieldCheck, Wallet, BadgeCheck, RotateCcw, ScanLine, CircleDollarSign
} from "lucide-react";

// ═══════════════════════════════════════
// TOKENS
// ═══════════════════════════════════════
const C = {
  koma:"#18B7D2",komaDk:"#0E8FA6",komaLt:"#E6F8FB",
  mint:"#6BC0AA",mintDk:"#4A9A84",
  dk:"#1D1D1B",dk2:"#2A2A28",dk3:"#3A3A38",
  g:"#6B7280",gL:"#9CA3AF",gUL:"#F3F4F6",gB:"#E5E7EB",
  w:"#FFF",bg:"#F8F9FB",
  danger:"#EF4444",dangerL:"#FEF2F2",
  warn:"#F59E0B",warnL:"#FFFBEB",
  ok:"#10B981",okL:"#ECFDF5",
  lpb:"#E8730E",lpbD:"#C55F0A",lpbL:"#FFF3E8",
  orange:"#F97316",mtn:"#FBBF24",bank:"#6366F1",connect:"#18B7D2",
};
const font = "'Outfit', -apple-system, sans-serif";
const fmt = n => new Intl.NumberFormat('fr-FR').format(n);
const fK = n => n>=1e6?(n/1e6).toFixed(1)+'M':n>=1e3?Math.round(n/1e3)+'K':n;

// ═══════════════════════════════════════
// DATA — REAL FROM EXCEL
// ═══════════════════════════════════════
const AGENCES = [
  {id:"ag1",name:"LPB Makèpè",city:"Douala",country:"Cameroun",caJ:6120000,caMois:48900000,margin:31.2,orders:31,stockVal:142e6,stockRefs:1247,ecartCaisse:0,trend:18.7,
   enc:{caisse:2450000,orange:1280000,mtn:980000,bank:1200000,connect:210000},
   dep:{commissions:120000,transport:85000,petiteCaisse:35000,remboursement:20000,achatInterne:0},
   alertes:5,dormants:8,ruptures:3},
  {id:"ag2",name:"LPB Elig-Edzoa",city:"Yaoundé",country:"Cameroun",caJ:3920000,caMois:31500000,margin:26.1,orders:18,stockVal:98e6,stockRefs:980,ecartCaisse:-15000,trend:-3.2,
   enc:{caisse:1560000,orange:890000,mtn:720000,bank:650000,connect:100000},
   dep:{commissions:85000,transport:60000,petiteCaisse:28000,remboursement:0,achatInterne:15000},
   alertes:8,dormants:12,ruptures:5},
  {id:"ag3",name:"LPB Elig-Effa",city:"Yaoundé",country:"Cameroun",caJ:4850000,caMois:38200000,margin:28.4,orders:23,stockVal:125e6,stockRefs:1150,ecartCaisse:5000,trend:12.3,
   enc:{caisse:1940000,orange:1100000,mtn:850000,bank:780000,connect:180000},
   dep:{commissions:95000,transport:70000,petiteCaisse:30000,remboursement:12000,achatInterne:0},
   alertes:4,dormants:6,ruptures:2},
  {id:"ag4",name:"LPB Riviera CIAD",city:"Douala",country:"Cameroun",caJ:5340000,caMois:42100000,margin:29.8,orders:26,stockVal:115e6,stockRefs:1080,ecartCaisse:0,trend:8.1,
   enc:{caisse:2136000,orange:1180000,mtn:910000,bank:950000,connect:164000},
   dep:{commissions:105000,transport:78000,petiteCaisse:32000,remboursement:8000,achatInterne:0},
   alertes:3,dormants:5,ruptures:1},
];

const OPERATIONS = [
  {date:"02/04",heure:"08:20",desc:"Vente comptoir Client EPESSE",nature:"Vente",type:"Recette",montant:170000,mode:"Cash",canal:"Caisse",ref:"F-234/DLA",produit:"BANDE D'ARASE RLX 0.25*50M",qty:3,unite:"Rouleau"},
  {date:"02/04",heure:"10:00",desc:"Remise client M. NANFACK",nature:"Remise",type:"Dépense",montant:20000,mode:"Cash",canal:"Caisse",ref:"—"},
  {date:"02/04",heure:"11:25",desc:"Vente chantier Immeuble MSH",nature:"Vente",type:"Recette",montant:80000,mode:"Orange Money",canal:"Orange Money",ref:"F-235/DLA",produit:"ENDUIT DEGRO RENOVATION 20KG",qty:4,unite:"Sac"},
  {date:"02/04",heure:"12:05",desc:"Vente comptoir Client LAMBDA",nature:"Vente",type:"Recette",montant:77000,mode:"MTN",canal:"MTN",ref:"F-236/DLA",produit:"LISOMAT STOP GOTERAS ROUGE 15L",qty:1,unite:"Seau"},
  {date:"02/04",heure:"17:00",desc:"Transport livraison chantier",nature:"Dépense",type:"Dépense",montant:7000,mode:"Cash",canal:"Caisse",ref:"Reçu signé"},
  {date:"03/04",heure:"10:40",desc:"Vente comptoir",nature:"Vente",type:"Recette",montant:105000,mode:"Virement",canal:"Compte entreprise",ref:"F-237/DLA",produit:"CHAMELEON POT 2.5L",qty:3,unite:"Pot"},
  {date:"03/04",heure:"12:30",desc:"Vente comptoir client LOBE",nature:"Vente",type:"Recette",montant:26000,mode:"Virement",canal:"Compte entreprise",ref:"F-238/DLA",produit:"CHEVILLE A FRAPPER 6/40 P.200",qty:2,unite:"Boîte"},
  {date:"03/04",heure:"13:40",desc:"Vente chantier Denver",nature:"Vente",type:"Recette",montant:12000,mode:"Interne",canal:"Compte entreprise",ref:"F-239/DLA",produit:"GEOTEXTILE / 1M",qty:10,unite:"Rouleau"},
  {date:"03/04",heure:"15:05",desc:"Remboursement Client",nature:"Remboursement",type:"Dépense",montant:20000,mode:"Virement",canal:"Compte entreprise",ref:"—"},
  {date:"03/04",heure:"16:30",desc:"Vente partenaire WCR",nature:"Vente",type:"Recette",montant:200000,mode:"Cash",canal:"Caisse",ref:"F-240/DLA",produit:"PEINTURE SATINADO BLANC 15L",qty:2,unite:"Seau"},
  {date:"04/04",heure:"09:35",desc:"Vente chantier",nature:"Vente",type:"Recette",montant:125000,mode:"Cash",canal:"Caisse",ref:"F-241/DLA",produit:"PLAQUE HYDRO BA13 1.2x2.5M",qty:10,unite:"Pièce"},
];

const CAISSE_J2 = {
  caisse:{ouv:0,recettes:170000,depenses:27000,theo:143000,phys:143000,ecart:0},
  orange:{ouv:0,recettes:80000,depenses:0,theo:80000,phys:80000,ecart:0},
  mtn:{ouv:0,recettes:77000,depenses:0,theo:77000,phys:77000,ecart:0},
  bank:{ouv:0,recettes:0,depenses:0,theo:0,phys:0,ecart:0},
};

const STOCK_CRITIQUES = [
  {produit:"BANDE D'ETANCHEITE RLX 150MM x 10M",stock:0,seuil:20,prix:50000,impact:1000000},
  {produit:"BANDE A JOINT GRILLAGEE RLX 150ML",stock:0,seuil:15,prix:12000,impact:180000},
  {produit:"BANDE D'ARASE RLX 0.36*50M",stock:0,seuil:10,prix:38000,impact:380000},
  {produit:"BANDE ADHESIVE",stock:0,seuil:20,prix:600,impact:12000},
  {produit:"BANDE D'ETANCHEITE PLACO RLX 10M",stock:0,seuil:10,prix:7900,impact:79000},
  {produit:"ARSTYL R 15 ROZASSA / 3M",stock:0,seuil:5,prix:23500,impact:117500},
  {produit:"DELTAFIX BIDON 5L",stock:8,seuil:15,prix:45000,impact:315000},
  {produit:"LOTUSAN SEAU 15L",stock:6,seuil:10,prix:125000,impact:500000},
];

const ALERTS_FULL = [
  {id:1,type:"rupture",sev:"critical",agence:"Makèpè",sujet:"BANDE D'ETANCHEITE 150MM",impact:"~1M FCFA ventes perdues/mois",action:"Lancer commande fournisseur",actionType:"order"},
  {id:2,type:"rupture",sev:"critical",agence:"Réseau",sujet:"BANDE A JOINT GRILLAGEE 150ML",impact:"Rupture sur 3/4 agences",action:"Transfert + commande urgente",actionType:"transfer"},
  {id:3,type:"ecart",sev:"warning",agence:"Elig-Edzoa",sujet:"Écart caisse -15 000 FCFA",impact:"Anomalie à investiguer",action:"Contrôler caisse",actionType:"audit"},
  {id:4,type:"dormant",sev:"info",agence:"Elig-Edzoa",sujet:"12 produits sans mouvement 30j+",impact:"~680K FCFA immobilisé",action:"Transfert inter-agences",actionType:"transfer"},
  {id:5,type:"seuil",sev:"warning",agence:"Elig-Effa",sujet:"LOTUSAN sous seuil (4 u.)",impact:"Risque rupture sous 5 jours",action:"Demander réappro",actionType:"order"},
  {id:6,type:"performance",sev:"warning",agence:"Elig-Edzoa",sujet:"CA en baisse -3.2%",impact:"Sous-performance vs réseau",action:"Analyser détail agence",actionType:"detail"},
  {id:7,type:"transfert",sev:"info",agence:"Makèpè → Riviera",sujet:"Transfert HYDROGRUND recommandé",impact:"Rééquilibrage stock optimal",action:"Initier transfert",actionType:"transfer"},
];

const CART_ITEMS = [
  {id:"c1",name:"PLAQUE HYDRO BA13 1.2x2.5M",cat:"Cloisons",unit:"Plaque",price:12500,pricePro:9800,qty:24,stock:200,agence:"Makèpè",dispo:true,colorKey:"#8B5CF6"},
  {id:"c2",name:"RAIL R48 / 3M",cat:"Ossatures",unit:"Barre 3m",price:3000,pricePro:2400,qty:16,stock:520,agence:"Makèpè",dispo:true,colorKey:"#64748B"},
  {id:"c3",name:"MONTANT M48 / 3M",cat:"Ossatures",unit:"Barre 3m",price:3500,pricePro:2800,qty:16,stock:420,agence:"Makèpè",dispo:true,colorKey:"#64748B"},
  {id:"c4",name:"VIS 25 Paquet 1000",cat:"Accessoires",unit:"Paquet 1000",price:8500,pricePro:6800,qty:3,stock:280,agence:"Makèpè",dispo:true,colorKey:"#78716C"},
  {id:"c5",name:"LAINE DE VERRE 45mm RLX 19.44m²",cat:"Isolation",unit:"Rouleau",price:52000,pricePro:41600,qty:6,stock:75,agence:"Makèpè",dispo:true,colorKey:"#EC4899"},
  {id:"c6",name:"BANDE ARMEE RLX 30M",cat:"Accessoires",unit:"Rouleau",price:10000,pricePro:8000,qty:4,stock:160,agence:"Makèpè",dispo:true,colorKey:"#78716C"},
];

// ═══════════════════════════════════════
// COMPONENTS
// ═══════════════════════════════════════
const Badge = ({children,bg,color,s="sm"})=><span style={{display:"inline-flex",alignItems:"center",padding:s==="sm"?"2px 7px":"3px 10px",borderRadius:100,fontSize:s==="sm"?9:11,fontWeight:600,background:bg||C.komaLt,color:color||C.komaDk,whiteSpace:"nowrap"}}>{children}</span>;

function KPI({icon:I,value,label,sub,trend,dark,accent,onClick}) {
  return (
    <div onClick={onClick} style={{background:dark?C.dk:C.w,borderRadius:12,padding:"14px 16px",border:dark?"none":`1px solid ${C.gB}`,cursor:onClick?"pointer":"default",transition:"all 0.12s"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
        <div style={{width:28,height:28,borderRadius:7,background:dark?"rgba(255,255,255,0.08)":accent?`${accent}12`:C.komaLt,display:"flex",alignItems:"center",justifyContent:"center"}}>
          <I size={14} color={dark?C.koma:accent||C.komaDk}/>
        </div>
        {trend!==undefined&&<span style={{fontSize:10,fontWeight:600,color:trend>=0?C.ok:C.danger,display:"flex",alignItems:"center",gap:1}}>{trend>=0?<ArrowUpRight size={10}/>:<ArrowDownRight size={10}/>}{Math.abs(trend)}%</span>}
      </div>
      <div style={{fontSize:20,fontWeight:700,color:dark?C.w:C.dk,fontFamily:font,letterSpacing:"-0.02em"}}>{value}</div>
      <div style={{fontSize:11,color:dark?"rgba(255,255,255,0.5)":C.g,marginTop:1}}>{label}</div>
      {sub&&<div style={{fontSize:9,color:dark?"rgba(255,255,255,0.3)":C.gL,marginTop:1}}>{sub}</div>}
    </div>
  );
}

function AccountCard({name,icon:I,color,amount,ops,pct,ecart}) {
  return (
    <div style={{background:C.w,borderRadius:10,border:`1px solid ${C.gB}`,padding:"12px 14px",display:"flex",flexDirection:"column",gap:4}}>
      <div style={{display:"flex",alignItems:"center",gap:6}}>
        <div style={{width:24,height:24,borderRadius:6,background:`${color}12`,display:"flex",alignItems:"center",justifyContent:"center"}}><I size={12} color={color}/></div>
        <span style={{fontSize:11,fontWeight:600,color:C.dk}}>{name}</span>
      </div>
      <div style={{fontSize:18,fontWeight:700,color:C.dk}}>{fmt(amount)} <span style={{fontSize:9,color:C.gL}}>F</span></div>
      <div style={{display:"flex",justifyContent:"space-between",fontSize:10}}>
        <span style={{color:C.gL}}>{ops} opérations</span>
        <span style={{fontWeight:600,color:C.dk}}>{pct}%</span>
      </div>
      <div style={{width:"100%",height:4,borderRadius:2,background:C.gUL}}><div style={{width:`${pct}%`,height:"100%",borderRadius:2,background:color}}/></div>
      {ecart!==undefined&&ecart!==0&&<div style={{fontSize:9,color:ecart>0?C.ok:C.danger,fontWeight:600}}>Écart: {ecart>0?"+":""}{fmt(ecart)} F</div>}
    </div>
  );
}

function SevBadge({sev}) {
  const m = {critical:{l:"Critique",c:C.danger,b:C.dangerL},warning:{l:"Attention",c:C.warn,b:C.warnL},info:{l:"Info",c:C.koma,b:C.komaLt}};
  const s = m[sev]||m.info;
  return <Badge bg={s.b} color={s.c}>{s.l}</Badge>;
}

function FilterBar({period,setPeriod,children}) {
  return (
    <div style={{display:"flex",alignItems:"center",gap:8,padding:"10px 0",flexWrap:"wrap"}}>
      <div style={{display:"flex",gap:2,background:C.w,borderRadius:8,padding:2,border:`1px solid ${C.gB}`}}>
        {["Jour","Semaine","Mois","Trimestre"].map(p=>(
          <button key={p} onClick={()=>setPeriod(p)} style={{padding:"5px 12px",borderRadius:6,border:"none",cursor:"pointer",background:period===p?C.koma:"transparent",color:period===p?C.w:C.g,fontSize:11,fontWeight:period===p?600:400,transition:"all 0.12s"}}>{p}</button>
        ))}
      </div>
      {children}
    </div>
  );
}

function Select({label,options,w=120}) {
  return (
    <select style={{padding:"5px 10px",borderRadius:6,border:`1px solid ${C.gB}`,fontSize:11,color:C.g,background:C.w,width:w,fontFamily:font}}>
      <option>{label}</option>
      {options.map(o=><option key={o}>{o}</option>)}
    </select>
  );
}

function Drawer({open,onClose,title,children,width=480}) {
  if(!open) return null;
  return (
    <div style={{position:"fixed",top:0,right:0,bottom:0,left:0,zIndex:1000,display:"flex",justifyContent:"flex-end"}}>
      <div onClick={onClose} style={{position:"absolute",inset:0,background:"rgba(0,0,0,0.3)"}}/>
      <div style={{position:"relative",width,background:C.w,boxShadow:"-4px 0 24px rgba(0,0,0,0.1)",display:"flex",flexDirection:"column",overflowY:"auto"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"16px 20px",borderBottom:`1px solid ${C.gB}`,position:"sticky",top:0,background:C.w,zIndex:1}}>
          <h3 style={{margin:0,fontSize:16,fontWeight:700,color:C.dk,fontFamily:font}}>{title}</h3>
          <button onClick={onClose} style={{background:"none",border:"none",cursor:"pointer"}}><X size={18} color={C.g}/></button>
        </div>
        <div style={{padding:"16px 20px",flex:1}}>{children}</div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════
// 1) DASHBOARD RÉSEAU LPB
// ═══════════════════════════════════════
function DashboardLPB() {
  const [period,setPeriod] = useState("Mois");
  const [selAgence,setSelAgence] = useState(null);
  const totEnc = AGENCES.reduce((s,a)=>s+Object.values(a.enc).reduce((x,y)=>x+y,0),0);
  const totDep = AGENCES.reduce((s,a)=>s+Object.values(a.dep).reduce((x,y)=>x+y,0),0);
  const totCA = AGENCES.reduce((s,a)=>s+a.caMois,0);
  const totStock = AGENCES.reduce((s,a)=>s+a.stockVal,0);
  const avgMargin = (AGENCES.reduce((s,a)=>s+a.margin,0)/AGENCES.length).toFixed(1);
  const totEcart = AGENCES.reduce((s,a)=>s+a.ecartCaisse,0);
  const totAlerts = AGENCES.reduce((s,a)=>s+a.alertes,0);
  const encByType = {
    caisse:{total:AGENCES.reduce((s,a)=>s+a.enc.caisse,0),ops:142,icon:Banknote,color:C.ok},
    orange:{total:AGENCES.reduce((s,a)=>s+a.enc.orange,0),ops:89,icon:Smartphone,color:C.orange},
    mtn:{total:AGENCES.reduce((s,a)=>s+a.enc.mtn,0),ops:67,icon:Smartphone,color:C.mtn},
    bank:{total:AGENCES.reduce((s,a)=>s+a.enc.bank,0),ops:45,icon:Landmark,color:C.bank},
    connect:{total:AGENCES.reduce((s,a)=>s+a.enc.connect,0),ops:18,icon:Wifi,color:C.connect},
  };
  const topProducts = [
    {n:"FOURRURE T47 / 3M",q:342,ca:1026000,ag:"Makèpè"},{n:"RAIL R48 / 3M",q:298,ca:894000,ag:"Makèpè"},{n:"VIS 25 Paquet 1000",q:280,ca:2380000,ag:"Riviera"},{n:"MONTANT M48 / 3M",q:256,ca:896000,ag:"Elig-Effa"},{n:"HYDROL BIDON 5L",q:167,ca:5845000,ag:"Makèpè"},
  ];
  const salesByFamily = [{n:"Cloisons & plafonds",pct:32,ca:18.5},{n:"Peintures techniques",pct:24,ca:14.2},{n:"Étanchéité",pct:18,ca:12.8},{n:"Ossatures",pct:14,ca:8.9},{n:"Enduits",pct:8,ca:5.2},{n:"Accessoires",pct:4,ca:2.1}];

  return (
    <div style={{background:C.bg,minHeight:"100vh",fontFamily:font}}>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet"/>
      {/* BLOC A — Header */}
      <div style={{background:`linear-gradient(135deg,${C.lpb},${C.lpbD})`,padding:"14px 24px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <div style={{display:"flex",alignItems:"center",gap:12}}>
          <div style={{width:38,height:38,borderRadius:9,background:"rgba(255,255,255,0.18)",display:"flex",alignItems:"center",justifyContent:"center"}}><span style={{color:C.w,fontWeight:800,fontSize:13}}>LPB</span></div>
          <div>
            <div style={{color:C.w,fontWeight:700,fontSize:15}}>Les Pros du Bâtiment — Dashboard Réseau</div>
            <div style={{color:"rgba(255,255,255,0.65)",fontSize:11}}>4 agences • 162 réf. actives • Cameroun (Douala, Yaoundé) • MAJ: 18/04/2026 14:32</div>
          </div>
        </div>
        <div style={{display:"flex",gap:5}}>
          {["Exporter","Rapport","Arrêté réseau","Audit réseau"].map(b=>(
            <button key={b} style={{padding:"6px 12px",borderRadius:6,border:"1px solid rgba(255,255,255,0.25)",background:b==="Audit réseau"?C.w:"rgba(255,255,255,0.08)",color:b==="Audit réseau"?C.lpb:C.w,fontSize:10,fontWeight:600,cursor:"pointer"}}>{b}</button>
          ))}
        </div>
      </div>

      <div style={{padding:"16px 24px"}}>
        {/* BLOC B — Filtres */}
        <FilterBar period={period} setPeriod={setPeriod}>
          <Select label="Pays" options={["Cameroun","Côte d'Ivoire"]} w={110}/>
          <Select label="Ville" options={["Douala","Yaoundé"]} w={100}/>
          <Select label="Agence" options={AGENCES.map(a=>a.name)} w={140}/>
          <Select label="Catégorie" options={["Cloisons","Peintures","Étanchéité","Ossatures"]} w={120}/>
          <Select label="Paiement" options={["Cash","Orange","MTN","Banque","Connect"]} w={110}/>
        </FilterBar>

        {/* BLOC C — KPIs */}
        <div style={{display:"grid",gridTemplateColumns:"repeat(8, 1fr)",gap:10,marginBottom:16}}>
          <KPI icon={DollarSign} value={fK(totEnc)} label="CA encaissé" trend={12.4} dark/>
          <KPI icon={Receipt} value={fK(totCA)} label="CA facturé" trend={8.7}/>
          <KPI icon={PieChart} value={avgMargin+"%"} label="Marge brute" trend={1.3} accent={C.ok}/>
          <KPI icon={Warehouse} value={fK(totStock)} label="Stock réseau" accent={C.bank}/>
          <KPI icon={Coins} value={fK(totEnc)} label="Encaissé" accent={C.mint}/>
          <KPI icon={Banknote} value={fK(totDep)} label="Dépenses" accent={C.warn}/>
          <KPI icon={CircleAlert} value={fmt(totEcart)} label="Écart caisse" accent={totEcart===0?C.ok:C.danger}/>
          <KPI icon={AlertTriangle} value={totAlerts} label="Alertes" accent={C.danger}/>
        </div>

        {/* BLOC D — Encaissements par type */}
        <div style={{background:C.w,borderRadius:12,border:`1px solid ${C.gB}`,padding:"14px 18px",marginBottom:16}}>
          <h3 style={{margin:"0 0 10px",fontSize:13,fontWeight:700,color:C.dk}}>Ventilation encaissements par compte</h3>
          <div style={{display:"grid",gridTemplateColumns:"repeat(5, 1fr)",gap:10}}>
            {Object.entries(encByType).map(([k,v])=>(
              <AccountCard key={k} name={k==="caisse"?"Caisse":k==="orange"?"Orange Money":k==="mtn"?"MTN MoMo":k==="bank"?"Compte bancaire":"Connect"} icon={v.icon} color={v.color} amount={v.total} ops={v.ops} pct={Math.round(v.total/totEnc*100)} ecart={0}/>
            ))}
          </div>
        </div>

        <div style={{display:"grid",gridTemplateColumns:"5fr 3fr",gap:14,marginBottom:16}}>
          {/* BLOC E — Comparative agences */}
          <div style={{background:C.w,borderRadius:12,border:`1px solid ${C.gB}`,padding:"14px 18px"}}>
            <h3 style={{margin:"0 0 10px",fontSize:13,fontWeight:700,color:C.dk}}>Analyse comparative agences</h3>
            <div style={{overflowX:"auto"}}>
              <table style={{width:"100%",borderCollapse:"collapse",fontSize:11}}>
                <thead><tr style={{borderBottom:`2px solid ${C.gUL}`}}>
                  {["Agence","Ville","CA","Marge","Cmd","Stock","Encaissé","Dormants","Écart","Alertes",""].map(h=><th key={h} style={{textAlign:"left",padding:"6px 8px",fontSize:9,fontWeight:600,color:C.gL,textTransform:"uppercase",letterSpacing:"0.04em"}}>{h}</th>)}
                </tr></thead>
                <tbody>{AGENCES.sort((a,b)=>b.caMois-a.caMois).map((ag,i)=>(
                  <tr key={ag.id} style={{borderBottom:`1px solid ${C.gUL}`,cursor:"pointer"}} onClick={()=>setSelAgence(ag)}>
                    <td style={{padding:"8px",fontWeight:600,color:C.dk}}><div style={{display:"flex",alignItems:"center",gap:4}}><span style={{width:16,fontSize:9,fontWeight:700,color:i===0?C.lpb:C.gL}}>#{i+1}</span>{ag.name}</div></td>
                    <td style={{padding:"8px",color:C.g}}>{ag.city}</td>
                    <td style={{padding:"8px",fontWeight:700}}>{fK(ag.caMois)}</td>
                    <td style={{padding:"8px",color:ag.margin>28?C.ok:C.warn,fontWeight:600}}>{ag.margin}%</td>
                    <td style={{padding:"8px"}}>{ag.orders}</td>
                    <td style={{padding:"8px"}}>{fK(ag.stockVal)}</td>
                    <td style={{padding:"8px"}}>{fK(Object.values(ag.enc).reduce((s,v)=>s+v,0))}</td>
                    <td style={{padding:"8px",color:ag.dormants>8?C.warn:C.g}}>{ag.dormants}</td>
                    <td style={{padding:"8px",color:ag.ecartCaisse<0?C.danger:C.ok,fontWeight:600}}>{ag.ecartCaisse===0?"OK":fmt(ag.ecartCaisse)}</td>
                    <td style={{padding:"8px"}}><Badge bg={ag.alertes>5?C.dangerL:ag.alertes>3?C.warnL:C.okL} color={ag.alertes>5?C.danger:ag.alertes>3?C.warn:C.ok}>{ag.alertes}</Badge></td>
                    <td style={{padding:"8px"}}><ChevronRight size={12} color={C.gL}/></td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
          </div>

          {/* BLOC F — Alertes actionnables */}
          <div style={{background:C.w,borderRadius:12,border:`1px solid ${C.gB}`,padding:"14px 18px"}}>
            <h3 style={{margin:"0 0 10px",fontSize:13,fontWeight:700,color:C.dk,display:"flex",alignItems:"center",gap:5}}><AlertTriangle size={13} color={C.danger}/>Alertes décisionnelles <Badge bg={C.dangerL} color={C.danger}>{ALERTS_FULL.length}</Badge></h3>
            <div style={{display:"flex",flexDirection:"column",gap:6}}>
              {ALERTS_FULL.map(a=>(
                <div key={a.id} style={{padding:"8px 10px",borderRadius:8,background:a.sev==="critical"?C.dangerL:a.sev==="warning"?C.warnL:C.gUL,borderLeft:`3px solid ${a.sev==="critical"?C.danger:a.sev==="warning"?C.warn:C.koma}`}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:3}}>
                    <div style={{display:"flex",alignItems:"center",gap:5}}><SevBadge sev={a.sev}/><span style={{fontSize:10,color:C.gL}}>{a.agence}</span></div>
                  </div>
                  <div style={{fontSize:11,fontWeight:600,color:C.dk,marginBottom:2}}>{a.sujet}</div>
                  <div style={{fontSize:10,color:C.g,marginBottom:4}}>{a.impact}</div>
                  <button style={{padding:"3px 10px",borderRadius:5,border:`1px solid ${a.sev==="critical"?C.danger:C.koma}30`,background:C.w,color:a.sev==="critical"?C.danger:C.koma,fontSize:10,fontWeight:600,cursor:"pointer"}}>{a.action} →</button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:14,marginBottom:16}}>
          {/* BLOC G1 — Ventes par famille */}
          <div style={{background:C.w,borderRadius:12,border:`1px solid ${C.gB}`,padding:"14px 18px"}}>
            <h3 style={{margin:"0 0 10px",fontSize:12,fontWeight:700,color:C.dk}}>Ventes par famille</h3>
            {salesByFamily.map((f,i)=>(
              <div key={i} style={{display:"flex",alignItems:"center",gap:8,padding:"5px 0"}}>
                <span style={{width:24,fontSize:10,fontWeight:700,color:C.koma}}>{f.pct}%</span>
                <div style={{flex:1,height:5,borderRadius:3,background:C.gUL}}><div style={{width:`${f.pct}%`,height:"100%",borderRadius:3,background:`linear-gradient(90deg,${C.koma},${C.mint})`}}/></div>
                <span style={{fontSize:10,color:C.dk,width:110}}>{f.n}</span>
                <span style={{fontSize:10,fontWeight:600,color:C.g,width:40,textAlign:"right"}}>{f.ca}M</span>
              </div>
            ))}
          </div>
          {/* BLOC G4 — Top produits */}
          <div style={{background:C.w,borderRadius:12,border:`1px solid ${C.gB}`,padding:"14px 18px"}}>
            <h3 style={{margin:"0 0 10px",fontSize:12,fontWeight:700,color:C.dk}}>Top produits réseau</h3>
            {topProducts.map((p,i)=>(
              <div key={i} style={{display:"flex",alignItems:"center",gap:8,padding:"5px 0",borderBottom:`1px solid ${C.gUL}`}}>
                <span style={{width:16,fontSize:10,fontWeight:700,color:i===0?C.lpb:C.gL}}>#{i+1}</span>
                <div style={{flex:1}}><div style={{fontSize:11,fontWeight:600,color:C.dk}}>{p.n}</div><div style={{fontSize:9,color:C.gL}}>{p.q} u. • {p.ag}</div></div>
                <span style={{fontSize:11,fontWeight:700}}>{fK(p.ca)}</span>
              </div>
            ))}
          </div>
          {/* BLOC G3 — Ruptures */}
          <div style={{background:C.w,borderRadius:12,border:`1px solid ${C.gB}`,padding:"14px 18px"}}>
            <h3 style={{margin:"0 0 10px",fontSize:12,fontWeight:700,color:C.dk,display:"flex",alignItems:"center",gap:4}}><AlertTriangle size={12} color={C.danger}/>Ruptures & critiques</h3>
            {STOCK_CRITIQUES.slice(0,5).map((p,i)=>(
              <div key={i} style={{display:"flex",alignItems:"center",gap:6,padding:"5px 0",borderBottom:`1px solid ${C.gUL}`}}>
                <div style={{width:6,height:6,borderRadius:"50%",background:p.stock===0?C.danger:C.warn}}/>
                <div style={{flex:1}}><div style={{fontSize:11,fontWeight:600,color:C.dk}}>{p.produit}</div><div style={{fontSize:9,color:C.gL}}>Impact: {fK(p.impact)} F</div></div>
                <span style={{fontSize:10,fontWeight:700,color:p.stock===0?C.danger:C.warn}}>{p.stock===0?"RUPTURE":`${p.stock} u.`}</span>
              </div>
            ))}
          </div>
        </div>

        {/* BLOC J — Tableau réseau détaillé */}
        <div style={{background:C.w,borderRadius:12,border:`1px solid ${C.gB}`,padding:"14px 18px"}}>
          <h3 style={{margin:"0 0 10px",fontSize:13,fontWeight:700,color:C.dk}}>Synthèse réseau détaillée</h3>
          <div style={{overflowX:"auto"}}>
            <table style={{width:"100%",borderCollapse:"collapse",fontSize:11}}>
              <thead><tr style={{borderBottom:`2px solid ${C.gUL}`}}>
                {["Agence","CA","Caisse","Orange","MTN","Banque","Connect","Dépenses","Marge","Stock","Écart","Alertes"].map(h=>(
                  <th key={h} style={{textAlign:"left",padding:"6px 8px",fontSize:9,fontWeight:600,color:C.gL,textTransform:"uppercase"}}>{h}</th>
                ))}
              </tr></thead>
              <tbody>{AGENCES.map(ag=>(
                <tr key={ag.id} style={{borderBottom:`1px solid ${C.gUL}`}}>
                  <td style={{padding:"8px",fontWeight:600,color:C.dk}}>{ag.name}</td>
                  <td style={{padding:"8px",fontWeight:700}}>{fK(ag.caMois)}</td>
                  <td style={{padding:"8px"}}>{fK(ag.enc.caisse)}</td>
                  <td style={{padding:"8px"}}>{fK(ag.enc.orange)}</td>
                  <td style={{padding:"8px"}}>{fK(ag.enc.mtn)}</td>
                  <td style={{padding:"8px"}}>{fK(ag.enc.bank)}</td>
                  <td style={{padding:"8px"}}>{fK(ag.enc.connect)}</td>
                  <td style={{padding:"8px",color:C.warn}}>{fK(Object.values(ag.dep).reduce((s,v)=>s+v,0))}</td>
                  <td style={{padding:"8px",fontWeight:600,color:ag.margin>28?C.ok:C.warn}}>{ag.margin}%</td>
                  <td style={{padding:"8px"}}>{fK(ag.stockVal)}</td>
                  <td style={{padding:"8px",fontWeight:600,color:ag.ecartCaisse<0?C.danger:C.ok}}>{ag.ecartCaisse===0?"OK":fmt(ag.ecartCaisse)}</td>
                  <td style={{padding:"8px"}}><Badge bg={ag.alertes>5?C.dangerL:C.warnL} color={ag.alertes>5?C.danger:C.warn}>{ag.alertes}</Badge></td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════
// 2) COCKPIT AGENCE LPB
// ═══════════════════════════════════════
function CockpitAgence() {
  const [period,setPeriod] = useState("Jour");
  const [tab,setTab] = useState("synthese");
  const [drawerOpen,setDrawerOpen] = useState(null);
  const ag = AGENCES[0]; // Makèpè
  const totalEnc = Object.values(ag.enc).reduce((s,v)=>s+v,0);
  const totalDep = Object.values(ag.dep).reduce((s,v)=>s+v,0);

  // Arrêté data
  const billets = [{val:10000,qty:8},{val:5000,qty:12},{val:2000,qty:15},{val:1000,qty:22},{val:500,qty:18}];
  const pieces = [{val:500,qty:6},{val:100,qty:14},{val:50,qty:8},{val:25,qty:4},{val:10,qty:10},{val:5,qty:8},{val:2,qty:5},{val:1,qty:3}];
  const totalBillets = billets.reduce((s,b)=>s+b.val*b.qty,0);
  const totalPieces = pieces.reduce((s,p)=>s+p.val*p.qty,0);

  const tabs = [
    {id:"synthese",l:"Synthèse",i:LayoutDashboard},
    {id:"operations",l:"Opérations",i:Receipt},
    {id:"encaissements",l:"Encaissements",i:Coins},
    {id:"depenses",l:"Dépenses",i:Banknote},
    {id:"stock",l:"Stock",i:Package},
    {id:"caisse",l:"Caisse / Arrêté",i:Wallet},
  ];

  return (
    <div style={{background:C.bg,minHeight:"100vh",fontFamily:font}}>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet"/>
      {/* BLOC A — Header */}
      <div style={{background:C.w,borderBottom:`1px solid ${C.gB}`,padding:"12px 24px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <div style={{display:"flex",alignItems:"center",gap:12}}>
          <div style={{width:36,height:36,borderRadius:9,background:`${C.lpb}12`,display:"flex",alignItems:"center",justifyContent:"center"}}><span style={{color:C.lpb,fontWeight:800,fontSize:11}}>LPB</span></div>
          <div>
            <div style={{display:"flex",alignItems:"center",gap:8}}><span style={{fontSize:16,fontWeight:700,color:C.dk}}>{ag.name}</span><div style={{width:8,height:8,borderRadius:"50%",background:C.ok}}/><span style={{fontSize:11,color:C.ok,fontWeight:500}}>Ouverte</span></div>
            <div style={{fontSize:11,color:C.gL}}>{ag.city} • {ag.stockRefs} réf. • MAJ: 14:32</div>
          </div>
        </div>
        <div style={{display:"flex",gap:5}}>
          {[
            {l:"Actualiser",i:RefreshCw,action:null},
            {l:"Réception stock",i:PackageOpen,action:"reception"},
            {l:"Nouveau transfert",i:ArrowLeftRight,action:"transfert"},
            {l:"Nouvelle dépense",i:Banknote,action:"depense"},
            {l:"Arrêt journalier",i:FileCheck,action:"arrete",primary:true},
          ].map(b=>(
            <button key={b.l} onClick={()=>b.action&&setDrawerOpen(b.action)} style={{padding:"6px 12px",borderRadius:6,border:b.primary?"none":`1px solid ${C.gB}`,background:b.primary?C.lpb:C.w,color:b.primary?C.w:C.g,fontSize:10,fontWeight:600,cursor:"pointer",display:"flex",alignItems:"center",gap:4}}>
              <b.i size={11}/>{b.l}
            </button>
          ))}
        </div>
      </div>

      <div style={{padding:"16px 24px"}}>
        {/* Period + Tabs */}
        <FilterBar period={period} setPeriod={setPeriod}/>
        <div style={{display:"flex",gap:2,marginBottom:14}}>
          {tabs.map(t=>(
            <button key={t.id} onClick={()=>setTab(t.id)} style={{display:"flex",alignItems:"center",gap:5,padding:"7px 14px",borderRadius:"8px 8px 0 0",border:`1px solid ${tab===t.id?C.gB:"transparent"}`,borderBottom:tab===t.id?"2px solid "+C.koma:"2px solid transparent",background:tab===t.id?C.w:"transparent",fontSize:11,fontWeight:tab===t.id?600:400,color:tab===t.id?C.dk:C.g,cursor:"pointer"}}>
              <t.i size={13}/>{t.l}
            </button>
          ))}
        </div>

        {/* SYNTHESE TAB */}
        {tab==="synthese"&&<>
          {/* BLOC B — KPIs */}
          <div style={{display:"grid",gridTemplateColumns:"repeat(8, 1fr)",gap:10,marginBottom:16}}>
            <KPI icon={DollarSign} value={fK(ag.caJ)} label="CA du jour" trend={ag.trend} dark/>
            <KPI icon={Coins} value={fK(totalEnc)} label="Encaissements"/>
            <KPI icon={ShoppingBag} value={ag.orders} label="Commandes"/>
            <KPI icon={Package} value={fmt(ag.stockRefs)} label="Réf. stock"/>
            <KPI icon={AlertTriangle} value={ag.alertes} label="Alertes stock" accent={C.danger}/>
            <KPI icon={Store} value="4" label="Retraits prévus"/>
            <KPI icon={Banknote} value={fK(totalDep)} label="Dépenses" accent={C.warn}/>
            <KPI icon={CircleAlert} value={fmt(ag.ecartCaisse)} label="Écart caisse" accent={ag.ecartCaisse===0?C.ok:C.danger}/>
          </div>

          {/* BLOC C — Encaissements */}
          <div style={{background:C.w,borderRadius:12,border:`1px solid ${C.gB}`,padding:"14px 18px",marginBottom:16}}>
            <h3 style={{margin:"0 0 10px",fontSize:12,fontWeight:700,color:C.dk}}>Encaissements par compte</h3>
            <div style={{display:"grid",gridTemplateColumns:"repeat(5, 1fr)",gap:10}}>
              <AccountCard name="Caisse" icon={Banknote} color={C.ok} amount={ag.enc.caisse} ops={32} pct={Math.round(ag.enc.caisse/totalEnc*100)} ecart={0}/>
              <AccountCard name="Orange Money" icon={Smartphone} color={C.orange} amount={ag.enc.orange} ops={18} pct={Math.round(ag.enc.orange/totalEnc*100)} ecart={0}/>
              <AccountCard name="MTN MoMo" icon={Smartphone} color={C.mtn} amount={ag.enc.mtn} ops={14} pct={Math.round(ag.enc.mtn/totalEnc*100)} ecart={0}/>
              <AccountCard name="Compte bancaire" icon={Landmark} color={C.bank} amount={ag.enc.bank} ops={9} pct={Math.round(ag.enc.bank/totalEnc*100)} ecart={0}/>
              <AccountCard name="Connect" icon={Wifi} color={C.connect} amount={ag.enc.connect} ops={4} pct={Math.round(ag.enc.connect/totalEnc*100)} ecart={0}/>
            </div>
          </div>

          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:14}}>
            {/* Commandes */}
            <div style={{background:C.w,borderRadius:12,border:`1px solid ${C.gB}`,padding:"14px 16px"}}>
              <h3 style={{margin:"0 0 8px",fontSize:12,fontWeight:700,color:C.dk,display:"flex",alignItems:"center",gap:4}}><ClipboardList size={13} color={C.koma}/>À préparer <Badge bg={C.warnL} color={C.warn}>4</Badge></h3>
              {[{ref:"CMD-0418",cl:"Ets BATIMEX",n:8,t:485000,h:"10:23"},{ref:"CMD-0417",cl:"M. Kamga",n:3,t:126500,h:"09:45"},{ref:"CMD-0416",cl:"SCI Horizon",n:5,t:342000,h:"09:12"},{ref:"CMD-0415",cl:"Artisan Nkolo",n:2,t:67000,h:"08:50"}].map((c,i)=>(
                <div key={i} style={{padding:"7px 9px",borderRadius:7,background:i===0?C.warnL:C.gUL,marginBottom:5}}>
                  <div style={{display:"flex",justifyContent:"space-between"}}><span style={{fontSize:10,fontWeight:600,color:C.komaDk}}>{c.ref}</span><span style={{fontSize:9,color:C.gL}}>{c.h}</span></div>
                  <div style={{fontSize:11,color:C.dk}}>{c.cl} • {c.n} art. • <b>{fmt(c.t)} F</b></div>
                </div>
              ))}
            </div>
            {/* Stocks critiques */}
            <div style={{background:C.w,borderRadius:12,border:`1px solid ${C.gB}`,padding:"14px 16px"}}>
              <h3 style={{margin:"0 0 8px",fontSize:12,fontWeight:700,color:C.dk,display:"flex",alignItems:"center",gap:4}}><AlertTriangle size={13} color={C.danger}/>Stocks critiques</h3>
              {STOCK_CRITIQUES.slice(0,5).map((p,i)=>(
                <div key={i} style={{padding:"5px 8px",borderRadius:6,background:p.stock===0?C.dangerL:C.warnL,marginBottom:4,borderLeft:`3px solid ${p.stock===0?C.danger:C.warn}`}}>
                  <div style={{display:"flex",justifyContent:"space-between"}}><span style={{fontSize:10,fontWeight:600,color:C.dk}}>{p.produit}</span><span style={{fontSize:10,fontWeight:700,color:p.stock===0?C.danger:C.warn}}>{p.stock===0?"RUPTURE":`${p.stock}`}</span></div>
                  <div style={{fontSize:9,color:C.gL}}>Seuil: {p.seuil} • Impact: {fK(p.impact)} F</div>
                </div>
              ))}
            </div>
            {/* Dépenses */}
            <div style={{background:C.w,borderRadius:12,border:`1px solid ${C.gB}`,padding:"14px 16px"}}>
              <h3 style={{margin:"0 0 8px",fontSize:12,fontWeight:700,color:C.dk,display:"flex",alignItems:"center",gap:4}}><Banknote size={13} color={C.warn}/>Dépenses du jour <span style={{marginLeft:"auto",fontSize:12,fontWeight:700,color:C.warn}}>{fmt(totalDep)} F</span></h3>
              {Object.entries(ag.dep).filter(([,v])=>v>0).map(([k,v],i)=>(
                <div key={i} style={{display:"flex",justifyContent:"space-between",padding:"5px 0",borderBottom:`1px solid ${C.gUL}`,fontSize:11}}>
                  <span style={{color:C.g,textTransform:"capitalize"}}>{k.replace(/([A-Z])/g,' $1')}</span>
                  <span style={{fontWeight:600,color:C.dk}}>{fmt(v)} F</span>
                </div>
              ))}
            </div>
          </div>
        </>}

        {/* OPERATIONS TAB */}
        {tab==="operations"&&(
          <div style={{background:C.w,borderRadius:12,border:`1px solid ${C.gB}`,padding:"14px 18px"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
              <h3 style={{margin:0,fontSize:13,fontWeight:700,color:C.dk}}>Journal des opérations</h3>
              <div style={{display:"flex",gap:4}}>
                <Select label="Type" options={["Vente","Dépense","Remboursement","Remise"]} w={100}/>
                <Select label="Paiement" options={["Cash","Orange","MTN","Virement"]} w={100}/>
              </div>
            </div>
            <table style={{width:"100%",borderCollapse:"collapse",fontSize:11}}>
              <thead><tr style={{borderBottom:`2px solid ${C.gUL}`}}>
                {["Date","Heure","Description","Nature","Type","Montant","Mode","Canal","Réf.","Produit","Qté"].map(h=>(
                  <th key={h} style={{textAlign:"left",padding:"5px 6px",fontSize:9,fontWeight:600,color:C.gL,textTransform:"uppercase"}}>{h}</th>
                ))}
              </tr></thead>
              <tbody>{OPERATIONS.map((op,i)=>(
                <tr key={i} style={{borderBottom:`1px solid ${C.gUL}`,background:op.type==="Dépense"?C.warnL+"40":"transparent"}}>
                  <td style={{padding:"7px 6px",color:C.gL}}>{op.date}</td>
                  <td style={{padding:"7px 6px",color:C.g}}>{op.heure}</td>
                  <td style={{padding:"7px 6px",color:C.dk,fontWeight:500,maxWidth:180,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{op.desc}</td>
                  <td style={{padding:"7px 6px"}}><Badge bg={op.nature==="Vente"?C.okL:op.nature==="Remise"?C.warnL:C.dangerL} color={op.nature==="Vente"?C.ok:op.nature==="Remise"?C.warn:C.danger}>{op.nature}</Badge></td>
                  <td style={{padding:"7px 6px",color:op.type==="Recette"?C.ok:C.danger,fontWeight:600}}>{op.type}</td>
                  <td style={{padding:"7px 6px",fontWeight:700,color:op.type==="Recette"?C.ok:C.danger}}>{op.type==="Dépense"?"-":""}{fmt(op.montant)}</td>
                  <td style={{padding:"7px 6px",color:C.g}}>{op.mode}</td>
                  <td style={{padding:"7px 6px",color:C.g}}>{op.canal}</td>
                  <td style={{padding:"7px 6px",color:C.koma,fontSize:10}}>{op.ref}</td>
                  <td style={{padding:"7px 6px",color:C.dk,fontSize:10,maxWidth:140,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{op.produit||"—"}</td>
                  <td style={{padding:"7px 6px"}}>{op.qty||"—"}</td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        )}

        {/* ENCAISSEMENTS TAB */}
        {tab==="encaissements"&&(
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
            <div style={{background:C.w,borderRadius:12,border:`1px solid ${C.gB}`,padding:"14px 18px"}}>
              <h3 style={{margin:"0 0 10px",fontSize:13,fontWeight:700,color:C.dk}}>Détail encaissements par compte</h3>
              {[
                {name:"Caisse",icon:Banknote,color:C.ok,...CAISSE_J2.caisse},
                {name:"Orange Money",icon:Smartphone,color:C.orange,...CAISSE_J2.orange},
                {name:"MTN MoMo",icon:Smartphone,color:C.mtn,...CAISSE_J2.mtn},
                {name:"Compte entreprise",icon:Landmark,color:C.bank,...CAISSE_J2.bank},
              ].map((c,i)=>(
                <div key={i} style={{padding:"10px 12px",borderRadius:8,background:C.gUL,marginBottom:8}}>
                  <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:6}}>
                    <div style={{width:22,height:22,borderRadius:5,background:`${c.color}12`,display:"flex",alignItems:"center",justifyContent:"center"}}><c.icon size={11} color={c.color}/></div>
                    <span style={{fontSize:12,fontWeight:600,color:C.dk}}>{c.name}</span>
                  </div>
                  <div style={{display:"grid",gridTemplateColumns:"repeat(4, 1fr)",gap:6,fontSize:10}}>
                    <div><span style={{color:C.gL}}>Ouverture</span><div style={{fontWeight:600}}>{fmt(c.ouv)}</div></div>
                    <div><span style={{color:C.gL}}>Recettes</span><div style={{fontWeight:600,color:C.ok}}>+{fmt(c.recettes)}</div></div>
                    <div><span style={{color:C.gL}}>Dépenses</span><div style={{fontWeight:600,color:c.depenses>0?C.danger:C.g}}>{c.depenses>0?"-":""}{ fmt(c.depenses)}</div></div>
                    <div><span style={{color:C.gL}}>Théorique</span><div style={{fontWeight:700}}>{fmt(c.theo)}</div></div>
                  </div>
                  <div style={{display:"flex",justifyContent:"space-between",marginTop:6,fontSize:10}}>
                    <span>Physique: <b>{fmt(c.phys)}</b></span>
                    <span style={{fontWeight:600,color:c.ecart===0?C.ok:C.danger}}>Écart: {c.ecart===0?"OK":fmt(c.ecart)}</span>
                  </div>
                </div>
              ))}
            </div>
            <div style={{background:C.w,borderRadius:12,border:`1px solid ${C.gB}`,padding:"14px 18px"}}>
              <h3 style={{margin:"0 0 10px",fontSize:13,fontWeight:700,color:C.dk}}>Synthèse consolidée</h3>
              <div style={{background:C.okL,borderRadius:10,padding:14,textAlign:"center",marginBottom:12}}>
                <div style={{fontSize:22,fontWeight:800,color:C.ok}}>{fmt(CAISSE_J2.caisse.recettes+CAISSE_J2.orange.recettes+CAISSE_J2.mtn.recettes)} F</div>
                <div style={{fontSize:11,color:C.ok}}>Total recettes du jour</div>
              </div>
              <div style={{background:C.dangerL,borderRadius:10,padding:14,textAlign:"center",marginBottom:12}}>
                <div style={{fontSize:18,fontWeight:700,color:C.danger}}>{fmt(CAISSE_J2.caisse.depenses)} F</div>
                <div style={{fontSize:11,color:C.danger}}>Total dépenses du jour</div>
              </div>
              <div style={{background:C.gUL,borderRadius:10,padding:14,textAlign:"center"}}>
                <div style={{fontSize:22,fontWeight:800,color:C.dk}}>{fmt(CAISSE_J2.caisse.theo+CAISSE_J2.orange.theo+CAISSE_J2.mtn.theo)} F</div>
                <div style={{fontSize:11,color:C.g}}>Théorique total tous comptes</div>
              </div>
            </div>
          </div>
        )}

        {/* STOCK TAB */}
        {tab==="stock"&&(
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
            <div style={{background:C.w,borderRadius:12,border:`1px solid ${C.gB}`,padding:"14px 18px"}}>
              <h3 style={{margin:"0 0 10px",fontSize:13,fontWeight:700,color:C.dk}}>Produits critiques & ruptures</h3>
              {STOCK_CRITIQUES.map((p,i)=>(
                <div key={i} style={{padding:"6px 8px",borderRadius:6,background:p.stock===0?C.dangerL:C.warnL,marginBottom:5,borderLeft:`3px solid ${p.stock===0?C.danger:C.warn}`}}>
                  <div style={{display:"flex",justifyContent:"space-between"}}><span style={{fontSize:11,fontWeight:600,color:C.dk}}>{p.produit}</span><span style={{fontSize:10,fontWeight:700,color:p.stock===0?C.danger:C.warn}}>{p.stock===0?"RUPTURE":`${p.stock} u.`}</span></div>
                  <div style={{fontSize:9,color:C.gL}}>Seuil: {p.seuil} • Prix: {fmt(p.prix)} F • Impact/mois: {fK(p.impact)} F</div>
                </div>
              ))}
            </div>
            <div style={{background:C.w,borderRadius:12,border:`1px solid ${C.gB}`,padding:"14px 18px"}}>
              <h3 style={{margin:"0 0 10px",fontSize:13,fontWeight:700,color:C.dk}}>Mouvements du jour</h3>
              {[{type:"Appro",produit:"BANDE D'ARASE 0.25*50M",qty:200,h:"08:00"},{type:"Vente",produit:"BANDE D'ARASE 0.25*50M",qty:-3,h:"08:20"},{type:"Vente",produit:"ENDUIT DEGRO RENOVATION",qty:-4,h:"11:25"},{type:"Vente",produit:"LISOMAT STOP GOTERAS ROUGE",qty:-1,h:"12:05"}].map((m,i)=>(
                <div key={i} style={{display:"flex",alignItems:"center",gap:8,padding:"6px 0",borderBottom:`1px solid ${C.gUL}`}}>
                  <span style={{fontSize:9,color:C.gL,width:32}}>{m.h}</span>
                  <Badge bg={m.type==="Appro"?C.okL:C.warnL} color={m.type==="Appro"?C.ok:C.warn} s="sm">{m.type}</Badge>
                  <span style={{flex:1,fontSize:11,color:C.dk}}>{m.produit}</span>
                  <span style={{fontSize:11,fontWeight:700,color:m.qty>0?C.ok:C.warn}}>{m.qty>0?"+":""}{m.qty}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CAISSE / ARRÊTÉ TAB */}
        {tab==="caisse"&&(
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
            {/* Comptage billets */}
            <div style={{background:C.w,borderRadius:12,border:`1px solid ${C.gB}`,padding:"14px 18px"}}>
              <h3 style={{margin:"0 0 10px",fontSize:13,fontWeight:700,color:C.dk,display:"flex",alignItems:"center",gap:5}}><Wallet size={13} color={C.lpb}/>Comptage physique caisse</h3>
              <div style={{marginBottom:12}}>
                <div style={{fontSize:11,fontWeight:600,color:C.g,marginBottom:6}}>Billets</div>
                {billets.map((b,i)=>(
                  <div key={i} style={{display:"flex",alignItems:"center",gap:8,padding:"4px 0",borderBottom:`1px solid ${C.gUL}`}}>
                    <span style={{width:60,fontSize:11,fontWeight:600,color:C.dk}}>{fmt(b.val)} F</span>
                    <span style={{fontSize:10,color:C.gL}}>×</span>
                    <input type="number" defaultValue={b.qty} style={{width:50,padding:"3px 6px",borderRadius:4,border:`1px solid ${C.gB}`,fontSize:11,textAlign:"center",fontFamily:font}}/>
                    <span style={{fontSize:11,fontWeight:600,color:C.dk,marginLeft:"auto"}}>{fmt(b.val*b.qty)} F</span>
                  </div>
                ))}
              </div>
              <div>
                <div style={{fontSize:11,fontWeight:600,color:C.g,marginBottom:6}}>Pièces</div>
                <div style={{display:"grid",gridTemplateColumns:"repeat(2, 1fr)",gap:4}}>
                  {pieces.map((p,i)=>(
                    <div key={i} style={{display:"flex",alignItems:"center",gap:4,fontSize:10}}>
                      <span style={{width:30,fontWeight:600}}>{p.val} F</span>
                      <span style={{color:C.gL}}>×</span>
                      <input type="number" defaultValue={p.qty} style={{width:36,padding:"2px 4px",borderRadius:3,border:`1px solid ${C.gB}`,fontSize:10,textAlign:"center",fontFamily:font}}/>
                      <span style={{fontWeight:600,marginLeft:"auto"}}>{fmt(p.val*p.qty)}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{marginTop:12,padding:10,borderRadius:8,background:C.gUL}}>
                <div style={{display:"flex",justifyContent:"space-between",fontSize:12}}><span style={{fontWeight:600}}>Total billets</span><span style={{fontWeight:700}}>{fmt(totalBillets)} F</span></div>
                <div style={{display:"flex",justifyContent:"space-between",fontSize:12}}><span style={{fontWeight:600}}>Total pièces</span><span style={{fontWeight:700}}>{fmt(totalPieces)} F</span></div>
                <div style={{display:"flex",justifyContent:"space-between",fontSize:14,fontWeight:800,marginTop:4,paddingTop:4,borderTop:`1px solid ${C.gB}`}}><span>TOTAL CASH</span><span>{fmt(totalBillets+totalPieces)} F</span></div>
              </div>
            </div>

            {/* Résultat arrêté */}
            <div style={{background:C.w,borderRadius:12,border:`1px solid ${C.gB}`,padding:"14px 18px"}}>
              <h3 style={{margin:"0 0 10px",fontSize:13,fontWeight:700,color:C.dk}}>Résultat arrêté journalier</h3>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:12}}>
                <div style={{background:C.gUL,borderRadius:8,padding:10,textAlign:"center"}}>
                  <div style={{fontSize:10,color:C.gL}}>Recettes jour</div>
                  <div style={{fontSize:16,fontWeight:700,color:C.ok}}>327 000 F</div>
                </div>
                <div style={{background:C.gUL,borderRadius:8,padding:10,textAlign:"center"}}>
                  <div style={{fontSize:10,color:C.gL}}>Dépenses jour</div>
                  <div style={{fontSize:16,fontWeight:700,color:C.warn}}>27 000 F</div>
                </div>
              </div>
              <div style={{background:C.komaLt,borderRadius:8,padding:12,textAlign:"center",marginBottom:12}}>
                <div style={{fontSize:10,color:C.komaDk}}>Net théorique</div>
                <div style={{fontSize:22,fontWeight:800,color:C.komaDk}}>300 000 F</div>
              </div>
              <h4 style={{margin:"0 0 8px",fontSize:12,fontWeight:700,color:C.dk}}>Rapprochement par canal</h4>
              {[
                {n:"Cash",theo:143000,phys:143000},{n:"Orange Money",theo:80000,phys:80000},{n:"MTN MoMo",theo:77000,phys:77000},{n:"Compte entreprise",theo:0,phys:0},
              ].map((c,i)=>(
                <div key={i} style={{display:"grid",gridTemplateColumns:"80px 1fr 1fr 1fr",gap:4,padding:"5px 0",borderBottom:`1px solid ${C.gUL}`,fontSize:11,alignItems:"center"}}>
                  <span style={{fontWeight:600,color:C.dk}}>{c.n}</span>
                  <span style={{color:C.gL}}>Théo: {fmt(c.theo)}</span>
                  <span style={{color:C.g}}>Phys: {fmt(c.phys)}</span>
                  <span style={{fontWeight:600,color:c.theo-c.phys===0?C.ok:C.danger}}>Écart: {c.theo-c.phys===0?"OK":fmt(c.phys-c.theo)}</span>
                </div>
              ))}
              <div style={{marginTop:12}}>
                <div style={{fontSize:11,color:C.g,marginBottom:4}}>Observations</div>
                <textarea placeholder="Observations, incidents, remarques..." style={{width:"100%",padding:8,borderRadius:6,border:`1px solid ${C.gB}`,fontSize:11,fontFamily:font,minHeight:60,resize:"vertical"}}/>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginTop:10}}>
                <div><div style={{fontSize:10,color:C.gL}}>Caissier(e)</div><input placeholder="Nom" style={{width:"100%",padding:"5px 8px",borderRadius:4,border:`1px solid ${C.gB}`,fontSize:11,fontFamily:font}}/></div>
                <div><div style={{fontSize:10,color:C.gL}}>Chef d'agence</div><input placeholder="Nom" style={{width:"100%",padding:"5px 8px",borderRadius:4,border:`1px solid ${C.gB}`,fontSize:11,fontFamily:font}}/></div>
              </div>
              <div style={{display:"flex",gap:8,marginTop:12}}>
                <button style={{flex:1,padding:10,borderRadius:8,border:"none",background:C.ok,color:C.w,fontSize:12,fontWeight:700,cursor:"pointer"}}>✓ Valider & clôturer</button>
                <button style={{padding:"10px 14px",borderRadius:8,border:`1px solid ${C.gB}`,background:C.w,color:C.g,fontSize:11,cursor:"pointer",display:"flex",alignItems:"center",gap:4}}><Printer size={12}/>Imprimer</button>
              </div>
            </div>
          </div>
        )}

        {/* DEPENSES TAB */}
        {tab==="depenses"&&(
          <div style={{background:C.w,borderRadius:12,border:`1px solid ${C.gB}`,padding:"14px 18px"}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:10}}>
              <h3 style={{margin:0,fontSize:13,fontWeight:700,color:C.dk}}>Dépenses de l'agence</h3>
              <button onClick={()=>setDrawerOpen("depense")} style={{padding:"5px 12px",borderRadius:6,border:"none",background:C.koma,color:C.w,fontSize:10,fontWeight:600,cursor:"pointer"}}>+ Nouvelle dépense</button>
            </div>
            <table style={{width:"100%",borderCollapse:"collapse",fontSize:11}}>
              <thead><tr style={{borderBottom:`2px solid ${C.gUL}`}}>
                {["Date","Heure","Motif","Type","Montant","Mode","Validation"].map(h=><th key={h} style={{textAlign:"left",padding:"5px 6px",fontSize:9,fontWeight:600,color:C.gL,textTransform:"uppercase"}}>{h}</th>)}
              </tr></thead>
              <tbody>
                {[
                  {date:"02/04",h:"10:00",motif:"Remise client M. NANFACK",type:"Remise",m:20000,mode:"Cash",valid:"Validé"},
                  {date:"02/04",h:"17:00",motif:"Transport livraison chantier",type:"Transport",m:7000,mode:"Cash",valid:"Validé"},
                  {date:"03/04",h:"15:05",motif:"Remboursement Client",type:"Remboursement",m:20000,mode:"Virement",valid:"Validé"},
                ].map((d,i)=>(
                  <tr key={i} style={{borderBottom:`1px solid ${C.gUL}`}}>
                    <td style={{padding:"7px 6px"}}>{d.date}</td>
                    <td style={{padding:"7px 6px",color:C.g}}>{d.h}</td>
                    <td style={{padding:"7px 6px",color:C.dk}}>{d.motif}</td>
                    <td style={{padding:"7px 6px"}}><Badge bg={C.warnL} color={C.warn}>{d.type}</Badge></td>
                    <td style={{padding:"7px 6px",fontWeight:700,color:C.danger}}>-{fmt(d.m)} F</td>
                    <td style={{padding:"7px 6px",color:C.g}}>{d.mode}</td>
                    <td style={{padding:"7px 6px"}}><Badge bg={C.okL} color={C.ok}>{d.valid}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* DRAWERS */}
      <Drawer open={drawerOpen==="arrete"} onClose={()=>setDrawerOpen(null)} title="Arrêt journalier" width={520}>
        <div style={{fontSize:12,color:C.g,marginBottom:12}}>Procédez au comptage physique, vérifiez les écarts et clôturez la journée.</div>
        <div style={{background:C.komaLt,borderRadius:8,padding:12,marginBottom:12,textAlign:"center"}}>
          <div style={{fontSize:10,color:C.komaDk}}>Ce formulaire est identique à l'onglet Caisse/Arrêté. Cliquez sur l'onglet pour un accès complet.</div>
        </div>
        <button onClick={()=>{setDrawerOpen(null);setTab("caisse");}} style={{width:"100%",padding:10,borderRadius:8,border:"none",background:C.koma,color:C.w,fontSize:12,fontWeight:600,cursor:"pointer"}}>Ouvrir l'onglet Caisse / Arrêté →</button>
      </Drawer>
      <Drawer open={drawerOpen==="depense"} onClose={()=>setDrawerOpen(null)} title="Nouvelle dépense">
        <div style={{display:"flex",flexDirection:"column",gap:10}}>
          <div><div style={{fontSize:10,color:C.gL,marginBottom:3}}>Motif</div><input style={{width:"100%",padding:"7px 10px",borderRadius:6,border:`1px solid ${C.gB}`,fontSize:12,fontFamily:font}} placeholder="Ex: Transport livraison chantier"/></div>
          <div><div style={{fontSize:10,color:C.gL,marginBottom:3}}>Montant (FCFA)</div><input type="number" style={{width:"100%",padding:"7px 10px",borderRadius:6,border:`1px solid ${C.gB}`,fontSize:12,fontFamily:font}} placeholder="0"/></div>
          <div><div style={{fontSize:10,color:C.gL,marginBottom:3}}>Type</div><select style={{width:"100%",padding:"7px 10px",borderRadius:6,border:`1px solid ${C.gB}`,fontSize:12,fontFamily:font}}><option>Commission</option><option>Transport</option><option>Petite caisse</option><option>Remboursement</option><option>Achat interne</option></select></div>
          <div><div style={{fontSize:10,color:C.gL,marginBottom:3}}>Mode de paiement</div><select style={{width:"100%",padding:"7px 10px",borderRadius:6,border:`1px solid ${C.gB}`,fontSize:12,fontFamily:font}}><option>Cash</option><option>Orange Money</option><option>MTN</option><option>Virement</option></select></div>
          <div><div style={{fontSize:10,color:C.gL,marginBottom:3}}>Justificatif</div><input type="file" style={{fontSize:11}}/></div>
          <button style={{padding:10,borderRadius:8,border:"none",background:C.koma,color:C.w,fontSize:12,fontWeight:700,cursor:"pointer",marginTop:6}}>Enregistrer la dépense</button>
        </div>
      </Drawer>
      <Drawer open={drawerOpen==="reception"} onClose={()=>setDrawerOpen(null)} title="Réception stock">
        <div style={{display:"flex",flexDirection:"column",gap:10}}>
          <div><div style={{fontSize:10,color:C.gL,marginBottom:3}}>Produit</div><select style={{width:"100%",padding:"7px 10px",borderRadius:6,border:`1px solid ${C.gB}`,fontSize:12,fontFamily:font}}><option>BANDE D'ARASE RLX 0.25*50M</option><option>HYDROL BIDON 5L</option><option>DELTAFIX BIDON 5L</option></select></div>
          <div><div style={{fontSize:10,color:C.gL,marginBottom:3}}>Quantité reçue</div><input type="number" style={{width:"100%",padding:"7px 10px",borderRadius:6,border:`1px solid ${C.gB}`,fontSize:12,fontFamily:font}} placeholder="0"/></div>
          <div><div style={{fontSize:10,color:C.gL,marginBottom:3}}>Fournisseur</div><input style={{width:"100%",padding:"7px 10px",borderRadius:6,border:`1px solid ${C.gB}`,fontSize:12,fontFamily:font}} placeholder="Nom fournisseur"/></div>
          <div><div style={{fontSize:10,color:C.gL,marginBottom:3}}>Observation</div><textarea style={{width:"100%",padding:"7px 10px",borderRadius:6,border:`1px solid ${C.gB}`,fontSize:12,fontFamily:font,minHeight:50}} placeholder="Notes..."/></div>
          <button style={{padding:10,borderRadius:8,border:"none",background:C.ok,color:C.w,fontSize:12,fontWeight:700,cursor:"pointer"}}>Valider la réception</button>
        </div>
      </Drawer>
      <Drawer open={drawerOpen==="transfert"} onClose={()=>setDrawerOpen(null)} title="Nouveau transfert inter-agences">
        <div style={{display:"flex",flexDirection:"column",gap:10}}>
          <div><div style={{fontSize:10,color:C.gL,marginBottom:3}}>Produit</div><select style={{width:"100%",padding:"7px 10px",borderRadius:6,border:`1px solid ${C.gB}`,fontSize:12,fontFamily:font}}><option>HYDROGRUND BIDON 10L</option><option>DELTAFIX BIDON 5L</option></select></div>
          <div><div style={{fontSize:10,color:C.gL,marginBottom:3}}>Quantité</div><input type="number" style={{width:"100%",padding:"7px 10px",borderRadius:6,border:`1px solid ${C.gB}`,fontSize:12,fontFamily:font}} placeholder="0"/></div>
          <div><div style={{fontSize:10,color:C.gL,marginBottom:3}}>Agence destinataire</div><select style={{width:"100%",padding:"7px 10px",borderRadius:6,border:`1px solid ${C.gB}`,fontSize:12,fontFamily:font}}><option>LPB Elig-Edzoa</option><option>LPB Elig-Effa</option><option>LPB Riviera CIAD</option></select></div>
          <div><div style={{fontSize:10,color:C.gL,marginBottom:3}}>Motif</div><input style={{width:"100%",padding:"7px 10px",borderRadius:6,border:`1px solid ${C.gB}`,fontSize:12,fontFamily:font}} placeholder="Rééquilibrage stock..."/></div>
          <button style={{padding:10,borderRadius:8,border:"none",background:C.mint,color:C.w,fontSize:12,fontWeight:700,cursor:"pointer"}}>Initier le transfert</button>
        </div>
      </Drawer>
    </div>
  );
}

// ═══════════════════════════════════════
// 3) PANIER / PAIEMENT CHANTIER
// ═══════════════════════════════════════
function PanierPaiement() {
  const [mode,setMode] = useState("livraison");
  const [paiement,setPaiement] = useState(null);
  const [reglement,setReglement] = useState("total");
  const sub = CART_ITEMS.reduce((s,i)=>s+i.pricePro*i.qty,0);
  const livraison = mode==="livraison"?25000:0;
  const remisePro = Math.round(sub*0.05);

  return (
    <div style={{background:C.bg,minHeight:"100vh",fontFamily:font}}>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet"/>
      <div style={{background:C.w,borderBottom:`1px solid ${C.gB}`,padding:"12px 24px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <div><h1 style={{margin:0,fontSize:18,fontWeight:700,color:C.dk,fontFamily:font}}>Panier & Paiement</h1><p style={{margin:"1px 0 0",fontSize:12,color:C.g}}>{CART_ITEMS.length} articles • LPB Makèpè</p></div>
        <div style={{display:"flex",gap:8,alignItems:"center"}}>
          <Badge bg={C.komaLt} color={C.komaDk} s="md">Projet: Villa Ndongo</Badge>
          <Badge bg={C.gUL} color={C.g} s="md">Lot: Cloisons sèches</Badge>
          <Badge bg={C.gUL} color={C.g} s="md">Phase: Second œuvre</Badge>
        </div>
      </div>

      <div style={{padding:"20px 24px",display:"flex",gap:20}}>
        {/* Left */}
        <div style={{flex:1}}>
          {/* BLOC A — Header chantier */}
          <div style={{background:C.komaLt,borderRadius:10,padding:"10px 14px",marginBottom:14,display:"flex",alignItems:"center",gap:6}}>
            <Building2 size={14} color={C.komaDk}/><span style={{fontSize:12,color:C.komaDk}}>Commande rattachée: <b>Villa Ndongo</b> — Bonamoussadi, Douala — Lot Cloisons • Phase Second œuvre</span>
          </div>

          {/* BLOC B — Produits */}
          {CART_ITEMS.map(it=>(
            <div key={it.id} style={{background:C.w,borderRadius:10,border:`1px solid ${C.gB}`,padding:12,marginBottom:8,display:"flex",gap:12,alignItems:"center"}}>
              <div style={{width:56,height:56,borderRadius:8,background:`${it.colorKey}10`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><Package size={22} color={it.colorKey} strokeWidth={1.2}/></div>
              <div style={{flex:1}}>
                <div style={{fontSize:12,fontWeight:700,color:C.dk}}>{it.name}</div>
                <div style={{fontSize:10,color:C.gL}}>{it.cat} • {it.unit}</div>
                <div style={{fontSize:11,marginTop:2}}>
                  <span style={{color:C.ok,fontWeight:600}}>{fmt(it.pricePro)} F/u. (pro)</span>
                  <span style={{color:C.gL,fontSize:10,marginLeft:6,textDecoration:"line-through"}}>{fmt(it.price)} F</span>
                </div>
              </div>
              <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:3}}>
                <div style={{display:"flex",alignItems:"center",border:`1px solid ${C.gB}`,borderRadius:6}}>
                  <button style={{padding:"4px 8px",border:"none",background:"transparent",cursor:"pointer"}}><Minus size={11} color={C.g}/></button>
                  <span style={{padding:"4px 10px",fontWeight:700,fontSize:12}}>{it.qty}</span>
                  <button style={{padding:"4px 8px",border:"none",background:"transparent",cursor:"pointer"}}><Plus size={11} color={C.g}/></button>
                </div>
                <span style={{fontSize:9,color:it.dispo?C.ok:C.danger}}>{it.dispo?`✓ ${it.stock} en stock`:"Indisponible"}</span>
              </div>
              <div style={{textAlign:"right",minWidth:90}}>
                <div style={{fontSize:14,fontWeight:700,color:C.dk}}>{fmt(it.pricePro*it.qty)} F</div>
                <div style={{fontSize:9,color:C.gL}}>Agence: {it.agence}</div>
              </div>
            </div>
          ))}

          {/* BLOC C — Logistique */}
          <div style={{background:C.w,borderRadius:10,border:`1px solid ${C.gB}`,padding:14,marginTop:10}}>
            <h3 style={{margin:"0 0 10px",fontSize:13,fontWeight:700,color:C.dk}}>Logistique chantier</h3>
            <div style={{display:"flex",gap:8,marginBottom:12}}>
              {[{id:"livraison",i:Truck,t:"Livraison chantier",s:"48-72h • 25 000 F"},{id:"retrait",i:Store,t:"Retrait agence",s:"Disponible sous 2h • Gratuit"}].map(m=>(
                <button key={m.id} onClick={()=>setMode(m.id)} style={{flex:1,padding:"10px 14px",borderRadius:8,cursor:"pointer",border:`1.5px solid ${mode===m.id?C.koma:C.gB}`,background:mode===m.id?C.komaLt:C.w,display:"flex",alignItems:"center",gap:8}}>
                  <m.i size={16} color={mode===m.id?C.koma:C.gL}/>
                  <div style={{textAlign:"left"}}><div style={{fontSize:12,fontWeight:600,color:mode===m.id?C.komaDk:C.dk}}>{m.t}</div><div style={{fontSize:10,color:C.gL}}>{m.s}</div></div>
                </button>
              ))}
            </div>
            {mode==="livraison"&&(
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10}}>
                <div><div style={{fontSize:10,color:C.gL,marginBottom:3}}>Adresse chantier</div><input defaultValue="Bonamoussadi, Lot 245, Douala" style={{width:"100%",padding:"6px 8px",borderRadius:5,border:`1px solid ${C.gB}`,fontSize:11,fontFamily:font}}/></div>
                <div><div style={{fontSize:10,color:C.gL,marginBottom:3}}>Date souhaitée</div><input type="date" defaultValue="2026-04-22" style={{width:"100%",padding:"6px 8px",borderRadius:5,border:`1px solid ${C.gB}`,fontSize:11,fontFamily:font}}/></div>
                <div><div style={{fontSize:10,color:C.gL,marginBottom:3}}>Créneau</div><select style={{width:"100%",padding:"6px 8px",borderRadius:5,border:`1px solid ${C.gB}`,fontSize:11,fontFamily:font}}><option>Matin (8h-12h)</option><option>Après-midi (13h-17h)</option></select></div>
                <div><div style={{fontSize:10,color:C.gL,marginBottom:3}}>Contact réception</div><input defaultValue="Chef Nkolo" style={{width:"100%",padding:"6px 8px",borderRadius:5,border:`1px solid ${C.gB}`,fontSize:11,fontFamily:font}}/></div>
                <div><div style={{fontSize:10,color:C.gL,marginBottom:3}}>Téléphone</div><input defaultValue="+237 6 99 XX XX XX" style={{width:"100%",padding:"6px 8px",borderRadius:5,border:`1px solid ${C.gB}`,fontSize:11,fontFamily:font}}/></div>
                <div><div style={{fontSize:10,color:C.gL,marginBottom:3}}>Notes logistique</div><input placeholder="Accès, instructions..." style={{width:"100%",padding:"6px 8px",borderRadius:5,border:`1px solid ${C.gB}`,fontSize:11,fontFamily:font}}/></div>
              </div>
            )}
            {mode==="retrait"&&(
              <div><div style={{fontSize:10,color:C.gL,marginBottom:3}}>Agence de retrait</div>
                <div style={{display:"flex",gap:6}}>{AGENCES.map(a=>(
                  <button key={a.id} style={{padding:"8px 12px",borderRadius:6,border:`1px solid ${a.id==="ag1"?C.koma:C.gB}`,background:a.id==="ag1"?C.komaLt:C.w,fontSize:11,cursor:"pointer",fontWeight:a.id==="ag1"?600:400}}>
                    {a.name.replace("LPB ","")} <span style={{fontSize:9,color:C.gL}}>({a.city})</span>
                  </button>
                ))}</div>
              </div>
            )}
          </div>
        </div>

        {/* Right — Récap + Paiement */}
        <div style={{width:340}}>
          {/* BLOC D — Récap financier */}
          <div style={{background:C.w,borderRadius:12,border:`1px solid ${C.gB}`,padding:"16px 18px",marginBottom:12}}>
            <h3 style={{margin:"0 0 12px",fontSize:13,fontWeight:700,color:C.dk}}>Récapitulatif</h3>
            {[
              {l:"Sous-total (prix pro)",v:fmt(sub)},
              {l:"Remise compte pro (-5%)",v:`-${fmt(remisePro)}`,c:C.ok},
              {l:mode==="livraison"?"Livraison chantier":"Retrait agence",v:livraison>0?fmt(livraison):"Gratuit",c:livraison>0?null:C.ok},
            ].map((r,i)=>(
              <div key={i} style={{display:"flex",justifyContent:"space-between",marginBottom:5,fontSize:12}}>
                <span style={{color:C.g}}>{r.l}</span>
                <span style={{fontWeight:600,color:r.c||C.dk}}>{r.v} {r.c!==C.ok?"F":""}</span>
              </div>
            ))}
            <div style={{borderTop:`1.5px solid ${C.gB}`,paddingTop:10,marginTop:8,display:"flex",justifyContent:"space-between"}}>
              <span style={{fontSize:14,fontWeight:700}}>Total</span>
              <span style={{fontSize:20,fontWeight:800,color:C.koma}}>{fmt(sub-remisePro+livraison)} F</span>
            </div>
          </div>

          {/* BLOC E — Modes de paiement */}
          <div style={{background:C.w,borderRadius:12,border:`1px solid ${C.gB}`,padding:"16px 18px",marginBottom:12}}>
            <h3 style={{margin:"0 0 10px",fontSize:13,fontWeight:700,color:C.dk}}>Mode de paiement</h3>
            <div style={{display:"flex",flexDirection:"column",gap:6}}>
              {[
                {id:"orange",n:"Orange Money",i:Smartphone,c:C.orange,fee:"Frais: 0%",delay:"Confirmation immédiate"},
                {id:"mtn",n:"MTN Mobile Money",i:Smartphone,c:C.mtn,fee:"Frais: 0%",delay:"Confirmation immédiate"},
                {id:"ceyna",n:"Ceyna Pay",i:CircleDollarSign,c:"#7C3AED",fee:"Frais: 0%",delay:"Confirmation < 5 min"},
                {id:"card",n:"Carte bancaire",i:CreditCard,c:C.bank,fee:"Frais: 1.5%",delay:"Confirmation immédiate"},
                {id:"paypal",n:"PayPal",i:Globe,c:"#003087",fee:"Frais: 2.9%",delay:"Confirmation immédiate"},
                {id:"virement",n:"Virement bancaire",i:Landmark,c:"#475569",fee:"Frais: 0%",delay:"Confirmation 24-48h"},
              ].map(p=>(
                <button key={p.id} onClick={()=>setPaiement(p.id)} style={{display:"flex",alignItems:"center",gap:10,padding:"9px 12px",borderRadius:8,border:`1.5px solid ${paiement===p.id?p.c:C.gB}`,background:paiement===p.id?`${p.c}08`:C.w,cursor:"pointer",textAlign:"left"}}>
                  <div style={{width:28,height:28,borderRadius:7,background:`${p.c}12`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><p.i size={14} color={p.c}/></div>
                  <div style={{flex:1}}>
                    <div style={{fontSize:12,fontWeight:600,color:paiement===p.id?C.dk:C.g}}>{p.n}</div>
                    <div style={{fontSize:9,color:C.gL}}>{p.fee} • {p.delay}</div>
                  </div>
                  <div style={{width:16,height:16,borderRadius:"50%",border:`2px solid ${paiement===p.id?p.c:C.gB}`,display:"flex",alignItems:"center",justifyContent:"center"}}>
                    {paiement===p.id&&<div style={{width:8,height:8,borderRadius:"50%",background:p.c}}/>}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* BLOC F — Mode de règlement */}
          <div style={{background:C.w,borderRadius:12,border:`1px solid ${C.gB}`,padding:"16px 18px",marginBottom:12}}>
            <h3 style={{margin:"0 0 10px",fontSize:13,fontWeight:700,color:C.dk}}>Règlement</h3>
            <div style={{display:"flex",flexDirection:"column",gap:5}}>
              {[
                {id:"total",l:"Paiement total",d:"Régler l'intégralité maintenant"},
                {id:"acompte",l:"Acompte (30%)",d:`Verser ${fmt(Math.round((sub-remisePro+livraison)*0.3))} F maintenant`},
                {id:"reservation",l:"Réservation",d:"Réserver les produits 48h sans paiement"},
                {id:"devis",l:"Demande de devis",d:"Recevoir un devis formel avant paiement"},
              ].map(r=>(
                <button key={r.id} onClick={()=>setReglement(r.id)} style={{display:"flex",alignItems:"center",gap:8,padding:"8px 10px",borderRadius:7,border:`1px solid ${reglement===r.id?C.koma:C.gB}`,background:reglement===r.id?C.komaLt:C.w,cursor:"pointer",textAlign:"left"}}>
                  <div style={{width:14,height:14,borderRadius:"50%",border:`2px solid ${reglement===r.id?C.koma:C.gB}`,display:"flex",alignItems:"center",justifyContent:"center"}}>{reglement===r.id&&<div style={{width:6,height:6,borderRadius:"50%",background:C.koma}}/>}</div>
                  <div><div style={{fontSize:11,fontWeight:600,color:reglement===r.id?C.komaDk:C.dk}}>{r.l}</div><div style={{fontSize:9,color:C.gL}}>{r.d}</div></div>
                </button>
              ))}
            </div>
          </div>

          {/* BLOC G — Actions */}
          <div style={{display:"flex",flexDirection:"column",gap:6}}>
            <button style={{width:"100%",padding:12,borderRadius:10,border:"none",background:paiement?C.koma:C.gL,color:C.w,fontSize:13,fontWeight:700,cursor:paiement?"pointer":"not-allowed",display:"flex",alignItems:"center",justifyContent:"center",gap:6}}>
              {reglement==="devis"?<FileText size={15}/>:<ShoppingCart size={15}/>}
              {reglement==="total"?"Valider la commande":reglement==="acompte"?"Payer l'acompte":reglement==="reservation"?"Réserver les produits":"Demander le devis"} <ChevronRight size={14}/>
            </button>
            <button style={{width:"100%",padding:10,borderRadius:8,border:`1px solid ${C.gB}`,background:C.w,color:C.g,fontSize:11,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:5}}><FileText size={12}/>Générer bon de commande</button>
            <button style={{width:"100%",padding:10,borderRadius:8,border:`1px solid ${C.gB}`,background:C.w,color:C.g,fontSize:11,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:5}}><BookOpen size={12}/>Sauvegarder comme liste chantier</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════
export default function App() {
  const [page, setPage] = useState("dashboard");
  const nav = [
    {id:"dashboard",l:"Dashboard LPB",i:BarChart3},
    {id:"cockpit",l:"Cockpit Agence",i:Store},
    {id:"panier",l:"Panier / Paiement",i:ShoppingCart},
  ];

  return (
    <div style={{display:"flex",fontFamily:font,minHeight:"100vh",background:C.bg}}>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet"/>
      {/* Mini nav */}
      <div style={{width:200,background:C.dk,minHeight:"100vh",padding:"16px 0",display:"flex",flexDirection:"column",flexShrink:0}}>
        <div style={{padding:"0 16px",marginBottom:24}}>
          <div style={{display:"flex",alignItems:"center",gap:6}}>
            <div style={{width:28,height:28,borderRadius:"50%",background:C.mint,display:"flex",alignItems:"center",justifyContent:"center"}}><span style={{color:C.w,fontWeight:800,fontSize:11}}>K</span></div>
            <div><div style={{color:C.w,fontWeight:700,fontSize:13}}>KOMA Supply</div><div style={{color:C.koma,fontSize:8,textTransform:"uppercase",letterSpacing:"0.06em"}}>V3 • Écrans métier</div></div>
          </div>
        </div>
        {nav.map(n=>{
          const act = page===n.id;
          return (
            <button key={n.id} onClick={()=>setPage(n.id)} style={{display:"flex",alignItems:"center",gap:8,padding:"9px 16px",background:act?`${C.koma}15`:"transparent",border:"none",cursor:"pointer",width:"100%",textAlign:"left",borderLeft:act?`3px solid ${C.koma}`:"3px solid transparent"}}>
              <n.i size={15} color={act?C.koma:"rgba(255,255,255,0.4)"}/>
              <span style={{fontSize:12,fontWeight:act?600:400,color:act?C.w:"rgba(255,255,255,0.5)"}}>{n.l}</span>
            </button>
          );
        })}
      </div>
      <div style={{flex:1,overflow:"auto",maxHeight:"100vh"}}>
        {page==="dashboard"&&<DashboardLPB/>}
        {page==="cockpit"&&<CockpitAgence/>}
        {page==="panier"&&<PanierPaiement/>}
      </div>
    </div>
  );
}
