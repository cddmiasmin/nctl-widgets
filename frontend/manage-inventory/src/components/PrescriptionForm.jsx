import * as React from "react";
import { format } from "date-fns";
import { ChevronDownIcon } from "lucide-react";

import { MdInsertLink } from "react-icons/md";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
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
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import ConfirmationDialog from '@/components/ConfirmationDialog';

function PrescriptionForm(){
    const anchor = useComboboxAnchor()

    const [isContraceptive, setIsContraceptive] = React.useState(false);
    const [link, setLink] = React.useState('');
    const [numberTablets, setNumberTablets] = React.useState(30);
    const [dateTime, setDateTime] = React.useState();
    const [open, setOpen] = React.useState(false);
    const [tabletsPerDose, setTabletsPerDose] = React.useState(1);
    const [dosesPerDay, setDosesPerDay] = React.useState(1);
    const [whenTake, setWhenTake] = React.useState('No');
    const [meals, setMeals] = React.useState([]);
    const [openDialog, setOpenDialog] = React.useState(false);

    const items = [
        { label: "No preference", value: "No" },
        { label: "Before meals", value: "Before" },
        { label: "After meals", value: "After" },
        { label: "Fasting", value: "Fasting" },
    ]

    const mealsItems = [
        "Breakfast",
        "Lunch",
        "Dinner",
        "Snack"
    ];

    React.useEffect(() => {
        console.log("Contraceptive:", isContraceptive);
        console.log("Link:", link);
        console.log("NumberTablets:", numberTablets);
        console.log("Date:", dateTime);
        console.log("TabletsPerDose:", tabletsPerDose);
        console.log("WhenTake:", whenTake);
        console.log("Meals:", meals);
    }, []);

    return (
        <div className=""> 
            <Card className="w-104 bg-notion-grey p-0">
                <CardHeader className='flex justify-star items-end bg-notion-bg-yellow border border-transparent w-hull h-15 rounded-b-lg pb-2'>
                    <CardTitle className='text-notion-yellow font-lora font-bold text-lg'>
                        ADD LOGS
                    </CardTitle>
                </CardHeader>
                <CardContent className='flex flex-col justify-center items-center gap-6'>
                    <div className="flex flex-col justify-star items-star w-full gap-3.5">
                        <span className="text-notion-yellow font-lora font-semibold text-xs">INVENTORY</span>     
                        <div className="flex flex-col w-full gap-2.5">
                            <div className="flex items-center space-x-2">
                                <Switch 
                                    id="airplane-mode" 
                                    checked={isContraceptive} 
                                    onCheckedChange={(value) => setIsContraceptive(value)}

                                />
                                <span className='text-white font-lora font-medium'>Contraceptive</span>
                            </div>
                            <Field className=''>
                                <FieldLabel className='text-white font-lora font-medium' htmlFor="checkout-7j9-card-number-uw1">
                                    Page link
                                </FieldLabel>
                                <InputGroup >
                                    <InputGroupInput 
                                        className='text-white' id="input-group-url" placeholder="https://app.notion.com/p/..." 
                                        value={link}
                                        onValueChange={(value) => setLink(value)}
                                    />
                                    <InputGroupAddon align="inline-end">
                                        <MdInsertLink className="text-white"/>
                                    </InputGroupAddon>
                                </InputGroup>
                            </Field>
                        </div>
                    </div>
                    <Separator className='bg-notion-bg-yellow'/>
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
                                        <PopoverTrigger render={<Button variant="outline" id="date-picker-optional" className="w-32 bg-transparent hover:bg-notion-bg-yellow border border-white justify-between text-white hover:text-white font-normal">{dateTime ? format(dateTime, "PPP") : "Selecionar data"}<ChevronDownIcon data-icon="inline-end" /></Button>} />
                                        <PopoverContent className="w-auto overflow-hidden p-0" align="start">
                                            <Calendar
                                                mode="single"
                                                selected={dateTime}
                                                captionLayout="dropdown"
                                                defaultMonth={dateTime}
                                                onSelect={(d) => {
                                                    const day = d.getDate();
                                                    const month = d.getMonth();
                                                    const year = d.getFullYear();
                                                    let dateTimeAux = new Date(dateTime);
                                                    const newDate = dateTimeAux.setFullYear(year, month, day);;
                                                    setDateTime(new Date(newDate));
                                                    setOpen(false);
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
                                        onValueChange={(value) => {
                                            const hours = value[0] + value[1];
                                            const minutes = value[3] + value[4];
                                            let dateTimeAux = new Date(dateTime);
                                            const newTime = dateTimeAux.setHours(hours, minutes, 0, 0);
                                            setDateTime(new Date(newTime));
                                        }}
                                    />
                                </Field>
                            </FieldGroup>
                        </div>
                    </div>
                    <Separator className='bg-notion-bg-yellow'/>
                    <div className="flex flex-col justify-star items-star w-full gap-2">
                        <span className="text-notion-yellow font-lora font-semibold text-xs">ORIENTATION</span>
                        <div className="flex flex-col gap-3.5">
                            <div className="grid grid-cols-2 gap-2">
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
                                <Field>
                                    <div className="flex items-center justify-between gap-2">
                                        <FieldLabel className='text-white font-lora font-medium' htmlFor="checkout-7j9-card-number-uw1">
                                            Doses per day
                                        </FieldLabel>
                                        <span className="text-xs text-notion-icon-yellow">
                                            {dosesPerDay}
                                        </span>
                                    </div>
                                    <Slider
                                        max={10}
                                        min={1}
                                        step={1}
                                        className="w-full"
                                        value={dosesPerDay}
                                        onValueChange={(value) => setDosesPerDay(value)}
                                    />
                                </Field>
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                                <Field className=''>
                                    <FieldLabel className='text-white font-lora font-medium' htmlFor="checkout-7j9-card-number-uw1">
                                        When to take
                                    </FieldLabel>
                                    <Select items={items} value={whenTake} onValueChange={setWhenTake}>
                                        <SelectTrigger className="w-full max-w-48 text-white">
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
                                        value={meals}
                                        onValueChange={setMeals}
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
                    <ConfirmationDialog 
                        isContraceptive={isContraceptive}
                        link={link}
                        numberTablets={numberTablets}
                        dateTime={dateTime}
                        open={open}
                        tabletsPerDose={tabletsPerDose}
                        dosesPerDay={dosesPerDay}
                        whenTake={whenTake}
                        meals={meals}
                        openDialog={openDialog}
                        setOpenDialog={setOpenDialog}
                    />
                </CardFooter>
            </Card>
        </div>
    );
}

export default PrescriptionForm;