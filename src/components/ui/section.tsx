import type { ComponentProps } from "react";
import { Container } from "./container";

export function Section({ children, ...props }: ComponentProps<"section">) {
  return (
    <section {...props}>
      <Container>{children}</Container>
    </section>
  );
}
