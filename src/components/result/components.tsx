import { ReactNode } from "react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Field, FieldGroup } from "../ui/field";

export const Group = ({
  title,
  children,
  footer,
}: {
  title: string;
  children: ReactNode;
  footer?: string | number;
}) => (
  <Card className="w-full">
    <CardHeader>
      <CardTitle>{title}</CardTitle>
    </CardHeader>
    <CardContent>
      <FieldGroup className="gap-2">{children}</FieldGroup>
    </CardContent>
    <CardFooter>
      <Field orientation={"horizontal"}>
        <div className="flex-1">Total</div>
        <div className="min-w-6 text-end">{footer}</div>
      </Field>
    </CardFooter>
  </Card>
);

export const Row = ({
  left,
  right,
}: {
  left: string;
  right: string | number;
}) => (
  <Field orientation={"horizontal"}>
    <div className="flex-1">{left.replaceAll("_", " ")}</div>
    <div className="min-w-6 text-end">{right}</div>
  </Field>
);
