"use client";

import { useForm, useFieldArray, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useEffect, Suspense } from "react";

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
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Plus, Users, CalendarDays, Trash2 } from "lucide-react";
import { DatePicker } from "@/components/layout/date-picker";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import Link from "next/link";
import { formSchema } from "@/schemas/form";

type DistributionFormData = z.infer<typeof formSchema>;

function FormContent() {
  const {
    control,
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<DistributionFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      responsibles: [{ responsible: "", recipient: "", quantity: 1 }],
      date: undefined,
      edition: "",
      fortnight: "primeira",
    },
  });

  useEffect(() => {
    setValue("date", new Date(), { shouldValidate: true });
  }, [setValue]);

  const {
    fields: responsibles,
    append: appendSection,
    remove: removeSection,
  } = useFieldArray({
    control,
    name: "responsibles",
  });

  const handleSubmitForm = (data: DistributionFormData) => {
    console.log("Form submitted:", data);
    alert("Distribuição criada com sucesso!");
  };

  return (
    <main className="flex min-h-[calc(100dvh-4rem-1px)] items-center justify-center bg-muted/40 p-6">
      <Card className="w-full max-w-2xl shadow-sm">
        <CardHeader>
          <CardTitle className="text-2xl">Criar distribuição</CardTitle>
          <CardDescription>
            Preencha as informações abaixo para o cadastro da distribuição.
          </CardDescription>
        </CardHeader>

        <Separator />

        <form onSubmit={handleSubmit(handleSubmitForm)} className="space-y-6">
          <CardContent className="space-y-6 pt-6">
            <FieldSet>
              <FieldLegend className="flex items-center gap-2">
                <Users className="size-4" />
                Responsáveis e destinatários
              </FieldLegend>

              <FieldGroup className="px-4">
                <div className="space-y-4">
                  {responsibles.map((section, sectionIndex) => (
                    <div key={section.id} className="space-y-4">
                      {sectionIndex > 0 && <Separator />}

                      <div className="flex items-center justify-end">
                        <Button
                          type="button"
                          variant="destructive"
                          size="icon-sm"
                          onClick={() => removeSection(sectionIndex)}
                          disabled={responsibles.length === 1}
                          aria-label={`Remover seção ${sectionIndex + 1}`}
                          title="Remover seção"
                        >
                          <Trash2 className="size-4" />
                        </Button>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-3">
                        <Field>
                          <FieldLabel
                            htmlFor={`responsibles.${sectionIndex}.responsible`}
                          >
                            Responsável
                          </FieldLabel>
                          <Controller
                            // eslint-disable-next-line @typescript-eslint/no-explicit-any
                            name={`responsibles.${sectionIndex}.responsible` as any}
                            control={control}
                            render={({ field }) => (
                              <Input
                                {...field}
                                id={`responsibles.${sectionIndex}.responsible`}
                                placeholder="Sigla responsável"
                                maxLength={3}
                              />
                            )}
                          />
                        </Field>

                        <Field>
                          <FieldLabel
                            htmlFor={`responsibles.${sectionIndex}.recipient`}
                          >
                            Destinatário
                          </FieldLabel>
                          <Controller
                            // eslint-disable-next-line @typescript-eslint/no-explicit-any
                            name={`responsibles.${sectionIndex}.recipient` as any}
                            control={control}
                            render={({ field }) => (
                              <Input
                                {...field}
                                id={`responsibles.${sectionIndex}.recipient`}
                                placeholder="Sigla destinatário"
                                maxLength={3}
                              />
                            )}
                          />
                        </Field>

                        <Field>
                          <FieldLabel
                            htmlFor={`responsibles.${sectionIndex}.quantity`}
                          >
                            Quantidade
                          </FieldLabel>
                          <Controller
                            // eslint-disable-next-line @typescript-eslint/no-explicit-any
                            name={`responsibles.${sectionIndex}.quantity` as any}
                            control={control}
                            render={({ field }) => (
                              <Input
                                {...field}
                                id={`responsibles.${sectionIndex}.quantity`}
                                type="number"
                                min={1}
                                placeholder="Quantidade jornais"
                              />
                            )}
                          />
                        </Field>
                      </div>
                    </div>
                  ))}

                  <div className="flex gap-2">
                    <Button
                      type="button"
                      variant="secondary"
                      className="flex-1"
                      onClick={() =>
                        appendSection({
                          responsible: "",
                          recipient: "",
                          quantity: 1,
                        })
                      }
                    >
                      <Plus className="mr-2 size-4" />
                      Adicionar seção
                    </Button>
                  </div>
                </div>
              </FieldGroup>
            </FieldSet>

            <FieldSet>
              <FieldLegend className="flex items-center gap-2">
                <CalendarDays className="size-4" />
                Data, edição JAV e quinzena
              </FieldLegend>

              <FieldGroup className="px-4">
                <div className="grid gap-4 sm:grid-cols-3">
                  <Field>
                    <FieldLabel htmlFor="date">Data</FieldLabel>
                    <Controller
                      name="date"
                      control={control}
                      render={({ field }) => (
                        <DatePicker
                          selected={field.value as Date | undefined}
                          onChange={(date) => field.onChange(date ?? undefined)}
                        />
                      )}
                    />
                    {errors.date && (
                      <p className="text-sm text-red-500">
                        {errors.date.message}
                      </p>
                    )}
                  </Field>

                  <Field>
                    <FieldLabel htmlFor="edition">Edição JAV</FieldLabel>
                    <Input
                      {...register("edition")}
                      id="edition"
                      type="number"
                      min={1}
                      placeholder="Edição Nº"
                    />
                    {errors.edition && (
                      <p className="text-sm text-red-500">
                        {errors.edition.message}
                      </p>
                    )}
                  </Field>

                  <Field>
                    <FieldLabel>Quinzena</FieldLabel>
                    <Controller
                      name="fortnight"
                      control={control}
                      render={({ field }) => (
                        <RadioGroup
                          {...field}
                          value={field.value}
                          onValueChange={field.onChange}
                          className="flex gap-4"
                        >
                          <div className="flex items-center gap-2">
                            <RadioGroupItem value="primeira" id="r1" />
                            <Label htmlFor="r1">1ª</Label>
                          </div>

                          <div className="flex items-center gap-2">
                            <RadioGroupItem value="segunda" id="r2" />
                            <Label htmlFor="r2">2ª</Label>
                          </div>
                        </RadioGroup>
                      )}
                    />
                    {errors.fortnight && (
                      <p className="text-sm text-red-500">
                        {errors.fortnight.message}
                      </p>
                    )}
                  </Field>
                </div>
              </FieldGroup>
            </FieldSet>
          </CardContent>

          <CardFooter className="flex justify-end gap-3 pt-6">
            <Link href="/">
              <Button variant="outline" type="button">
                Cancelar
              </Button>
            </Link>

            <Button type="submit">Criar distribuição</Button>
          </CardFooter>
        </form>
      </Card>
    </main>
  );
}

export default function Form() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[calc(100dvh-4rem-1px)] items-center justify-center">
          Carregando...
        </div>
      }
    >
      <FormContent />
    </Suspense>
  );
}
