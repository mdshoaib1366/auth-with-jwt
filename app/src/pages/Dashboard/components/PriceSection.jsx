import { Button, Flex, HStack, Icon, Image, Stack, Tab, TabList, TabPanel, TabPanels, Tabs, Text } from "@chakra-ui/react";
import { AiFillPlusCircle, AiOutlineMinusCircle } from "react-icons/ai";
import { BsArrowUpRight } from "react-icons/bs";
import { CustomCard } from "../../../chakra/CustomCard";

export default function PriceSection() {

    const timestamps = ["6:55 PM", "7:55 PM", "8:55 PM", "9:55 PM", "10:55 PM", "11:55 PM"]

    return (
        <CustomCard>
            <Flex justify="space-between" align="start">
                <Stack>
                    <HStack color="black.80">
                        <Text fontSize="sm">Wallet Balances</Text>
                    </HStack>
                    <HStack spacing={6}
                        flexDir={{
                            base: "column",
                            sm: "row"
                        }}
                        align={{
                            base: "flex-start",
                            sm: "center"
                        }}
                    >
                        <HStack>
                            <Text textStyle="h2" fontWeight="medium">26,670.25</Text>{" "}
                            <HStack fontWeight="medium" color="green.500">
                                <Icon as={BsArrowUpRight} />
                                <Text fontSize="sm" fontWeight="medium">0.04%</Text>
                            </HStack>{" "}
                        </HStack>

                    </HStack>
                </Stack>
                <HStack>
                    <Button
                        leftIcon={
                            <Icon as={AiFillPlusCircle} />
                        }
                    >
                        Buy</Button>
                    <Button
                        leftIcon={
                            <Icon as={AiOutlineMinusCircle} />
                        }
                    >
                        Sell</Button>
                </HStack>
            </Flex>
            <Tabs variant="soft-rounded">
                <Flex justify="end">
                    <TabList bg="black.5" p="3px" rounded="5px">
                        {["1H", "1D", "1W", "1M"].map((tab) => (
                            <Tab
                                _selected={{ bg: "white" }}
                                key={tab}
                                fontSize="sm"
                                p="6px"
                                borderRadius="4"
                            >
                                {tab}
                            </Tab>
                        ))}
                    </TabList>
                </Flex>
                <TabPanels>
                    <TabPanel>
                        <Image w="100%" src="/graph.svg" mt="3rem" />
                        <HStack justify="space-between">
                            {timestamps.map((timestamp) => (
                                <Text key={timestamp} fontSize="sm" color="black.80">
                                    {timestamp}
                                </Text>
                            ))}
                        </HStack>
                    </TabPanel>
                    <TabPanel>
                        <p>two!</p>
                    </TabPanel>
                    <TabPanel>
                        <p>three!</p>
                    </TabPanel>
                </TabPanels>
            </Tabs>
            
        </CustomCard>
    );
}