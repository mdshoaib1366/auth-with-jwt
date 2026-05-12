import { Card as ChakraCard } from "@chakra-ui/react";

function Card({ children, showCard = false, ...props }) {

    return (
        <ChakraCard
            p={{
                base: showCard ? "4" : "0",
                md: "10"
            }}
            borderRadius={{
                base: showCard ? "1rem" : "none",
                md: "1rem"
            }}
            bgColor={{
                base: showCard ? "white" : "transparent",
                md: "white"
            }}
            boxShadow={{
                base: showCard ? "md" : "none",
                md: "0px 4px 20px rgba(0, 0, 0, 0.18)"
            }}
            w="456px"
            {...props}
        >
            {children}
        </ChakraCard>
    );
}

export default Card;