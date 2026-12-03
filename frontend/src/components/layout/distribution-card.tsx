import Link from "next/link";
import { Badge } from "../ui/badge";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Separator } from "@base-ui/react/separator";

type DistributionItem = {
  name: string;
  quantity: number;
  value: number;
  paid: boolean;
};

type DistributionGroup = {
  name: string;
  items: DistributionItem[];
};

export function DistributionCard() {
  const groups: DistributionGroup[] = [
    {
      name: "LUC",
      items: [
        { name: "JUL", quantity: 5, value: 15, paid: true },
        { name: "HIG", quantity: 5, value: 15, paid: true },
        { name: "EDG", quantity: 5, value: 15, paid: true },
      ],
    },
    {
      name: "HIG",
      items: [
        { name: "TAG", quantity: 3, value: 9, paid: true },
        { name: "NYL", quantity: 3, value: 9, paid: true },
        { name: "YAN", quantity: 2, value: 6, paid: true },
        { name: "EDR", quantity: 2, value: 6, paid: true },
        { name: "ALN", quantity: 2, value: 6, paid: true },
        { name: "ERO", quantity: 1, value: 3, paid: false },
      ],
    },
    {
      name: "JUL",
      items: [{ name: "JOA", quantity: 1, value: 3, paid: true }],
    },
    {
      name: "ORG",
      items: [
        { name: "RNN", quantity: 5, value: 15, paid: true },
        { name: "AUR", quantity: 5, value: 15, paid: true },
      ],
    },
    {
      name: "EDG",
      items: [{ name: "FGD", quantity: 1, value: 3, paid: true }],
    },
  ];

  return (
    <Card className="border-border bg-card text-card-foreground">
      <CardHeader className="border-b border-border">
        <CardTitle>Distribuição Nov 1</CardTitle>
        <CardDescription>07/11</CardDescription>
        <CardAction>
          <Badge variant="secondary">40 unidades</Badge>
        </CardAction>
      </CardHeader>

      <CardContent className="relative max-h-64 space-y-5 overflow-hidden pt-5">
        {groups.map((group) => (
          <section key={group.name} className="space-y-2">
            <h3 className="text-sm font-semibold text-primary">{group.name}</h3>

            {group.items.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between rounded-md bg-muted/50 p-2"
              >
                <span className="text-sm font-medium">{item.name}</span>

                <div className="flex items-center gap-3 text-sm">
                  <span className="text-muted-foreground">{item.quantity} 📰</span>

                  <span className="font-semibold">R$ {item.value}</span>

                  {item.paid && <span className="text-emerald-600">✅ 💰 💸</span>}
                </div>
              </div>
            ))}
          </section>
        ))}

        {/* Gradiente de continuidade */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-card via-card/80 to-transparent" />
      </CardContent>

      <Separator />

      <CardFooter className="flex items-center justify-between py-4">
        <div>
          <p className="text-xs text-muted-foreground">Valor total</p>
          <p className="text-xl font-bold text-primary">R$ 120,00</p>
        </div>

        <Link href="/distribuicao/1" className="text-sm text-primary hover:underline">Ver mais →</Link>
      </CardFooter>
    </Card>
  );
}
