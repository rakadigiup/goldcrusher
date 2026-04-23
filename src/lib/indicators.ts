import { Signal, Zap, Compass, Cpu } from "lucide-react";

export const indicators = [
  { 
    slug: "nebula",
    name: "Nebula Goldstrike", 
    fullName: "Market Structure Analyzer",
    desc: "Advanced market structure detection with order block identification and liquidity zone mapping.", 
    longDesc: "Nebula Goldstrike is a next-generation market structure analyzer designed exclusively for XAUUSD traders. It eliminates market noise by focusing on institutional footprints.",
    price: "$15",
    icon: Signal,
    image: "/image/nebulagoldstrike.png",
    highlights: [
      "Buy/sell-side liquidity sweeps detection",
      "Institutional order blocks automatically",
      "Fair Value Gaps on any timeframe",
      "Breaker block signals"
    ],
    compatibility: "MetaTrader 5 | XAUUSD | All Timeframes"
  },
  { 
    slug: "photonaurum",
    name: "PhotonAurum Beam", 
    fullName: "Momentum Oscillator",
    desc: "Precision momentum indicator with divergence detection and overbought/oversold signals.", 
    longDesc: "PhotonAurum Beam is an ultra-precise momentum oscillator built specifically for gold market dynamics. It provides volume-confirmed momentum shifts.",
    price: "$29",
    icon: Zap,
    image: "/image/photonaurumbeam.png",
    highlights: [
      "Hidden & regular divergence detection",
      "Overbought/oversold dynamic zones",
      "Volume-confirmed signals",
      "Multi-timeframe display"
    ],
    compatibility: "MetaTrader 5 | XAUUSD Optimized | M1-H4"
  },
  { 
    slug: "xenon",
    name: "Xenon Supertrends", 
    fullName: "Trend Direction System",
    desc: "Comprehensive trend analysis with EMA cloud and dynamic support/resistance levels.", 
    longDesc: "Xenon Supertrends eliminates the guesswork of trend trading on XAUUSD with adaptive EMA cloud system and dynamic সাপোর্ট/প্রতিരോധ levels.",
    price: "$39",
    icon: Compass,
    image: "/image/xenonsupertrends.png",
    highlights: [
      "Adaptive EMA cloud",
      "Dynamic S/R levels",
      "Trend reversal signals",
      "Session-based coloring"
    ],
    compatibility: "MetaTrader 5 | XAUUSD | M5-D1"
  },
  { 
    slug: "chroma",
    name: "ChromaSphere", 
    fullName: "Volatility Scanner",
    desc: "Real-time volatility measurement with expansion/contraction detection and range forecasting.", 
    longDesc: "ChromaSphere is the ultimate volatility intelligence tool for gold traders. It predicts market expansion before it happens.",
    price: "$35",
    icon: Cpu,
    image: "/image/chromasphere.jpeg",
    highlights: [
      "Volatility expansion predictions",
      "Customizable bands",
      "News-event detector",
      "Range forecasting"
    ],
    compatibility: "MetaTrader 5 | XAUUSD | All Sessions"
  },
  { 
    slug: "quantflow",
    name: "QuantFlow", 
    fullName: "THE INSTITUTIONAL COMMAND CENTER",
    desc: "Guess-Free Trading • Volume Confirmation • Precision Execution", 
    longDesc: "QUANTFLOW is a market navigation system based on Volume Weighted Average Price (VWAP) combined with the Fibonacci Deviation algorithm. Unlike conventional indicators that only look at price, QUANTFLOW calculates every transaction volume executed by large institutions (Smart Money) to determine the 'Fair Price' in the market.",
    price: "$35",
    icon: Signal,
    image: "/image/quantflow.jpeg",
    highlights: [
      "VWAP Confluence Operational",
      "Fibonacci Deviation Alg",
      "Smart Money Volume Calc",
      "Fair Price Determination"
    ],
    compatibility: "MetaTrader 5 | XAUUSD | Smart Money"
  },
  { 
    slug: "archlight",
    name: "ArcLight Panel", 
    fullName: "The Institutional Multi-Timeframe Command Center for MT5",
    desc: "Clarity • Confluence • Control — See The Full Picture In Every Tick", 
    longDesc: "ArcLight Panel is a cutting-edge analytical dashboard designed for professional traders requiring total market transparency and multi-dimensional confirmation. Specifically optimized for Gold (XAUUSD), Major Forex Pairs, and Global Indices.",
    price: "$15",
    icon: Cpu,
    image: "/image/archlightpanel.png",
    highlights: [
      "Multi-dimensional confirmation",
      "Total market transparency",
      "Optimized for XAUUSD",
      "Major FX & Global Indices"
    ],
    compatibility: "MetaTrader 5 | Institutional Dashboard"
  }
];
