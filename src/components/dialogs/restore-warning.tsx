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

export default function RestoreWarning() {
  const { restoreDraft } = useCounter();

  return (
    <DialogContent>
      <DialogHeader>
        <DialogTitle>Restore Report?</DialogTitle>
        <DialogDescription>
          Restore will overwrite current report data.
        </DialogDescription>
      </DialogHeader>
      <DialogFooter className="flex-row justify-end">
        <DialogClose render={<Button variant={"outline"}>Cancel</Button>} />
        <DialogClose
          render={
            <Button variant={"destructive"} onClick={restoreDraft}>
              Restore
            </Button>
          }
        />
      </DialogFooter>
    </DialogContent>
  );
}
