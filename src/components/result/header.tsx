"use client";

import Link from "next/link";
import { useCounter } from "../counter/counter-provider";
import { Button } from "../ui/button";
import { FieldDescription, FieldTitle } from "../ui/field";

export default function Header() {
  const { hasDraft, saveDraft, date } = useCounter();

  return (
    <div className="flex flex-row items-center gap-2">
      <div className="flex-1">
        <FieldTitle>ED Report</FieldTitle>
        <FieldDescription>{date?.toDateString()}</FieldDescription>
      </div>
      <Button
        nativeButton={false}
        variant={"outline"}
        render={<Link href={"/"} />}
      >
        Back
      </Button>
      {hasDraft !== null && <Button onClick={saveDraft}>Save Draft</Button>}
    </div>
  );
}
