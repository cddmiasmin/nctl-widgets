import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

import * as React from "react"
import { format } from "date-fns"
import { ChevronDownIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
import { Slider } from "@/components/ui/slider"
import { Separator } from "@/components/ui/separator"
import { FiArrowRight } from "react-icons/fi";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
  useComboboxAnchor,
} from "@/components/ui/combobox"


function PrescriptionForm(){

    const anchor = useComboboxAnchor()


    const [open, setOpen] = React.useState(false)
    const [date, setDate] = React.useState(undefined)
    const [numberTablets, setNumberTablets] = React.useState(30);
    const [tabletsPerDose, setTabletsPerDose] = React.useState(1);
    const [whenTake, setWhenTake] = React.useState();

    const items = [
        { label: "No preference", value: "no" },
        { label: "Before meals", value: "before" },
        { label: "After meals", value: "after" },
        { label: "Fasting", value: "fasting" },
    ]

    const mealsItems = [
        "Breakfast",
        "Lunch",
        "Dinner",
        "Snack"
    ];

    return (
        <div className=""> 
            <Card className="w-104 bg-[#252525] p-0">
                <CardHeader className='flex justify-star items-end bg-notion-bg-yellow border border-transparent w-hull h-15 rounded-b-lg pb-2'>
                    <CardTitle className='text-notion-yellow font-lora font-bold text-lg'>
                        ADD LOGS
                    </CardTitle>
                </CardHeader>
                <CardContent className='flex flex-col justify-center items-center gap-6'>
                    <div className="flex flex-col justify-star items-star w-full gap-3.5">
                        <span className="text-notion-yellow font-lora font-semibold text-xs">DURATION</span>     
                        <div className="flex flex-col w-full gap-2.5">
                            <Field className=''>
                                <div className="flex items-center justify-between gap-2">
                                    <FieldLabel className='text-white font-lora font-medium' htmlFor="checkout-7j9-card-number-uw1">
                                        Number of tablets
                                    </FieldLabel>
                                    <span className="text-xs text-notion-icon-yellow">
                                        {numberTablets}
                                    </span>
                                </div>
                                <Slider
                                    max={200}
                                    min={1}
                                    step={1}
                                    className="w-full "
                                    value={numberTablets}
                                    onValueChange={(value) => setNumberTablets(value)}
                                />
                            </Field>
                            <FieldGroup className="w-full flex-row">
                                <Field>
                                    <FieldLabel className='text-white font-lora font-medium' htmlFor="date-picker-optional">Start date</FieldLabel>
                                    <Popover open={open} onOpenChange={setOpen}>
                                        <PopoverTrigger render={<Button variant="outline" id="date-picker-optional" className="w-32 bg-transparent hover:bg-notion-bg-yellow border border-white justify-between text-white hover:text-white font-normal">{date ? format(date, "PPP") : "Selecionar data"}<ChevronDownIcon data-icon="inline-end" /></Button>} />
                                        <PopoverContent className="w-auto overflow-hidden p-0" align="start">
                                            <Calendar
                                                mode="single"
                                                selected={date}
                                                captionLayout="dropdown"
                                                defaultMonth={date}
                                                onSelect={(date) => {
                                                    setDate(date)
                                                    setOpen(false)
                                                }}
                                            />
                                        </PopoverContent>
                                    </Popover>
                                </Field>
                                <Field className="w-32">
                                    <FieldLabel className='text-white font-lora font-medium' htmlFor="time-picker-optional">Time</FieldLabel>
                                    <Input
                                        type="time"
                                        id="time-picker-optional"
                                        step="1"
                                        defaultValue="00:00:00"
                                        className="appearance-none [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none bg-transparent hover:bg-notion-bg-yellow border border-white text-white font-lora"
                                    />
                                </Field>
                            </FieldGroup>
                        </div>
                    </div>
                    <Separator className='bg-notion-bg-yellow'/>
                    <div className="flex flex-col justify-star items-star w-full gap-2">
                        <span className="text-notion-yellow font-lora font-semibold text-xs">ORIENTATION</span>
                        <div className="flex flex-col gap-3.5">
                            <Field>
                                <div className="flex items-center justify-between gap-2">
                                    <FieldLabel className='text-white font-lora font-medium' htmlFor="checkout-7j9-card-number-uw1">
                                        Tablets per dose
                                    </FieldLabel>
                                    <span className="text-xs text-notion-icon-yellow">
                                        {tabletsPerDose}
                                    </span>
                                </div>
                                <Slider
                                    max={10}
                                    min={0.5}
                                    step={0.5}
                                    className="w-full "
                                    value={tabletsPerDose}
                                    onValueChange={(value) => setTabletsPerDose(value)}
                                />
                            </Field>
                            <div className="grid grid-cols-2 gap-2">
                                <Field className=''>
                                    <FieldLabel className='text-white font-lora font-medium' htmlFor="checkout-7j9-card-number-uw1">
                                        When to take
                                    </FieldLabel>
                                    <Select items={items}>
                                        <SelectTrigger className="w-full max-w-48">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectGroup>
                                                <SelectLabel>Meal timing</SelectLabel>
                                                {items.map((item) => (
                                                    <SelectItem key={item.value} value={item.value}>
                                                    {item.label}
                                                    </SelectItem>
                                                ))}
                                            </SelectGroup>
                                        </SelectContent>
                                    </Select>
                                </Field>
                                
                                <Field className=''>
                                    <FieldLabel className='text-white font-lora font-medium' htmlFor="checkout-7j9-card-number-uw1">
                                        Select meals
                                    </FieldLabel>
                                    <Combobox
                                        multiple
                                        autoHighlight
                                        items={mealsItems}
                                    >
                                        <ComboboxChips ref={anchor} className="w-full max-w-xs">
                                            <ComboboxValue>
                                            {(values) => (
                                                <React.Fragment>
                                                {values.map((value) => (
                                                    <ComboboxChip key={value}>{value}</ComboboxChip>
                                                ))}
                                                <ComboboxChipsInput />
                                                </React.Fragment>
                                            )}
                                            </ComboboxValue>
                                        </ComboboxChips>
                                        <ComboboxContent anchor={anchor}>
                                            <ComboboxEmpty>No items found.</ComboboxEmpty>
                                            <ComboboxList>
                                            {(item) => (
                                                <ComboboxItem key={item} value={item}>
                                                {item}
                                                </ComboboxItem>
                                            )}
                                            </ComboboxList>
                                        </ComboboxContent>
                                    </Combobox>
                                </Field>
                            </div>
                        </div>
                    </div>
                </CardContent>
                <CardFooter className="flex-col gap-2 py-3 bg-notion-bg-yellow">
                    <Button className='w-56 bg-transparent hover:bg-notion-bg-yellow border border-notion-yellow text-notion-yellow'>
                        Continue
                        <FiArrowRight />
                    </Button>
                </CardFooter>
            </Card>
        </div>
    );
}

export default PrescriptionForm;