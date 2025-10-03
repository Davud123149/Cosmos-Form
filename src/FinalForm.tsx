import { Flex, Button, Text } from "@chakra-ui/react";
import { useMissionStore } from "./store/missionStore";
import { useNavigate } from "react-router-dom";

export const FinalForm = () => {
  const navigate = useNavigate();
  const missionStore = useMissionStore();

  const handleShowManifest = () => {
    const manifest = {
      planet: missionStore.planet,
      date: missionStore.date,
      missionType: missionStore.missionType,
      job: missionStore.job,
      crewCount: missionStore.crewCount,
      crewAvgExperience: missionStore.crewAvgExperience,
      rocket: missionStore.rocket,
      load: missionStore.load,
      supplies: missionStore.supplies,
    };

    console.log("✅ Missiya Manifesti:", manifest);
    alert("Uğurlar! Missiya planı konsolda göstərildi.");
  };

  return (
    <Flex direction="column" gap="30px" alignItems="center" m="auto" mt="50px">
      <Text fontSize="2xl" fontWeight="bold">Final Missiya Forması</Text>
      <Text color="gray.400">Bütün əvvəlki mərhələlərdən məlumatlar burada toplanır.</Text>

      <Button colorScheme="teal" onClick={handleShowManifest}>
        Missiya Manifestini Göstər
      </Button>

      <Button colorScheme="gray" onClick={() => navigate("/")}>
        Ana Səhifəyə Qayıt
      </Button>
    </Flex>
  );
};
