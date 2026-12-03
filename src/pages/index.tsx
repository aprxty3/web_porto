import Container from "@/components/Container";
import { Identity } from "@/components/chapters/Identity";
import { Discipline } from "@/components/chapters/Discipline";
import { Experience } from "@/components/chapters/Experience";
import { Work } from "@/components/chapters/Work";
import { Services } from "@/components/chapters/Services";
import { Stack } from "@/components/chapters/Stack";
import { Contact } from "@/components/chapters/Contact";

export default function Home() {
  return (
    <Container>
      <Identity />
      <Discipline />
      <Experience />
      <Work />
      <Services />
      <Stack />
      <Contact />
    </Container>
  );
}
