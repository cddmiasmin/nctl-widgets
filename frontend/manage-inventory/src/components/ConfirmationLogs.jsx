import * as React from "react";

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableFooter
} from "@/components/ui/table";

function ConfirmationLogs({
    isContraceptive,
    link,
    numberTablets, 
    dateTime, 
    tabletsPerDose, 
    dosesPerDay, 
    whenTake, 
    meals, 
    stage,
}){

    const [loading, setLoading] = React.useState(true);
    const [logs, setLogs] = React.useState([]);

    const whatIsTheTimePeriod = (hour) => {
        if(hour < 6) return 'last night';
        else if(hour < 12) return 'morning';
        else if(hour < 18) return 'afternoon';
        else return 'evening';
    }

    const whatAreTheMealTimes = (amountToTake) => {
        const mealTimesObj = {
            "Breakfast": 7,
            "Morning snack": 10,
            "Lunch": 12,
            "Afternoon snack": 15,
            "Dinner": 19,
            "Late-night snack": 22
        };
        let times = [];
        
        meals.forEach(m => {
            times.push(mealTimesObj[m])
        });

        let obj = [];

        for(let cont=0; cont <= (amountToTake/meals.length); cont++){
            times.forEach(t => {
                obj.push(t)
            });
        }

        console.log('last', times[meals.length-1], obj)
        return [obj, times[meals.length-1]];
    }

    const placeboPill = () => {
        let packs = numberTablets/24;
        let days = [];

        for(let cont = 1; cont <= packs; cont++){
            for(let contt = ((28*cont)-3); contt <= (28*cont); contt++)
            days.push(contt);
            
        }

        return days;
    }

    const GeneratingRecordsForNotion = () => {
        let date = new Date(dateTime);
        let day = 1;
        let logs = [];
        const timeInterval = 24 / dosesPerDay;
        const amountToTake = isContraceptive ? (((numberTablets/24)*4)+numberTablets) : numberTablets;
        let contMeal = 0;
        const [mealTimes, lastMeal] = whatAreTheMealTimes(amountToTake);
        const daysWeek = {
            0: "Sunday",
            1: "Monday",
            2: "Tuesday",
            3: "Wednesday",
            4: "Thursday",
            5: "Friday",
            6: "Saturday"
        };
        const monthsOfYear = {
            0: "jan",
            1: "feb",
            2: "mar",
            3: "apr",
            4: "may",
            5: "jun",
            6: "jul",
            7: "aug",
            8: "sep",
            9: "oct",
            10: "nov",
            11: "dec"
        };
        
        for(let cont=0; cont !== amountToTake; cont += tabletsPerDose) {

            if(whenTake === 'No') {
                if(cont !== 0) date.setHours(date.getHours() + timeInterval);

                const placeboDays = placeboPill();

                let log = {
                    day: day,
                    name: `${daysWeek[date.getDay()]}, ${monthsOfYear[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()} at ${date.getHours()}:${date.getMinutes()}`,
                    datetime: new Date(date),
                    timePeriod: whatIsTheTimePeriod(date.getHours()),
                    type: placeboDays.includes(day) ? 'placebo' : 'normal'
                }
                logs.push(log);
                day++;

            } else {
                if(cont === 0) date.setHours(mealTimes[contMeal], 0, 0);
                else {
                    if(mealTimes[contMeal-1] === lastMeal) date.setHours(date.getHours() + 24);

                    date.setHours(mealTimes[contMeal], 0, 0);
                }

                let log = {
                    day: day,
                    name: `${daysWeek[date.getDay()]}, ${monthsOfYear[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()} at ${date.getHours()}:${date.getMinutes()}`,
                    datetime: new Date(date),
                    timePeriod: whatIsTheTimePeriod(date.getHours()),
                    type: 'normal'
                }
                logs.push(log);
                mealTimes[contMeal+1] == undefined ? mealTimes[0] : contMeal++;
                day++;
            }
        }
        console.log(logs)
    }

    React.useEffect(() => {
        GeneratingRecordsForNotion()
    }, []);

    return(
        <Card className="w-104 bg-notion-grey p-0">
            <CardHeader className='flex justify-star items-end bg-notion-bg-yellow border border-transparent w-hull h-15 rounded-b-lg pb-2'>
                <CardTitle className='text-notion-yellow font-lora font-bold text-lg'>
                    CONFIRM LOGS
                </CardTitle>
            </CardHeader>
            <CardContent className='flex flex-col justify-center items-center gap-6'>
                    {
                        loading 
                            ?
                                <div className="w-full h-10 flex justify-center items-center">
                                    {/* <Spinner /> */}
                                </div>
                            :
                                <Table>
                                    <TableCaption>A list of your recent invoices.</TableCaption>
                                    <TableHeader>
                                        <TableRow className='border-notion-yellow'>
                                            <TableHead className='w-2 font-lora text-notion-yellow font-bold'>Day</TableHead>
                                            <TableHead className='font-lora text-notion-yellow font-bold'>Name</TableHead>
                                            <TableHead className='w-4 font-lora text-notion-yellow font-bold'>Datetime</TableHead>
                                            <TableHead className='w-3 font-lora text-notion-yellow font-bold'>Time Period</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                    </TableBody>
                                </Table>
                    }
            </CardContent>
            <CardFooter className="flex-col gap-2 py-3 bg-notion-bg-yellow">
                <Button 
                    className='w-56 bg-transparent hover:bg-notion-bg-yellow border border-notion-yellow text-notion-yellow cursor-pointer'
                >
                    Continue    
                </Button>
            </CardFooter>
        </Card>
    );   
}

export default ConfirmationLogs;