import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Plus } from "lucide-react";
import { DatePicker } from "@/components/layout/date-picker";
import { RadioGroup } from "@base-ui/react/radio-group";
import { RadioGroupItem } from "@/components/ui/radio-group";
import Link from "next/link";

export default function Form() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-muted/40 p-6">
      <Card className="w-full max-w-2xl shadow-sm">
        <CardHeader>
          <CardTitle className="text-2xl">Criar distribuição</CardTitle>
          <CardDescription>
            Preencha as informações abaixo para o cadastro da distribuição.
          </CardDescription>
        </CardHeader>

        <Separator />

        <CardContent className="space-y-6 pt-6">
          <div className="space-y-5 border p-5 rounded-xl">
            <h1 className="text-xl">Responsáveis e destinatários</h1>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="responsable">Responsável</Label>
                <Input
                  id="responsable"
                  placeholder="Sigla do responsável"
                  maxLength={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="destiny">Destinatário</Label>
                <Input
                  id="destiny"
                  placeholder="Sigla do destinatário"
                  maxLength={3}
                />
              </div>
            </div>
            <Button className="w-full">
              <Plus strokeWidth={3} />
            </Button>
          </div>

          <div className="space-y-5 border p-5 rounded-xl">
            <h1 className="text-xl">Data, edição JAV e quinzena</h1>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="responsable">Data</Label>
                <DatePicker />
              </div>

              <div className="space-y-2">
                <Label htmlFor="destiny">Edição JAV</Label>
                <Input id="destiny" placeholder="Edição Nº" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="destiny">Quinzena</Label>
                <RadioGroup defaultValue="primary" className="space-x-10 flex">
                  <div className="flex gap-1">
                    <RadioGroupItem value="primary" id="r1" />
                    <Label htmlFor="r1">1ª</Label>
                  </div>
                  <div className="flex gap-1">
                    <RadioGroupItem value="secondary" id="r2" />
                    <Label htmlFor="r2">2ª</Label>
                  </div>
                </RadioGroup>
              </div>
            </div>
          </div>
        </CardContent>

        <CardFooter className="flex justify-end gap-3 pt-6">
          <Button variant="outline" type="button">
            <Link href="/">C ancelar</Link>
          </Button>
          <Button type="submit">Criar distribuição</Button>
        </CardFooter>
      </Card>
    </main>
  );
}
