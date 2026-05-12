import { Button, Card, Flex, HStack, Icon, Input, InputGroup, InputLeftElement, Tab, TabList, TabPanel, TabPanels, Tabs, Tag } from "@chakra-ui/react";
import { BsDownload, BsSearch } from "react-icons/bs";
import DashboardLayout from "../../components/Dashboardlayout";
import TransactionTable from "./components/TransactionTable";

export default function Transation() {
    const tabs = [
        {
            name: "All",
            count: 349,
        },
        {
            name: "Deposit",
            count: 114,
        },
        {
            name: "Widthdraw",
            count: 55,
        },
        {
            name: "Trade",
            count: 50,
        },
    ];

    return (
        <DashboardLayout title="Transactions">
            <Flex justify="end" my="6">
                <Button leftIcon={<Icon as={BsDownload} />}>Export CSV</Button>
            </Flex>
            <Card>
                <Card borderRadius="1rem">
                    <Tabs>
                        <TabList
                            pt="4"
                            display="flex"
                            w="full"
                            justifyContent="space-between"
                        >
                            <HStack>
                                {tabs.map((tab) => (
                                    <Tab key={tab.name} display="flex" gap="2" pb="4">
                                        {tab.name}{" "}
                                        <Tag colorScheme="gray" borderRadius="full">
                                            {tab.count}
                                        </Tag>
                                    </Tab>
                                ))}
                            </HStack>

                            <InputGroup maxW="200px" pr="6">
                                <InputLeftElement pointerEvents="none">
                                    <Icon as={BsSearch} />
                                </InputLeftElement>
                                <Input type="tel" placeholder="Search..." />
                            </InputGroup>
                        </TabList>

                        <TabPanels>
                            <TabPanel>
                                <TransactionTable />
                            </TabPanel>
                            <TabPanel>
                                <TransactionTable />
                            </TabPanel>
                            <TabPanel>
                                <TransactionTable />
                            </TabPanel>
                            <TabPanel>
                                <TransactionTable />
                            </TabPanel>
                        </TabPanels>
                    </Tabs>
                </Card>
            </Card>
        </DashboardLayout>
    );
}