import { Metadata } from "next";

export const metadata: Metadata = {
  title: "GoldCrusher | Technical Analysis Indicators",
  description: "Advanced institutional-grade technical indicators and management panels for MetaTrader 5.",
};

export default function IndicatorsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
