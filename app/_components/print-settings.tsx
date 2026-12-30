"use client"

import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import {
  PAPER_OPTIONS,
  type PrintColor,
  type PrintSettings,
} from "./print-job"

const PAPER_ITEMS = PAPER_OPTIONS.map((paper) => ({
  value: paper,
  label: paper,
}))

type PrintSettingsFormProps = {
  settings: PrintSettings
  onChange: (settings: PrintSettings) => void
  disabled?: boolean
}

export function PrintSettingsForm({
  settings,
  onChange,
  disabled = false,
}: PrintSettingsFormProps) {
  function update(patch: Partial<PrintSettings>) {
    onChange({ ...settings, ...patch })
  }

  return (
    <FieldGroup className="gap-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field>
          <FieldLabel htmlFor="copies">Copias</FieldLabel>
          <Input
            id="copies"
            type="number"
            inputMode="numeric"
            min={1}
            max={99}
            value={settings.copies}
            disabled={disabled}
            className="tabular-nums"
            onChange={(event) => {
              const copies = Number.parseInt(event.target.value, 10)
              update({
                copies: Number.isNaN(copies)
                  ? 1
                  : Math.min(99, Math.max(1, copies)),
              })
            }}
          />
        </Field>

        <Field>
          <FieldLabel>Color</FieldLabel>
          <ToggleGroup
            aria-label="Color"
            variant="outline"
            spacing={0}
            value={[settings.color]}
            disabled={disabled}
            onValueChange={(value) => {
              const color = value[0]
              if (color === "bw" || color === "color") update({ color })
            }}
            className="w-full"
          >
            <ToggleGroupItem
              value={"bw" satisfies PrintColor}
              className="flex-1 text-[13.5px]"
            >
              Blanco y negro
            </ToggleGroupItem>
            <ToggleGroupItem
              value={"color" satisfies PrintColor}
              className="flex-1 text-[13.5px]"
            >
              Color
            </ToggleGroupItem>
          </ToggleGroup>
        </Field>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field>
          <FieldLabel htmlFor="paper">Papel</FieldLabel>
          <Select
            items={PAPER_ITEMS}
            value={settings.paper}
            disabled={disabled}
            onValueChange={(value) => {
              if (value) update({ paper: value })
            }}
          >
            <SelectTrigger id="paper" className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {PAPER_ITEMS.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </Field>

        <Field>
          <FieldLabel htmlFor="pages">Páginas</FieldLabel>
          <Input
            id="pages"
            value={settings.pages}
            placeholder="Todas"
            disabled={disabled}
            onChange={(event) => update({ pages: event.target.value })}
          />
          <FieldDescription className="text-[13px]">
            Ej. 1-3, 5. Déjalo vacío para imprimir todo.
          </FieldDescription>
        </Field>
      </div>
    </FieldGroup>
  )
}
