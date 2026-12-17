"use client";

import { useCounter } from "../counter/counter-provider";
import { Button } from "../ui/button";
import {
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";

export default function ResetWarning() {
  const { resetCounter } = useCounter();

  return (
    <DialogContent>
      <DialogHeader>
        <DialogTitle>Reset Report?</DialogTitle>
        <DialogDescription>
          Reset will clear all of your current report data, including redo data.
          (Not include 'saved draft')
        </DialogDescription>
      </DialogHeader>
      <DialogFooter className="flex-row justify-end">
        <DialogClose render={<Button variant={"outline"}>Cancel</Button>} />
        <DialogClose
          render={
            <Button variant={"destructive"} onClick={resetCounter}>
              Reset
            </Button>
          }
        />
      </DialogFooter>
    </DialogContent>
  );
}
