import { useState } from 'react';
import { Portal, Select, createListCollection, Flex, Input, HStack, RadioGroup, Button } from '@chakra-ui/react';
import { useNavigate } from "react-router-dom";
import { useMissionStore } from "./store/missionStore";
import './App.css';

const frameworks = createListCollection({
  items: [
    { label: "Mars (Qırmızı Səhra)", value: "mars" },
    { label: "Titan (Metan Dənizləri)", value: "titan" },
    { label: "Avropa (Buzaltı Okean)", value: "europa" },
    { label: "Kepler-186f (Yeni Dünya)", value: "kepler" },
    { label: "TRAPPIST-1e (Sirli Planet)", value: "trappist" }
  ],
});

const items = [
  { label: "Kəşfiyyat", value: "1" },
  { label: "Təchizat", value: "2" },
  { label: "Məskunlaşma", value: "3" },
];

export default function App() {
  const navigate = useNavigate();
  const [missionType, setMissionTypeLocal] = useState("1");
  const [planet, setPlanetLocal] = useState("");
  const [userName, setUserName] = useState("");
  const [date, setDate] = useState("");

  const missionStore = useMissionStore();

  const handleNext = () => {
    missionStore.setPlanet(planet);
    missionStore.setDate(date);
    missionStore.setMissionType(missionType);
    missionStore.setJob(userName);
    navigate("/about");
  };

  return (
    <Flex gap='70px' direction='column' alignItems='center'>
      <Flex direction='column' gap='60px'>
        <Select.Root collection={frameworks} size="sm" width="320px" onValueChange={setPlanetLocal}>
          <Select.HiddenSelect />
          <Select.Label>Select Your Planet</Select.Label>
          <Select.Control>
            <Select.Trigger>
              <Select.ValueText placeholder="Select Your Planet" />
            </Select.Trigger>
          </Select.Control>
          <Portal>
            <Select.Positioner>
              <Select.Content>
                {frameworks.items.map((framework) => (
                  <Select.Item item={framework} key={framework.value}>
                    {framework.label}
                  </Select.Item>
                ))}
              </Select.Content>
            </Select.Positioner>
          </Portal>
        </Select.Root>

        <Input 
          border='1px solid white' 
          type='date' 
          value={date} 
          onChange={(e) => setDate(e.target.value)}
        />
      </Flex>

      <Flex>
        <RadioGroup.Root value={missionType} onValueChange={setMissionTypeLocal}>
          <HStack gap="6">
            {items.map((item) => (
              <RadioGroup.Item key={item.value} value={item.value}>
                <RadioGroup.ItemHiddenInput />
                <RadioGroup.ItemIndicator />
                <RadioGroup.ItemText>{item.label}</RadioGroup.ItemText>
              </RadioGroup.Item>
            ))}
          </HStack>
        </RadioGroup.Root>
      </Flex>

      <Flex alignItems='center'>
        <Input 
          w='200px' 
          border='1px solid white' 
          placeholder='İşçi adı' 
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
        />
      </Flex>

      <Flex>
        <Button 
          color='white' 
          onClick={handleNext}
          isDisabled={!planet || !date || !userName}
        >
          Next
        </Button>
      </Flex>
    </Flex>
  );
}
