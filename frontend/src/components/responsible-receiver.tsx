"use client";

import { useState } from "react";

import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Plus, Trash2 } from "lucide-react";

export function ResponsibleReceiver() {
  const [sections, setSections] = useState([1]);

  function removeSection(index: number) {
    setSections((prev) => prev.filter((_, i) => i !== index));
  }

  return (
    <div className="space-y-4">
      {sections.map((section, index) => (
        <div key={section} className="space-y-4">
          {index > 0 && <Separator />}

          <div className="grid gap-4 sm:grid-cols-3">
            <Field>
              <FieldLabel htmlFor={`responsible-${section}`}>
                Responsável
              </FieldLabel>
              <Input
                id={`responsible-${section}`}
                placeholder="Sigla responsável"
                maxLength={3}
              />
            </Field>

            <Field>
              <FieldLabel htmlFor={`recipient-${section}`}>
                Destinatário
              </FieldLabel>
              <Input
                id={`recipient-${section}`}
                placeholder="Sigla destinatário"
                maxLength={3}
              />
            </Field>

            <Field>
              <FieldLabel htmlFor={`quantity-${section}`}>
                Quantidade
              </FieldLabel>
              <Input
                id={`quantity-${section}`}
                type="number"
                placeholder="Quantidade jornais"
              />
            </Field>
          </div>
        </div>
      ))}
    </div>
  );
}
