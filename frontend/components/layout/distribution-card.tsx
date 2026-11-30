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

export function DistributionCard() {
  const groups = [
    {
      name: "LUC",
      items: [
        ["JUL", 5, 15, true],
        ["HIG", 5, 15, true],
        ["EDG", 5, 15, true],
      ],
    },
    {
      name: "HIG",
      items: [
        ["TAG", 3, 9, true],
        ["NYL", 3, 9, true],
        ["YAN", 2, 6, true],
        ["EDR", 2, 6, true],
        ["ALN", 2, 6, true],
        ["ERO", 1, 3, false],
      ],
    },
    {
      name: "JUL",
      items: [["JOA", 1, 3, true]],
    },
    {
      name: "ORG",
      items: [
        ["RNN", 5, 15, true],
        ["AUR", 5, 15, true],
      ],
    },
    {
      name: "EDG",
      items: [["FGD", 1, 3, true]],
    },
  ] as const;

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

            {group.items.map(([name, qty, value, paid]) => (
              <div
                key={name}
                className="flex items-center justify-between rounded-md bg-muted/50 p-2"
              >
                <span className="text-sm font-medium">{name}</span>

                <div className="flex items-center gap-3 text-sm">
                  <span className="text-muted-foreground">{qty} 📰</span>

                  <span className="font-semibold">R$ {value}</span>

                  {paid && <span className="text-emerald-600">✅ 💰 💸</span>}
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
