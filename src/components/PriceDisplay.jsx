import { useCurrency } from "../context/CurrencyContext";

export default function PriceDisplay({ amount, className = "" }) {
  const { formatAmount } = useCurrency();
  return <span className={className}>{formatAmount(amount)}</span>;
}
