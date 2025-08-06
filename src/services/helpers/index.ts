export const handleStopPropagation = (
  e: React.MouseEvent | React.KeyboardEvent
) => {
  e.stopPropagation();
};
