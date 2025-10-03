import React from 'react';
import { Button, Flex, createListCollection, Select, Portal, NumberInput, IconButton, HStack } from '@chakra-ui/react';
import { LuMinus, LuPlus } from "react-icons/lu";
import { useNavigate } from 'react-router-dom';
import { useMissionStore } from "./store/missionStore";

const frameworks = createListCollection({
    items: [
        { label: "Komandir", value: "komandir" },
        { label: "Pilot", value: "pilot" },
        { label: "Mühəndis", value: "engineer" },
        { label: "Alim", value: "scientist" },
        { label: "Ksenobotanik", value: "botanik" },
        { label: "Həkim", value: "doctor" },
        { label: "Android (Psixoloji Dəstək)", value: "android" }
    ],
});

export const About = () => {
    const navigate = useNavigate();
    const missionStore = useMissionStore();

    const [selectedJob, setSelectedJob] = React.useState<string>(missionStore.job || "");
    const [crewCount, setCrewCount] = React.useState<number>(missionStore.crewCount || 3);

    const handleNext = () => {
        missionStore.setJob(selectedJob);
        missionStore.setCrewCount(crewCount);
        navigate("/mission");
    };

    return (
        <Flex direction='column' gap='50px' alignItems='center'>
            <Flex>
                <Select.Root collection={frameworks} size="sm" width="320px" onValueChange={setSelectedJob}>
                    <Select.HiddenSelect />
                    <Select.Label>Select Your Job</Select.Label>
                    <Select.Control>
                        <Select.Trigger>
                            <Select.ValueText placeholder="Select Your Job" />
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
            </Flex>

            <Flex color='white' border='1px solid white' borderRadius='4px'>
                <NumberInput.Root value={crewCount} onChange={(value) => setCrewCount(Number(value))} min={1} max={10}>
                    <HStack gap="2">
                        <NumberInput.DecrementTrigger asChild>
                            <IconButton variant="outline" size="sm">
                                <LuMinus />
                            </IconButton>
                        </NumberInput.DecrementTrigger>
                        <NumberInput.ValueText textAlign="center" fontSize="lg" minW="3ch" />
                        <NumberInput.IncrementTrigger asChild>
                            <IconButton variant="outline" size="sm">
                                <LuPlus />
                            </IconButton>
                        </NumberInput.IncrementTrigger>
                    </HStack>
                </NumberInput.Root>
            </Flex>

            <Flex direction='row' gap='60px' alignItems='center'>
                <Button color='white' onClick={() => navigate('/')}>Back</Button>
                <Button color='white' onClick={handleNext} isDisabled={!selectedJob}>
                    Next
                </Button>
            </Flex>
        </Flex>
    )
};
