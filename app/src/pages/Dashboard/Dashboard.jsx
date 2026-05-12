import { Grid, GridItem } from "@chakra-ui/react";
import { useQuery } from "react-query";
import fetchExample from "../../api/query/exampleQuery";
import DashboardLayout from "../../components/Dashboardlayout";
import InfoCard from "./components/InfoCard";
import PortfolioSection from "./components/PortfolioSection";
import PriceSection from "./components/PriceSection";
import Transactions from "./components/Transactions";

export default function Dashboard() {

    const exampleQuery = useQuery({
        queryKey: ["example"],
        queryFn: fetchExample,
    })

    if(exampleQuery.isLoading) return <div>Loading...</div>

    return (
        <DashboardLayout title="Dashboard">
            <Grid
                gridTemplateColumns={{
                    base: "repeat(1, 1fr)",
                    xl: "repeat(2, 1fr)"
                }}
                gap="6"
            >
                <GridItem colSpan={{
                    base: 1,
                    xl: 2
                }}>
                    <PortfolioSection />
                </GridItem>
                <GridItem colSpan={1}>
                    <PriceSection />
                </GridItem>
                <GridItem colSpan={1}>
                    <Transactions />
                </GridItem>
                <GridItem colSpan={1}>
                    <InfoCard
                        imgUrl="/dot_bg.svg"
                        text="Learn more about Loans - Keep your Bitcoin, access it's value without selling it"
                        tagText="Loan"
                        inverted={false}
                    />
                </GridItem>
                <GridItem colSpan={1}>
                    <InfoCard
                        imgUrl="/grid_bg.svg"
                        text="Learn more about our real estate, mortgage, and  corporate account services"
                        tagText="Contact"
                        inverted={true}
                    />
                </GridItem>
            </Grid>
        </DashboardLayout>
    );
}