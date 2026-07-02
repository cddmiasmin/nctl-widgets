import * as React from "react";

import { FaCircle } from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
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

function ConfirmationDialog ({isContraceptive, link, numberTablets, dateTime, tabletsPerDose, dosesPerDay, whenTake, meals, openDialog, setOpenDialog, setStage, continueBeEnabled}) {

    return(
        <Dialog open={openDialog} onOpenChange={setOpenDialog} >
            <DialogTrigger 
                render={                             
                    <Button 
                        className='w-56 bg-transparent hover:bg-notion-bg-yellow border border-notion-yellow text-notion-yellow cursor-pointer'
                        disabled={continueBeEnabled}
                    >
                        Continue
                        <FiArrowRight />
                    </Button>
                } 
            />
            <DialogContent className="w-100">
                <DialogHeader>
                    <DialogTitle className='text-notion-yellow text-lg font-lora'>All good?</DialogTitle>
                    <DialogDescription className='text-white/70 text-xs font-lora font-thin'>
                        Review the information below before continuing. Click confirm to proceed or go back to edit.
                    </DialogDescription>
                </DialogHeader>
                <Card size="sm" className="mx-auto w-full max-w-xs bg-notion-grey border border-notion-yellow">
                    <CardHeader className='flex justify-center'>
                        <CardTitle className='font-lora text-notion-yellow font-bold'>INVENTORY</CardTitle>
                    </CardHeader>
                    <CardContent className='flex flex-col justify-start items-center'>
                        <div className="w-full flex flex-row items-center gap-2 upp">
                            <FaCircle className="text-[0.40rem] text-notion-yellow"/>
                            <span className="text-white">
                                <span className="text-notion-yellow font-bold underline uppercase">
                                    { 
                                        isContraceptive ? "IT'S" : "IT'S NOT"
                                    }
                                </span>
                                {" a contraceptive;"}
                            </span>
                        </div>
                        <div className="w-full flex flex-row items-center gap-2">
                            <FaCircle className="text-[0.40rem] text-notion-yellow"/>
                            <span className="text-white">
                                <span className="text-notion-yellow font-bold underline uppercase">
                                    { 
                                        link.trim() === "" ? "No" : ""
                                    }
                                </span>
                                {" page link provided;"}
                            </span>
                        </div>
                        <div className="w-full flex flex-row items-center gap-2">
                            <FaCircle className="text-[0.40rem] text-notion-yellow"/>
                            <span className="text-white">
                                {"Contains "}
                                <span className="text-notion-yellow font-bold underline uppercase">
                                    {numberTablets}
                                </span>
                                {" tablets;"}
                            </span>
                        </div>
                        <div className="w-full flex flex-row items-center gap-2">
                            <FaCircle className="text-[0.40rem] text-notion-yellow"/>
                            <span className="text-white">
                                {"Starts on "}
                                <span className="text-notion-yellow font-bold underline uppercase">
                                    {dateTime?.toLocaleDateString('en-US', {month: 'long', day: 'numeric', year: 'numeric'})}
                                </span>
                                {" at "}
                                <span className="text-notion-yellow font-bold underline">
                                    {dateTime?.toLocaleTimeString('pt-BR', {hour: '2-digit', minute: '2-digit'})}
                                </span>
                                {";"}
                            </span>
                        </div>
                        <div className="w-full flex flex-row items-center gap-2">
                            <FaCircle className="text-[0.40rem] text-notion-yellow"/>
                            <span className="text-white">
                                {"Take "}
                                <span className="text-notion-yellow font-bold underline uppercase">
                                    {tabletsPerDose}
                                </span>
                                {` tablet ${tabletsPerDose !== 1 ? 's' : ''}`}
                                <span className="text-notion-yellow font-bold underline uppercase">
                                    {dosesPerDay}
                                </span>
                                {` time${dosesPerDay !== 1 ? 's' : ''} a day;`}
                            </span>
                        </div>
                        <div className="w-full flex flex-row items-center gap-2">
                            <FaCircle className="text-[0.40rem] text-notion-yellow"/>
                            {
                                whenTake === 'No' & !meals 
                                ?
                                    <span className="text-notion-yellow font-bold underline uppercase">
                                        No instructions provided;
                                    </span>
                                :
                                <span className="text-white">
                                    {"Take "}
                                    <span className="text-notion-yellow font-bold underline uppercase">
                                        {whenTake}
                                    </span>
                                    {" "}
                                    <span className="text-notion-yellow font-bold underline uppercase">
                                        {meals && meals.map((meal, index) => (
                                            meal + ' '
                                        ))}
                                    </span>                                               
                                </span>
                            }
                        </div>
                    </CardContent>
                </Card>
                <Separator className='bg-black/30'/>
                <DialogFooter className="sm:justify-between">
                    <DialogClose render={<Button className='bg-transparent border-notion-yellow text-notion-yellow' type="button">Edit</Button>} />
                    <DialogClose render={<Button className='bg-notion-yellow text-white' type="button">Confirm</Button>} />
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

export default ConfirmationDialog;