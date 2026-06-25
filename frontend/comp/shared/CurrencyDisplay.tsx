interface Props {
  value: number;
}

export default function CurrencyDisplay({
  value,
}: Props) {
  const formatted =
    value >= 10000000
      ? `₹${(value / 10000000).toFixed(2)} Cr`
      : value >= 100000
      ? `₹${(value / 100000).toFixed(2)} L`
      : `₹${value.toLocaleString("en-IN")}`;

  return <span>{formatted}</span>;
}