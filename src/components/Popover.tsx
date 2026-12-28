import { useState } from "react";
import {
  autoUpdate,
  offset,
  useDismiss,
  useFloating,
  useInteractions,
  type Placement,
} from "@floating-ui/react";
import "../styles/popover.scss";

type PopoverProps = {
  ButtonRenderer: React.ElementType;
  ButtonContentProps?: Record<string, unknown>;
  PopoverContentRenderer: React.ElementType;
  PopoverContentProps?: Record<string, unknown>;
  placement?: Placement;
};

const Popover = ({
  ButtonRenderer,
  ButtonContentProps,
  PopoverContentRenderer,
  PopoverContentProps,
  placement = 'bottom-start',
}: PopoverProps) => {
  const [open, setOpen] = useState(false);

  const { refs: { setReference, setFloating }, floatingStyles, context } = useFloating({
    open,
    onOpenChange: setOpen,
    placement,
    middleware: [offset(10)],
    whileElementsMounted: autoUpdate,
  });

  // Closes the popover on outside click or Escape.
  const dismiss = useDismiss(context);
  const { getFloatingProps } = useInteractions([dismiss]);

  return (
    <>
      <ButtonRenderer
        ref={setReference}
        onClick={() => setOpen((isOpen) => !isOpen)}
        {...ButtonContentProps}
      />
      <div ref={setFloating} style={{ ...floatingStyles, zIndex: 1 }} {...getFloatingProps()}>
        <div className={`popoverContainer ${open ? 'visible' : ''}`}>
          <PopoverContentRenderer {...PopoverContentProps} />
        </div>
      </div>
    </>
  );
}

export default Popover;
