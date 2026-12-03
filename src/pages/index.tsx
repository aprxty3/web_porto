import Container from "@/components/Container";
import { Identity } from "@/components/chapters/Identity";
import { Discipline } from "@/components/chapters/Discipline";
import { Experience } from "@/components/chapters/Experience";

export default function Home() {
  return (
    <Container>
      <Identity />
      <Discipline />
      <Experience />
    </Container>
  );
}
