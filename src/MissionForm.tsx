import { Checkbox, CheckboxGroup, Flex, Button, Text, Select } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useMissionStore } from "./store/missionStore";

export const MissionForm = () => {
  const navigate = useNavigate();
  const missionStore = useMissionStore();

  const missionType = missionStore.missionType;

  const [selectedSupplies, setSelectedSupplies] = useState<string[]>(missionStore.supplies || []);
  const [selectedRocket, setSelectedRocket] = useState<string>(missionStore.rocket || "");

  let equipment: string[] = [];
  if (missionType === "1") {
    equipment = ["Spektrometr", "Rover (6 təkərli)", "Qazma qurğusu", "Atmosfer Sensoru", "Ekzo-DNT Sekvenseri"];
  } else if (missionType === "2") {
    equipment = ["Avtonom Yük Dronları", "Modulyar Anbar Konteynerləri", "Resurs Emalı Qurğusu", "Hidroponik Ferma Modulu"];
  } else if (missionType === "3") {
    equipment = ["Bio-Qübbə Başlanğıc Kiti", "Atmosfer Prosessoru", "3D-Habitat Printeri", "Su Təmizləmə Sistemi"];
  }

  const rockets = ["Falcon 9", "Starship", "SLS", "Soyuz", "New Glenn"];

  useEffect(() => {
    setSelectedSupplies([]);
    setSelectedRocket("");
  }, [missionType]);

  const handleFinish = () => {
    missionStore.setSupplies(selectedSupplies);
    missionStore.setRocket(selectedRocket);

    console.log("Missiya Manifesti:", {
      planet: missionStore.planet,
      date: missionStore.date,
      missionType: missionStore.missionType,
      job: missionStore.job,
      crewCount: missionStore.crewCount,
      crewAvgExperience: missionStore.crewAvgExperience,
      rocket: selectedRocket,
      load: missionStore.load,
      supplies: selectedSupplies,
    });

    alert("Uğurlar, Kəşfiyyatçı! Missiya planı təsdiqləndi və yola çıxmağa hazırdır.");
    navigate("/");
  };

  return (
    <Flex direction="column" gap="30px" alignItems="center" w="300px" m="auto">
      <Text fontSize="lg" fontWeight="bold">Missiya Təchizatı</Text>

      <Text fontWeight="semibold">Raket Seçimi</Text>
      <Select placeholder="Raket seçin" value={selectedRocket} onChange={(e) => setSelectedRocket(e.target.value)}>
        {rockets.map((r) => <option key={r} value={r}>{r}</option>)}
      </Select>

      <Text fontWeight="semibold">Avadanlıqlar</Text>
      <CheckboxGroup colorScheme="teal" value={selectedSupplies} onChange={(values: string[]) => setSelectedSupplies(values)}>
        <Flex direction="column" gap="10px">
          {equipment.map((item) => (
            <Checkbox key={item} value={item}>{item}</Checkbox>
          ))}
        </Flex>
      </CheckboxGroup>

      <Flex gap="20px">
        <Button colorScheme="gray" color="white" onClick={() => navigate("/about")}>
          Back
        </Button>
        <Button colorScheme="teal" color="white" onClick={handleFinish} isDisabled={!selectedRocket || selectedSupplies.length === 0}>
          Missiyanı Koinata Göndər!
        </Button>
      </Flex>
    </Flex>
  );
};
