import * as React from "react";

import PrescriptionForm from "./components/PrescriptionForm";
import ConfirmationLogs from "./components/ConfirmationLogs";

function App() {

  const [stage, setStage] = React.useState('logs');
  const [isContraceptive, setIsContraceptive] = React.useState(false);
  const [link, setLink] = React.useState('I');
  const [numberTablets, setNumberTablets] = React.useState(72);
  const [dateTime, setDateTime] = React.useState(new Date(2026, 6, 1, 21, 0, 0));
  const [tabletsPerDose, setTabletsPerDose] = React.useState(1);
  const [dosesPerDay, setDosesPerDay] = React.useState(1);
  const [whenTake, setWhenTake] = React.useState('No');
  const [meals, setMeals] = React.useState([]);

  return (
    <div className="h-screen bg-bg-dark font-lora flex justify-center items-center">
      {
        stage === 'form' 
          ? 
            <PrescriptionForm 
                isContraceptive={isContraceptive}
                setIsContraceptive={setIsContraceptive}
                link={link}
                setLink={setLink}
                numberTablets={numberTablets}
                setNumberTablets={setNumberTablets}
                dateTime={dateTime}
                setDateTime={setDateTime}
                tabletsPerDose={tabletsPerDose}
                setTabletsPerDose={setTabletsPerDose}
                dosesPerDay={dosesPerDay}
                setDosesPerDay={setDosesPerDay}
                whenTake={whenTake}
                setWhenTake={setWhenTake}
                meals={meals}
                setMeals={setMeals}
                stage={stage}
                setStage={setStage}
            />
          : 
            <ConfirmationLogs 
              isContraceptive={isContraceptive}
              setIsContraceptive={setIsContraceptive}
              link={link}
              setLink={setLink}
              numberTablets={numberTablets}
              setNumberTablets={setNumberTablets}
              dateTime={dateTime}
              setDateTime={setDateTime}
              tabletsPerDose={tabletsPerDose}
              setTabletsPerDose={setTabletsPerDose}
              dosesPerDay={dosesPerDay}
              setDosesPerDay={setDosesPerDay}
              whenTake={whenTake}
              setWhenTake={setWhenTake}
              meals={meals}
              setMeals={setMeals}
              stage={stage}
              setStage={setStage}
            />
      }
    </div>
  )
}

export default App
