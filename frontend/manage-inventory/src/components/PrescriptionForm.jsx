import {
    Card,
    CardContent,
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

function PrescriptionForm(){

    const [open, setOpen] = React.useState(false)
    const [date, setDate] = React.useState(undefined)

    return (
        <div className=""> 
            <Card className="w-104 bg-[#252525]">
                <CardHeader className='flex justify-center items-center'>
                    <CardTitle className='text-notion-yellow font-lora font-bold'>
                        Data e hora de início
                    </CardTitle>
                </CardHeader>
                <CardContent className='flex justify-center items-center'>
                    <FieldGroup className="mx-auto max-w-xs flex-row">
                        <Field>
                            <FieldLabel className='text-notion-yellow font-lora font-bold' htmlFor="date-picker-optional">Data</FieldLabel>
                            <Popover open={open} onOpenChange={setOpen}>
                                <PopoverTrigger render={<Button variant="outline" id="date-picker-optional" className="w-32 bg-transparent hover:bg-notion-yellow border border-notion-yellow justify-between text-notion-yellow hover:text-white font-normal">{date ? format(date, "PPP") : "Selecionar data"}<ChevronDownIcon data-icon="inline-end" /></Button>} />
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
                            <FieldLabel className='text-notion-yellow font-lora font-bold' htmlFor="time-picker-optional">Hora</FieldLabel>
                            <Input
                                type="time"
                                id="time-picker-optional"
                                step="1"
                                defaultValue="10:30:00"
                                className="appearance-none [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none bg-transparent hover:bg-notion-yellow border border-notion-yellow text-notion-yellow hover:text-white font-lora"
                            />
                        </Field>
                    </FieldGroup>
                </CardContent>
            </Card>
            <Card className="mt-4 w-104 bg-[#252525]">
                <CardHeader className='flex justify-center items-center'>
                    <CardTitle className='text-notion-yellow font-lora font-bold'>
                        Prescrição
                    </CardTitle>
                </CardHeader>
                <CardContent className='flex justify-center items-center'>

                </CardContent>
            </Card>
        </div>
    );
}

export default PrescriptionForm;